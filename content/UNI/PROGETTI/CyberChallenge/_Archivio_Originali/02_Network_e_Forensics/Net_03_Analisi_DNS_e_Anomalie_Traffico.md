---
tags:
  - network-forensics
  - dns
  - icmp
  - usb-hid
  - anomaly-detection
---

# 🕵️ Net 03 – Analisi DNS, ICMP e Anomalie di Traffico (incluso USB HID)

← Torna a [[00_INDEX_STUDIO]]

> [!info] Obiettivo della nota
> Riconoscere indicatori di traffico anomalo o canali di comunicazione non convenzionali in acquisizioni di rete e periferiche: analisi di **DNS**, **ICMP** e ricostruzione di input da catture **USB HID** (tastiere/mouse).

---

## 1. Segnali nel codice o negli artefatti

Indicatori tipici di anomalie durante l'ispezione di una cattura:

- **Traffico DNS sospetto:**
  - Sottodomini insolitamente lunghi, ad alta entropia o codificati in hex/Base32/Base64 (es. `4a6f686e...example.com`).
  - Volume anomalo di query verso un singolo dominio padre, spesso di tipo `TXT`, `NULL`, `CNAME` o `AAAA`.
  - Risposte `NXDOMAIN` frequenti o TTL molto bassi (`TTL = 0` o `1`).
- **Traffico ICMP sospetto:**
  - Pacchetti Echo Request (`type 8`) / Echo Reply (`type 0`) con payload variabili anziché il classico padding sequenziale di `ping` (`abcdef...` su Windows o `0x10..0x37` su Linux).
  - Dimensioni dei pacchetti ICMP molto superiori ai normali 56/64 byte o asimmetria tra richiesta e risposta.
- **Traffico USB (`usbpcap` / `usbmon`):**
  - Presenza di pacchetti `USB_INTERRUPT in` provenienti da un endpoint periferica (es. tastiera o mouse).
  - Frame `URB_INTERRUPT` da ~8 byte (tastiera boot protocol) o 4 byte (mouse) ripetuti a ogni interazione utente.

---

## 2. Meccanismo tecnico

### Anomalie nei log DNS
Nel traffico legittimo, i nomi risolti hanno lunghezza moderata, struttura lessicale riconoscibile e vengono interrogati con parsimonia grazie alla cache TTL. Quando il DNS viene usato per telemetria non standard, C2 o tunneling, i dati vengono spezzettati nelle *label* dei sottodomini (max 63 caratteri per label, max 253 totali) usando alfabeti compatibili con i nomi host (Hex, Base32, Base64url).

### Anomalie ICMP
Il protocollo ICMP (RFC 792) serve per diagnostica di rete (`ping`, `traceroute`). Un `ping` standard ripete un pattern deterministico nel campo `Data` e l'Echo Reply restituisce esattamente gli stessi byte dell'Echo Request. Quando il campo dati cambia tra pacchetti successivi o differisce tra request e reply, indica trasporto di dati applicativi incapsulati.

### USB HID (Human Interface Device)
Le tastiere USB inviano report di stato (non caratteri ASCII!) attraverso pacchetti `URB_INTERRUPT in`. Nel formato standard *Boot Keyboard* da 8 byte:
- **Byte 0:** bitmap dei tasti modificatori (`0x02` = Left Shift, `0x20` = Right Shift, `0x01` = Left Ctrl, ecc.).
- **Byte 1:** riservato (`0x00`).
- **Byte 2..7:** fino a 6 **HID Usage ID** (scan code USB, definiti nella specifica *USB HID Usage Tables*, pagina `0x07`: es. `0x04` = `a`/`A`, `0x1e` = `1`/`!`, `0x28` = `Enter`, `0x2a` = `Backspace`).

---

## 3. Flusso di analisi

1. **Per il DNS:**
   - Estrai tutte le query uniche (`dns.qry.name`) e ordina per lunghezza delle label o frequenza per dominio di secondo livello.
   - Verifica se le query contengono prefissi hex/Base32 e controlla il verso (query vs `TXT`/`CNAME` response).
2. **Per l'ICMP:**
   - Confronta i primi pacchetti con `icmp.type == 8` e ispeziona il campo `data.data` in hex/ASCII; verifica se i payload variano nel tempo o se sono frammentati.
3. **Per l'USB HID:**
   - Identifica i descrittori iniziali (`GET DESCRIPTOR Response DEVICE/CONFIGURATION`) per capire che periferica è collegata (`bInterfaceClass = 0x03` indica HID; `bInterfaceProtocol = 0x01` tastiera, `0x02` mouse).
   - Filtra solo i pacchetti `URB_INTERRUPT in` dell'endpoint desiderato e scarta i report vuoti (`00:00:00:00:00:00:00:00`, cioè rilascio tasto).
   - Mappa ogni coppia `(modifier, keycode)` alla tabella USB HID Usage ID considerando lo stato di `Shift` e `Backspace`.

---

## 4. Esempi didattici / Comandi di ispezione

### Ispezione DNS e ICMP con `tshark`
```bash
# Estrae tutte le query DNS con tipo di record e risposta
tshark -r capture.pcapng -Y "dns.flags.response == 0" \
  -T fields -e frame.number -e dns.qry.type -e dns.qry.name

# Calcola la lunghezza media/massima delle query per individuare anomalie DNS
tshark -r capture.pcapng -Y "dns" -T fields -e dns.qry.name | awk '{print length, $0}' | sort -nr | head -n 20

# Ispeziona il payload hex dei pacchetti ICMP Echo Request
tshark -r capture.pcapng -Y "icmp.type == 8" -T fields -e frame.number -e data.data
```

### Estrazione report USB HID (`usb.capdata` / `usbhid.data`)
```bash
# Su catture USBPcap (Windows) o usbmon (Linux) il campo può chiamarsi usb.capdata o usbhid.data
tshark -r usb_capture.pcapng \
  -Y "usb.transfer_type == 0x01 && frame.len == 35" \
  -T fields -e usbhid.data -e usb.capdata
```

### Scheletro Python per decodifica didattica di report Tastiera USB HID
```python
# Esempio parziale della tabella USB HID Usage ID (Keyboard/Keypad Page 0x07)
HID_KEYMAP = {
    0x04: ("a", "A"), 0x05: ("b", "B"), 0x06: ("c", "C"),
    0x1E: ("1", "!"), 0x1F: ("2", "@"), 0x2C: (" ", " "),
    0x28: ("\n", "\n"),
}

def decode_hid_reports(hex_lines: list[str]) -> str:
    text = []
    for line in hex_lines:
        clean = line.replace(":", "").strip()
        if len(clean) < 16:
            continue
        report = bytes.fromhex(clean)
        modifier, keycode = report[0], report[2]
        if keycode == 0x00:
            continue  # Nessun tasto premuto (rilascio)
        if keycode == 0x2A:  # Backspace
            if text:
                text.pop()
            continue
        shift = bool(modifier & 0x22)  # Left Shift (0x02) o Right Shift (0x20)
        if keycode in HID_KEYMAP:
            text.append(HID_KEYMAP[keycode][1 if shift else 0])
    return "".join(text)
```

---

## 5. Errori comuni e buone pratiche

- **Errore comune (DNS):** assumere che ogni dominio lungo sia tunneling senza controllare servizi legittimi (CDN, DKIM/SPF, telemetria antivirus o query `_ldap._tcp`).
  - **Buona pratica:** analizzare sia l'entropia di Shannon dei sottodomini sia la distribuzione temporale e il dominio registrabile padre.
- **Errore comune (USB HID):** dimenticare di filtrare i pacchetti di *uscita* (`URB_INTERRUPT out`, es. controllo LED CapsLock) o i pacchetti di *rilascio tasto* (tutti zeri), ottenendo duplicazioni o errori di parsing.
  - **Buona pratica:** filtrare per direzione (`usb.endpoint_address.direction == 1` per IN) e gestire correttamente `Backspace` (`0x2A`) e `Shift` (`0x02`/`0x20`), oltre al layout di tastiera (US QWERTY vs IT).
- **Errore comune (ICMP):** leggere il payload solo come ASCII dimenticando che può essere codificato o compresso.
  - **Buona pratica:** verificare sempre sia la rappresentazione hex sia eventuali magic bytes o chiavi di codifica ripetute.
