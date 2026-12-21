import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const here=path.dirname(fileURLToPath(import.meta.url))
const home=os.homedir()
const upstream=path.join(home,'.gemini/config/plugins/study-kit/server')
const root=process.env.STUDY_KIT_TEST_ROOT || path.join(home,'.gemini/antigravity/plugin_data/study-kit')
const require=createRequire(path.join(upstream,'package.json'))
const sdk=mod=>require('@modelcontextprotocol/sdk/'+mod+'.js')
const {Client}=sdk('client/index'), {StdioClientTransport}=sdk('client/stdio')
const {Server}=sdk('server/index'), {StdioServerTransport}=sdk('server/stdio')
const {ListToolsRequestSchema,CallToolRequestSchema}=sdk('types')
const version={name:'study-kit-codex',version:'1.0.0'}
const pass=['study_overview','get_resume_context','get_probe_attempts','study_propose_plan','study_decide_draft','study_log_activity','save_session_handoff','manage_recalls','study_simulation','show_probe','render_diagram']
const object=properties=>({type:'object',properties,additionalProperties:false})
const str={type:'string'}
const local=[
 {name:'submit_probe',description:'Record one confirmed Codex quiz submission. Use the exact probeId and attemptId received from the card. Never save a demo, preview or draft.',inputSchema:{...object({probeId:str,attemptId:str,choiceId:{type:['string','null']},confidence:{type:['integer','null'],minimum:0,maximum:100},reasoning:str}),required:['probeId','attemptId','reasoning']}},
 {name:'study_calendar',description:'Create an inline read-only monthly calendar. Return the provided visualization reference in your reply.',inputSchema:{...object({month:{type:'string',pattern:'^20[0-9]{2}-(0[1-9]|1[0-2])$'},courseId:str}),required:['month']}}
]
const fail=message=>{throw Error(message)}
const result=data=>({content:[{type:'text',text:JSON.stringify(data)}]})
const read=file=>fs.readFileSync(file,'utf8')
const dbFiles=['courses.json','logs.json','continuity.json']
function validate(name,raw){
 const x=JSON.parse(raw)
 const map=y=>y&&typeof y==='object'&&!Array.isArray(y)
 if(!map(x)) fail('Invalid '+name)
 if(name==='courses.json'&&(!map(x.courses)||!map(x.drafts)||!Array.isArray(x.history)||!Number.isInteger(x.rev))) fail('Invalid courses.json')
 if(name==='logs.json'&&(!Array.isArray(x.logs)||!Number.isInteger(x.rev))) fail('Invalid logs.json')
 if(name==='continuity.json'&&!['handoffs','recalls','simulations'].every(k=>Array.isArray(x[k]))) fail('Invalid continuity.json')
 if(name.startsWith('probes/')&&(!Array.isArray(x.attempts)||name!=='probes/'+x.probeId+'.json')) fail('Invalid probe file')
}
function snapshot(dir){
 const files=new Map()
 const probeDir=path.join(dir,'probes')
 const probes=fs.existsSync(probeDir)?fs.readdirSync(probeDir).filter(n=>n.endsWith('.json')).map(n=>'probes/'+n):[]
 for(const n of [...dbFiles,...probes]){
  const file=path.join(dir,n)
  if(!fs.existsSync(file))continue
  if(!fs.lstatSync(file).isFile())fail('Unexpected data path')
  const raw=read(file)
  validate(n,raw)
  files.set(n,raw)
 }
 if(!files.has('courses.json'))fail('Missing Study Kit courses.json. Check Antigravity data location.')
 return files
}
function commit(before,after,tool){
 const changed=[...after.keys()].filter(n=>before.get(n)!==after.get(n))
 if(!changed.length)return
 const n=changed[0]
 const allowed=n.startsWith('probes/')?['show_probe','submit_probe']:({
  'courses.json':['study_propose_plan','study_decide_draft'],
  'logs.json':['study_log_activity'],
  'continuity.json':['manage_recalls','study_simulation','save_session_handoff']
 })[n]
 if(changed.length!==1||!allowed?.includes(tool))fail('Unexpected update. Nothing saved.')
 const file=path.join(root,n), tmp=file+'.'+randomUUID()+'.tmp'
 const lock=path.join(root,'.codex-write.lock')
 const fd=fs.openSync(lock,'wx')
 try{
  if(n.startsWith('probes/'))fs.mkdirSync(path.join(root,'probes'),{recursive:true})
  fs.writeFileSync(tmp,after.get(n),{flag:'wx'})
  const current=snapshot(root)
  for(const key of [...dbFiles,n])if(current.get(key)!==before.get(key))fail('Study Kit changed. Reload before retrying.')
  if(before.has(n)){
   fs.writeFileSync(file+'.codex.bak',before.get(n))
   if(read(file)!==before.get(n))fail('Concurrent edit. Reload before retrying.')
   fs.renameSync(tmp,file)
  }else fs.linkSync(tmp,file)
  if(read(file)!==after.get(n))fail('Check shared record before retrying.')
 } finally {
  fs.closeSync(fd)
  fs.unlinkSync(lock)
  if(fs.existsSync(tmp))fs.unlinkSync(tmp)
 }
}
function output(){
 const base=path.join(home,'.codex','visualizations')
 const id=process.env.CODEX_THREAD_ID
 let dir=path.join(base,'study-kit')
 if(process.env.STUDY_KIT_TEST_ROOT)dir=path.join(root,'output')
 else if(id&&/^[a-f0-9-]{36}$/i.test(id)&&fs.existsSync(base)){
  const found=fs.globSync('*/*/*/'+id,{cwd:base})[0]
  if(found)dir=path.join(base,found)
 }
 fs.mkdirSync(dir,{recursive:true})
 return dir
}
function card(template,data,id){
 const file=path.join(output(),id+'.html')
 const json=JSON.stringify(data).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026')
 const markup=read(path.join(here,template+'.html')).replace('/*PAYLOAD*/null',()=>json).replaceAll('study-widget-root',id)
 fs.writeFileSync(file,markup,{flag:'wx'})
 return {reference:'visualize'+JSON.stringify({path:file.replaceAll('\\','/')})+''}
}
function diagram(tmp,code){
 const file=path.join(output(),'diagram-'+randomUUID())
 fs.copyFileSync(path.join(upstream,'lib/study-diagrams.typ'),path.join(tmp,'study-diagrams.typ'))
 const source='#set page(width:auto,height:auto,margin:4pt,fill:none)\n#import "study-diagrams.typ": *\n'+code
 fs.writeFileSync(path.join(tmp,'diagram.typ'),source)
 for(const ext of ['png','svg']){
  execFileSync('typst',['compile','--root',tmp,'diagram.typ',file+'.'+ext,...(ext==='png'?['--ppi','155']:[])],{cwd:tmp,windowsHide:true,timeout:14000,stdio:'pipe'})
 }
 return result({png:file+'.png',svg:file+'.svg'})
}
async function request(tool,args={}){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'codex-study-'))
 const c=new Client(version)
 try{
  if(tool){
   if(![...pass,...local.map(t=>t.name)].includes(tool))fail('Unsupported study action')
   if(tool==='render_diagram'){
    if(args.format&&args.format!=='typst')fail('Use Typst in Codex')
    // No student data in the compiler sandbox.
    if(!args.code||args.code.length>25000||/@preview|#\s*(import|include|read|plugin|eval)\b/.test(args.code))fail('Use self-contained Typst')
    return diagram(tmp,args.code)
   }
  }
  await c.connect(new StdioClientTransport({command:process.execPath,args:[path.join(upstream,'index.mjs'),'--data-dir',tmp],stderr:'inherit'}))
  if(!tool){
   const {tools}=await c.listTools()
   const exposed=tools.filter(t=>pass.includes(t.name)).map(({name,description,inputSchema})=>{
    if(name==='show_probe')description='Create a real study question without answers. Include course ID and module ID. Return its visualization reference alone on a line and wait.'
    if(name==='render_diagram')return {name,description:'Compile self-contained Typst with Study Kit helpers. Embed returned PNG via Markdown. SVG for export.',inputSchema:{...object({code:str,format:{enum:['typst'],type:'string'}}),required:['code']}}
    return {name,description,inputSchema}
   })
   return {tools:[...exposed,...local]}
  }
  const before=snapshot(root)
  for(const [name,data] of before)fs.writeFileSync(path.join(tmp,name),data)
  const call=async(name,a)=>{
   const response=await c.callTool({name,arguments:a})
   if(response.isError)fail(response.content[0]?.text||'Study Kit error')
   return response
  }
  let response
  if(tool==='submit_probe'){
   const {probeId,attemptId,choiceId=null,confidence=null,reasoning}=args
   if(!/^codex-[a-f0-9-]{36}$/.test(probeId)||!/^[a-zA-Z0-9_-]{8,80}$/.test(attemptId))fail('Invalid submission ID')
   const record=JSON.parse(before.get('probes/'+probeId+'.json')||'null')
   if(!record?.probe)fail('Unknown question')
   const {probe,attempts}=record
   const option=probe.options.find(o=>o.id===choiceId)
   const unknown=choiceId==='__dont_know__'&&probe.allowDontKnow
   if(!unknown&&!option&&(probe.options.length||choiceId!==null||!reasoning?.trim()))fail('Missing or invalid choice')
   const old=attempts.find(a=>a.attemptId===attemptId)
   if(old){
    if(old.choiceId!==choiceId||old.reasoning!==reasoning||old.confidence!==confidence)fail('Attempt ID already used')
    return result({alreadyRecorded:true,probe,attempt:old})
   }
   const attempt={attemptId,attemptNumber:attempts.length+1,choiceId,choiceLabel:unknown?"I don't know":option?.label??null,confidence,reasoning,status:'sent',deliveryMethod:'sendMessage'}
   await call('probe_save_state',{probeId,attempt})
   response=result({saved:true,probe,attempt})
  }else if(tool==='show_probe'){
   const probeId='codex-'+randomUUID()
   const out=await call(tool,{...args,probeId,debugSimulateError:false})
   const probe=out.structuredContent.probe
   if(!probe.question||new Set(probe.options.map(o=>o.id)).size!==probe.options.length)fail('Invalid question')
   response=result({probeId,...card('probe',probe,probeId)})
  }else if(tool==='study_calendar'){
   if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(args.month))fail('Invalid month')
   const end=new Date(args.month+'-01T00:00:00Z')
   end.setUTCMonth(end.getUTCMonth()+1,0)
   const {today,calendar,courses,revision}= (await call('study_overview',{courseId:args.courseId,from:args.month+'-01',to:end.toISOString().slice(0,10)})).structuredContent
   response=result(card('calendar',{month:args.month,today,calendar,revision,courses:courses.map(({id,name,exam})=>({id,name,exam}))},'month-'+randomUUID()))
  }else{
   if(tool==='study_propose_plan'||(tool==='study_decide_draft'&&args.action==='restore'))args={...args,draftKey:'codex'}
   if(tool==='study_decide_draft'&&args.action!=='restore'&&!args.draftId)fail('Specify the draft ID.')
   if(tool==='study_decide_draft'&&args.action==='apply'&&!args.code)fail('Explicit confirmation code required')
   response=await call(tool,args)
   if(tool==='get_resume_context'&&args.courseId){
    const data=response.structuredContent
    data.recentProbes=data.recentProbes.filter(p=>[data.course?.id,data.course?.name].includes(p.course)&&(!args.moduleId||p.module===args.moduleId))
    response=result(data)
   }
  }
  commit(before,snapshot(tmp),tool)
  return response
 }finally{
  await c.close().catch(()=>{})
  if(path.dirname(tmp)===os.tmpdir()&&path.basename(tmp).startsWith('codex-study-'))fs.rmSync(tmp,{recursive:true,force:true})
 }
}
if(process.argv[2]){
 const arg=fs.readFileSync(0,'utf8').replace(/^\uFEFF/,'').trim()
 const r=await request(process.argv[2]==='list'?null:process.argv[2],arg?JSON.parse(arg):{})
 console.log(r.content?.[0]?.text??JSON.stringify(r))
}else{
 const server=new Server(version,{capabilities:{tools:{}}})
 server.setRequestHandler(ListToolsRequestSchema,()=>request(null))
 server.setRequestHandler(CallToolRequestSchema,async({params})=>{
  try{return await request(params.name,params.arguments)}
  catch(e){return {...result({error:e.message}),isError:true}}
 })
 await server.connect(new StdioServerTransport())
}
