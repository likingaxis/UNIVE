import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
const runtime=path.join(os.homedir(),'.gemini/config/plugins/study-kit/server')
const require=createRequire(path.join(runtime,'package.json'))
const {Client}=require('@modelcontextprotocol/sdk/client/index.js')
const {StdioClientTransport}=require('@modelcontextprotocol/sdk/client/stdio.js')
const root=fs.mkdtempSync(path.join(os.tmpdir(),'codex study test '))
const file=path.join(root,'courses.json')
const read=f=>fs.readFileSync(f,'utf8')
fs.writeFileSync(file,JSON.stringify({version:1,rev:1,courses:{demo:{name:'Demo',id:'demo',exam:'2027-01-15',days:{},modules:{M1:{id:'M1',title:'Intro',prereqs:[]}}}},drafts:{},history:[]}))
const client=new Client({name:'test',version:'1'})
const call=async(name,args={},fail=false)=>{
 const res=await client.callTool({name,arguments:args})
 assert.equal(Boolean(res.isError),fail,res.content[0]?.text)
 return fail?null:res.structuredContent||JSON.parse(res.content[0].text)
}
const html=r=>read(JSON.parse(r.reference.split('')[1].slice(0,-1)).path)
let browser
try{
 await client.connect(new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL('bridge.mjs',import.meta.url))],env:{...process.env,STUDY_KIT_TEST_ROOT:root}}))
 const tools=(await client.listTools()).tools
 assert.equal(tools.length,13)
 const context={courseId:'demo',moduleId:'M1'}
 assert.equal((await call('get_resume_context',context)).module.title,'Intro')
 const original=read(file)
 const probe=await call('show_probe',{course:'demo',module:'M1',question:'Which layer? </script>',options:[{id:'A',label:'Link'},{id:'B',label:'Transport'}]})
 const card=html(probe)
 assert.ok(!card.includes('Which layer? </script>'))
 let answer={probeId:probe.probeId,choiceId:'B',confidence:null,reasoning:'test',attemptId:'test0001'}
 let page
 if(process.env.STUDY_TEST_BROWSER){
  const {chromium}=require(process.env.STUDY_TEST_BROWSER)
  browser=await chromium.launch({executablePath:process.env.STUDY_TEST_CHROME})
  page=await browser.newPage({viewport:{width:360,height:720}})
  page.on('pageerror',e=>{throw e})
  await page.evaluate(()=>{window.openai={sendFollowUpMessage:async o=>{window.sent=o.prompt},setWidgetState:async()=>{}}})
  await page.setContent(card)
  await page.locator('[value="B"]').check()
  await page.locator('textarea').first().fill('test')
  await page.locator('button').first().click()
  answer=JSON.parse(await page.evaluate(()=>window.sent.slice(window.sent.indexOf('{'))))
  assert.equal(answer.confidence,null)
  assert.equal(answer.choiceId,'B')
 }
 assert.equal((await call('submit_probe',answer)).saved,true)
 assert.equal((await call('submit_probe',answer)).alreadyRecorded,true)
 await call('submit_probe',{...answer,choiceId:'A'},true)
 assert.equal((await call('get_probe_attempts',{probeId:probe.probeId})).record.attempts.length,1)
 await call('save_session_handoff',{...context,nextAction:'test'})
 assert.equal((await call('get_resume_context',context)).latestHandoffs[0].nextAction,'test')
 await call('study_log_activity',{action:'add',...context,minutes:20,topic:'Example',state:'partial',next:'Check example'})
 await call('manage_recalls',{action:'add',...context,firstGap:'example',correctPrinciple:'test',promptVariant:'case B',delayDays:2})
 await call('study_simulation',{action:'start',courseId:'demo',title:'Mock',durationMinutes:20})
 const continuity=JSON.parse(read(path.join(root,'continuity.json')))
 assert.equal(continuity.recalls.length,1)
 assert.equal(continuity.simulations.length,1)
 assert.equal(JSON.parse(read(path.join(root,'logs.json'))).logs.length,1)
 const lock=path.join(root,'.codex-write.lock')
 fs.writeFileSync(lock,'busy')
 await call('save_session_handoff',{...context,nextAction:'conflict'},true)
 fs.unlinkSync(lock)
 assert.equal((await call('get_resume_context',context)).latestHandoffs.length,1)
 assert.equal(read(file),original)
 const draft=await call('study_propose_plan',{summary:'demo',changes:[{type:'set_day',courseId:'demo',date:'2027-01-05',minutes:60,task:'Test slot',modules:['M1']}]})
 await call('study_decide_draft',{action:'apply',draftId:draft.draftId,code:'WRONG'},true)
 assert.equal(JSON.parse(read(file)).rev,1)
 await call('study_decide_draft',{action:'apply',draftId:draft.draftId,code:draft.code})
 assert.equal(JSON.parse(read(file)).rev,2)
 const calendar=html(await call('study_calendar',{month:'2027-01'}))
 if(page){
  await page.setContent(calendar)
  const days=page.locator('button')
  assert.equal(await days.count(),31)
  assert.equal(await days.first().evaluate(b=>b.style.gridColumnStart),'5')
  await days.nth(4).click()
  assert.match(await page.locator('[aria-live]').innerText(),/Test slot/)
  await days.nth(14).click()
  assert.match(await page.locator('[aria-live]').innerText(),/Esame/)
 }
 const fig=await call('render_diagram',{code:'#layers(title: [Demo], items: ((name: [A], desc: [Test]),))'})
 for(const name of [fig.png,fig.svg])assert.ok(fs.statSync(name).size>500)
 fs.writeFileSync(file,'{')
 await call('study_overview',{},true)
 assert.equal(read(file),'{')
 console.log('PASS',tools.length,'tools, browser:',!!page)
} finally {
 await browser?.close()
 await client.close()
 if(path.dirname(root)===os.tmpdir()&&path.basename(root).startsWith('codex study test '))fs.rmSync(root,{recursive:true,force:true})
}
