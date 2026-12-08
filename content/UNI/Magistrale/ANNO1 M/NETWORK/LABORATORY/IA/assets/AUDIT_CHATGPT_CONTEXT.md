# Verifica dei Documenti Precedenti (`KATHARA_HOMEWORK_CONTEXT.md` e file sparsi)

Questo breve resoconto documenta cosa è stato verificato nei documenti provenienti da `Downloads/` rispetto ai **file originali dei laboratori** estratti da `labs.zip`, alle **6 slide ufficiali** e agli **appunti personali** (`NETWORK LAB CODICI UNICO.md`, `NETWORK LAB TEORIA UNICO.md`).

## 1. Esito dell'audit su `KATHARA_HOMEWORK_CONTEXT.md` (bozza ChatGPT)

**Giudizio complessivo:** tecnicamente solido sui concetti generali e molto utile sul confronto delle tracce `23/24`, `24/25` e `25/26`, ma **troppo verboso** (2.075 righe con note di diario di studio) e **non allineato allo stile essenziale dello studente** perché ChatGPT non aveva potuto ispezionare direttamente `labs.zip`.

### Cosa è stato confermato e mantenuto
- Scelta corretta dello stack del corso (`iproute2`, `/etc/network/interfaces`, ISC DHCP, Quagga, `iptables` con `-m state`, OpenSSH, Easy-RSA v3, OpenVPN `dev tun`, `nc`, `tcpdump`).
- Corretta analisi delle trappole d'esame: multi-WAN su `r1`/`r6`, server VPN non-gateway (`s3` dietro `r10`), incompatibilità `ssh -NL` con OpenVPN UDP (`24/25`), divieto di annunciare in OSPF/BGP le LAN private sovrapposte dietro NAT, necessità di interrompere le sessioni VPN aperte prima di testare il blocco "solo SSH".
- Corretta distinzione tra file preparati/persistenti sul lab e processi da avviare manualmente (OpenVPN, `ssh -NL`, `nc`, `tcpdump`).

### Cosa è stato corretto o semplificato in `KATHARA_HW_CONTEXT.md`

| Tema | Nella bozza ChatGPT | Nei file reali del prof (`labs.zip`) / Correzione applicata |
|---|---|---|
| **Sintassi Quagga `ospfd.conf`** | Usava `ip ospf hello-interval 2`, `ip ospf cost 50`, `ospf router-id`, `passive-interface`, `!`, `enable password`. | I lab ufficiali (`lab_ospf_small_manual-cost`, `lab_ospf_areas`) usano la sintassi minimale: `ospf hello-interval 2`, `ospf cost 100`, senza `ip`, senza `router-id` e senza `passive-interface`. |
| **Quagga `zebra.conf`** | Ometteva gli IP da `zebra.conf`. | In tutti i lab OSPF del prof, `zebra.conf` riporta gli stessi IP di `/etc/network/interfaces` + `link-detect` sui link tra router (da tenere sempre coerenti). |
| **`shared.startup`** | Assente. | Usato dal prof in `lab_iptables` e `lab_iptables_exe` con `/etc/init.d/networking restart` per evitare di ripeterlo su ogni container. |
| **Over-engineering bash / SSH / OpenSSL** | Comandi da sysadmin (`id u >/dev/null 2>&1 \|\| useradd ...`, `chpasswd`, `[ -c /dev/net/tun ] \|\| mknod ...`, `grep -Ev` regex, `openssl pkey \| sha256`, `ssh -vvv -o ExitOnForwardFailure=yes -o IdentitiesOnly=yes -o KbdInteractiveAuthentication=no`). | Sostituiti con i comandi lineari del corso (`useradd u -m`, `echo -e 'pw\npw\n' \| passwd u`, `mkdir -p /dev/net && mknod ...`, `ssh -NL ...`, `ssh -o PubkeyAuthentication=no`, `openssl verify -CAfile ...`). |
| **Regole `iptables` ridondanti** | Catene da 5+ righe con `-m state --state INVALID -j DROP`, doppio match `-i/-o/-s/-d` e `NEW,ESTABLISHED` su ogni regola. | Semplificate negli idiomi reali del prof (`MASQUERADE` + `FORWARD -o eth_lan -m state --state NEW -j DROP` + `RELATED,ESTABLISHED`; DNAT + eccezione `FORWARD` prima del `DROP`). |
| **OpenVPN legacy vs moderno** | Citava compatibilità generiche senza avere i file di `lab_vpn_pushroute` vs `lab_vpn`. | Chiarito che `lab_vpn` (più recente) usa `cipher AES-256-CBC` senza `comp-lzo` e senza `ns-cert-type server`; in TCP togliere `explicit-exit-notify 1`. |
| **`sysctl net.ipv4.ip_forward=1`** | Ripetuto in ogni singolo `.startup`. | Nei lab ufficiali i container Katharà hanno `ip_forward=1` di default; resta comunque buona pratica verificarlo (o impostarlo esplicitamente su un host che fa da server VPN come `s3`). |
| **Copertura homework** | Copriva solo `23/24`, `24/25`, `25/26`. | Integrati i 5 PDF del First Midterm (`hw1_A`–`E`) e classificati i 3 PDF storici `20/21` per evitare confusione con le vecchie regole Netkit/TAP. |

## 2. File sparsi esaminati (`Downloads/`)
- **`DOCUMENTO_CONTESTO_CHATGPT(3).md`**: vecchia sintesi di Gemini molto lunga (1.257 righe). Ne sono state estratte e verificate le specifiche complete degli homework `23/24`, `24/25` e `25/26` in [PAST_HOMEWORKS_CATALOG.md](PAST_HOMEWORKS_CATALOG.md), scartando i blocchi ridondanti e il suggerimento automatico di `socat` come soluzione standard.
- **`GUIDA_STUDIO_KATHARA(3).md` e `LABORATORI(1).md`**: piano di studio pre-homework (28 nov – 10 dic) e calendario dei Master Labs. Non servono durante lo svolgimento operativo dell'homework, ma ne è stato conservato il metodo ragionato (*topologia → packet flow → implementazione → test positivi e negativi*).
