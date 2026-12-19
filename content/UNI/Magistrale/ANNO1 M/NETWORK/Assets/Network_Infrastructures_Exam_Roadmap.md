# Network Infrastructures — Roadmap d’esame

**Esame in piano · 14 gennaio 2027**  
**22 dicembre 2026 – 13 gennaio 2027** · 19 sessioni da un’ora e 4 giornate di pausa o recupero.

[Moduli](#2. Moduli e tempi) · [Calendario](#3. Calendario) · [Roadmap didattica del Modulo 2](Network_Infrastructures_Module2_Study_Roadmap.md)

## 1. Obiettivo e vincoli

Il piano dedica 1 ora ai fondamenti comuni, 8 ore alle reti di accesso e 8 ore alle reti di trasporto. Le ultime 2 ore sono riservate alle simulazioni e al recupero delle lacune.

Le sigle **M1–M10** identificano i blocchi di studio di LearnHarness. Il primo modulo del corso corrisponde a **M2–M5** e il secondo a **M6–M9**.

## 2. Moduli e tempi

| ID | Argomento | Date | Ore |
|---|---|---|---:|
| M1 | Shared Foundations | 22 dic | 1 |
| M2 | Module 1 · Copper Broadband | 23 dic – 24 dic | 2 |
| M3 | Module 1 · Optical Access | 27 dic – 28 dic | 2 |
| M4 | Module 1 · Wireless & Wi-Fi | 29 dic – 30 dic | 2 |
| M5 | Module 1 · 4G/5G & Mobility | 2 gen – 3 gen | 2 |
| M6 | Module 2 · Optical Transport | 4 gen – 5 gen | 2 |
| M7 | Module 2 · OTN & Faults | 6 gen – 7 gen | 2 |
| M8 | Module 2 · MPLS & Services | 8 gen – 9 gen | 2 |
| M9 | Module 2 · Inter-Domain BGP | 10 gen – 11 gen | 2 |
| M10 | Exam Synthesis | 12 gen – 13 gen | 2 |
| | **Totale** | | **19** |

## 3. Calendario

### Dicembre 2026

| Giorno | ID | Tempo | Attività prevista |
|---|---|---:|---|
| Mar 22 dic | M1 | 1 h | Channel physics & capacity, Access vs. Transport economics, Native IP forwarding limits |
| Mer 23 dic | M2 | 1 h | xDSL, binder crosstalk (NEXT/FEXT), FDD vs. echo cancellation, DMT & water-filling |
| Gio 24 dic | M2 | 1 h | VDSL2/vectoring, FTTC → FTTB → FTTH, PPP |
| Ven 25 dic | — | 0 h | *Pausa o recupero facoltativo* |
| Sab 26 dic | — | 0 h | *Pausa o recupero facoltativo* |
| Dom 27 dic | M3 | 1 h | P2P vs. Active Switch vs. PON, fiber windows & 3log2 N dB loss, WDD |
| Lun 28 dic | M3 | 1 h | downstream broadcast privacy, upstream dynamic TDMA, burst-mode AGC, WDM-PON |
| Mar 29 dic | M4 | 1 h | Wireless impairments & CQI, CSMA/CD vs. CSMA/CA vs. CDMA |
| Mer 30 dic | M4 | 1 h | hidden terminal & RTS/CTS, scanning, 2D OFDM |
| Gio 31 dic | — | 0 h | *Pausa o recupero facoltativo* |

### Gennaio 2027

| Giorno | ID | Tempo | Attività prevista |
|---|---|---:|---|
| Ven 1 gen | — | 0 h | *Pausa o recupero facoltativo* |
| Sab 2 gen | M5 | 1 h | WLL/FWA, 4G LTE (RAN/EPC, MME/HSS, S-GW/P-GW, GTP-U) |
| Dom 3 gen | M5 | 1 h | 5G (AMF/SMF/UPF, slicing), LEO vs. GEO, roaming routing & handover |
| Lun 4 gen | M6 | 1 h | WDM vs. TDM, 1st vs. 2nd gen (5 pillars), wavelength continuity/blocking |
| Mar 5 gen | M6 | 1 h | OLT/OADM (16 → 10 proof)/OXC/muxponder, 1R/2R/3R |
| Mer 6 gen | M7 | 1 h | Data/Control/Management planes (NMS/EMS), 6-layer OTN stack |
| Gio 7 gen | M7 | 1 h | 129-alarm storm, FDI/BDI, cross-subnetwork ODU-FDI, optical overhead |
| Ven 8 gen | M8 | 1 h | 32-bit shim, FEC/LER/LSR, (In Port, In Label) LFIB, label stacking |
| Sab 9 gen | M8 | 1 h | RSVP-TE, L3VPN, TE, FRR Link vs. Path protection |
| Dom 10 gen | M9 | 1 h | Why IGPs fail inter-domain, eBGP, iBGP / Route Reflectors / MPLS core |
| Lun 11 gen | M9 | 1 h | Transit vs. Peering, valley-free filters, LOCAL_PREF, control-vs-data inversion |
| Mar 12 gen | M10 | 1 h | Full timed 40-minute mock (20 min Mod 1 + 20 min Mod 2 strict 1-page + diagrams) |
| Mer 13 gen | M10 | 1 h | Full timed 40-minute mock & targeted weak-spot repair |

## 4. Fonte e limiti

Esportazione statica da LearnHarness Course Manager, `courses.json` → `courses.network`, revisione 1. Il corso ha come data iniziale il 18 dicembre 2026. La prima attività è prevista per il 22 dicembre.

Le ore indicano il lavoro previsto. Il piano originale non specifica fasce orarie, priorità o codici di esercizi. La data d’esame e il formato delle simulazioni sono quelli del piano, da verificare sugli avvisi ufficiali. Le modifiche successive in Study Kit non si sincronizzano con questa copia.
