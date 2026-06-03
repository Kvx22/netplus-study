/* Domain 3 — Network Operations (19%) */
window.APP_DATA.sections.push({
  id: "d3", number: 3, title: "Network Operations", weight: 19,
  blurb: "Keeping the network running: documentation, monitoring, availability, backups, and the processes that prevent outages. Lots of acronyms and 'which metric/document' questions.",
  lessons: [
    {
      id: "d3l1", title: "Documentation & Diagrams", minutes: 12,
      content: [
        { type: "list", items: [
          "**Physical diagram** — racks, cabling, ports, device locations. **Logical diagram** — IP subnets, VLANs, routing, data flow.",
          "**Floor plan / rack diagram** — where gear physically sits.",
          "**IDF/MDF** — Intermediate/Main Distribution Frame (wiring closets vs main room).",
          "**Baseline** — a recorded 'normal' performance snapshot to compare against later.",
          "**IPAM** — IP Address Management: tracks address usage and prevents conflicts.",
          "**Asset inventory / lifecycle** and **labeling** of ports/cables." ] },
        { type: "h", text: "Agreements & policies" },
        { type: "list", items: [
          "**SLA** — Service Level Agreement: promised uptime/performance (e.g. 99.9%).",
          "**MOU** — Memorandum of Understanding (informal); **NDA**, **AUP** (Acceptable Use Policy).",
          "**SOP** — standard operating procedure; runbooks for repeatable tasks.",
          "**BYOD** policy governs personal devices on the network." ] },
        { type: "key", text: "If asked 'what proves performance has degraded from normal?' the answer is a **baseline** comparison. 'Document showing uptime guarantee' = **SLA**." }
      ]
    },
    {
      id: "d3l2", title: "Monitoring & Logging", minutes: 14,
      content: [
        { type: "h", text: "SNMP" },
        { type: "list", items: [
          "**SNMP** (UDP 161; traps 162) polls device health via **OIDs** in a **MIB**.",
          "**v1/v2c** use plaintext **community strings**; **v3** adds authentication & encryption — always prefer v3.",
          "A **trap** is an unsolicited alert pushed by the device when an event occurs." ] },
        { type: "h", text: "Logs & flows" },
        { type: "list", items: [
          "**Syslog** (UDP 514) centralizes logs. Severity levels 0–7: **0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Info, 7 Debug** (lower = worse).",
          "**NetFlow / sFlow / IPFIX** record traffic flow data (who talked to whom, how much) — great for bandwidth analysis.",
          "**SIEM** aggregates and correlates logs/alerts for security visibility." ] },
        { type: "h", text: "Performance metrics" },
        { type: "list", items: [
          "**Bandwidth** (capacity) vs **throughput** (actual rate) vs **goodput** (useful data).",
          "**Latency** (delay), **jitter** (variation in latency — kills VoIP), **packet loss**.",
          "**Utilization** of links/CPU/memory; set thresholds and alerts." ] },
        { type: "key", text: "Mnemonic for syslog severities (0→7): **E**very **A**wesome **C**isco **E**ngineer **W**ill **N**eed **I**ce-cream **D**aily. Choppy VoIP with steady bandwidth → suspect **jitter**." }
      ]
    },
    {
      id: "d3l3", title: "High Availability & DR", minutes: 14,
      content: [
        { type: "h", text: "Redundancy & failover" },
        { type: "list", items: [
          "**FHRP (VRRP/HSRP)** for gateway redundancy; **NIC teaming** and **LACP** for link redundancy.",
          "**Active-active** (both nodes serve, load shared) vs **active-passive** (standby takes over on failure).",
          "**Clustering** and **load balancing** distribute and protect services.",
          "Power: **UPS** (battery ride-through), **generator** (long outages), **PDU**, dual power supplies.",
          "**Cold / warm / hot site** recovery — increasing readiness and cost; **hot** = near-instant failover." ] },
        { type: "h", text: "Recovery metrics" },
        { type: "table", headers: ["Metric", "Meaning"],
          rows: [
            ["RTO","Recovery Time Objective — how fast you must be back up"],
            ["RPO","Recovery Point Objective — max acceptable data loss (back to which point)"],
            ["MTTR","Mean Time To Repair — average time to fix"],
            ["MTBF","Mean Time Between Failures — reliability of hardware"]
          ] },
        { type: "h", text: "Backups" },
        { type: "list", items: [
          "**Full** — everything, slow, fast restore.",
          "**Incremental** — only changes since the last backup (any type); fast backup, slower restore (need full + all increments).",
          "**Differential** — changes since the last **full**; grows over time, simpler restore (full + last differential).",
          "**Snapshots** capture point-in-time state. Follow the **3-2-1 rule**: 3 copies, 2 media, 1 offsite." ] },
        { type: "key", text: "RTO = *time* to recover; RPO = *data/point* you recover to. Don't mix them up — that's a favorite trick." }
      ]
    },
    {
      id: "d3l4", title: "Organizational & Change Processes", minutes: 11,
      content: [
        { type: "list", items: [
          "**Change management** — formal request, risk assessment, approval (CAB), scheduled **maintenance window**, **rollback/backout plan**, and post-change validation.",
          "**Configuration management** — golden configs, version control, baselines; prevents drift.",
          "**Incident response** and **problem management** — fix now vs find root cause.",
          "**Patch/firmware management** — test, schedule, deploy, verify.",
          "**Life-cycle management** — EOL (end of life) / EOS (end of support) planning." ] },
        { type: "h", text: "Network access & assignment" },
        { type: "list", items: [
          "**DHCP scopes/reservations/exclusions**, lease times, and options (gateway, DNS).",
          "**Dynamic vs static** assignment; **APIPA** when DHCP fails.",
          "**NAC (802.1X)** posture-checks devices before granting access." ] },
        { type: "key", text: "A risky change should always have a documented **rollback plan** and run inside an approved **maintenance window**. Skipping change control is a top exam 'wrong answer to avoid'." }
      ]
    }
  ],
  quizzes: [
    { id:"d3q1", title:"Quiz 1 · Documentation", questions:[
      { id:"d3q1a", q:"Which document specifies a guaranteed uptime percentage from a provider?", options:["MOU","SLA","AUP","NDA"], answer:1, explanation:"An SLA defines the agreed service/uptime levels and penalties." },
      { id:"d3q1b", q:"What is used to compare current performance against 'normal'?", options:["A baseline","An SLA","A NDA","A heat map"], answer:0, explanation:"A baseline is the recorded normal state used for comparison." },
      { id:"d3q1c", q:"Which diagram shows IP subnets, VLANs, and routing?", options:["Physical diagram","Logical diagram","Rack elevation","Floor plan"], answer:1, explanation:"Logical diagrams depict addressing and traffic flow; physical shows cabling/locations." },
      { id:"d3q1d", q:"What system prevents IP conflicts by tracking address usage?", options:["IPAM","SIEM","NTP","DHCP relay"], answer:0, explanation:"IP Address Management (IPAM) tracks and allocates addresses." },
      { id:"d3q1e", q:"The main wiring room that feeds smaller closets is the:", options:["IDF","MDF","PDU","UPS"], answer:1, explanation:"The MDF (Main Distribution Frame) connects to IDFs (Intermediate) in each area." }
    ]},
    { id:"d3q2", title:"Quiz 2 · Monitoring", questions:[
      { id:"d3q2a", q:"Which SNMP version provides encryption and authentication?", options:["v1","v2c","v3","v2"], answer:2, explanation:"SNMPv3 adds security; v1/v2c rely on plaintext community strings." },
      { id:"d3q2b", q:"An unsolicited alert pushed by a device to the manager is a:", options:["Poll","Trap","Lease","Flow"], answer:1, explanation:"SNMP traps are device-initiated event notifications." },
      { id:"d3q2c", q:"Choppy VoIP while bandwidth looks fine most likely indicates:", options:["Jitter","Low utilization","High MTBF","DNS failure"], answer:0, explanation:"Jitter (variable latency) degrades real-time audio even with adequate bandwidth." },
      { id:"d3q2d", q:"Which technology reports traffic flow data for bandwidth analysis?", options:["NetFlow","Syslog","ARP","STP"], answer:0, explanation:"NetFlow/sFlow/IPFIX export flow records showing conversations and volumes." },
      { id:"d3q2e", q:"Which syslog severity is the most critical?", options:["7 Debug","4 Warning","0 Emergency","6 Info"], answer:2, explanation:"Severity 0 (Emergency) is the most severe; 7 (Debug) the least." }
    ]},
    { id:"d3q3", title:"Quiz 3 · Availability", questions:[
      { id:"d3q3a", q:"RTO measures:", options:["Acceptable data loss","Time to restore service","Hardware reliability","Backup size"], answer:1, explanation:"RTO = how quickly you must recover service after an outage." },
      { id:"d3q3b", q:"RPO measures:", options:["Time to repair","Maximum acceptable data loss","Mean time between failures","Link utilization"], answer:1, explanation:"RPO = the point in time you can recover to (max data loss window)." },
      { id:"d3q3c", q:"Which site offers near-instant failover at the highest cost?", options:["Cold site","Warm site","Hot site","No site"], answer:2, explanation:"A hot site is fully equipped and synced for immediate cutover." },
      { id:"d3q3d", q:"Which device provides short-term power to ride through brief outages?", options:["Generator","UPS","PDU","ATS"], answer:1, explanation:"A UPS supplies battery power for short outages and clean shutdown/bridge to a generator." },
      { id:"d3q3e", q:"Two firewalls both actively passing traffic and sharing load is:", options:["Active-passive","Active-active","Cold standby","Snapshot"], answer:1, explanation:"Active-active means both nodes process traffic simultaneously." }
    ]},
    { id:"d3q4", title:"Quiz 4 · Backups", questions:[
      { id:"d3q4a", q:"Which backup copies only data changed since the last backup of any type?", options:["Full","Incremental","Differential","Snapshot"], answer:1, explanation:"Incremental captures changes since the last backup (full or incremental)." },
      { id:"d3q4b", q:"A differential backup contains changes since the last:", options:["Incremental","Differential","Full","Snapshot"], answer:2, explanation:"Differential always references the last full backup." },
      { id:"d3q4c", q:"The 3-2-1 rule recommends how many offsite copies?", options:["0","1","2","3"], answer:1, explanation:"3 copies, on 2 media types, with 1 stored offsite." },
      { id:"d3q4d", q:"Which restore is simplest (fewest files needed)?", options:["Full only","Full + all incrementals","Full + last differential","Snapshots only"], answer:0, explanation:"A full backup restores by itself; differential needs full+last diff; incremental needs full+all increments." },
      { id:"d3q4e", q:"MTBF describes:", options:["How long repairs take","Average time between hardware failures","Data loss window","Backup frequency"], answer:1, explanation:"MTBF (Mean Time Between Failures) reflects hardware reliability." }
    ]},
    { id:"d3q5", title:"Quiz 5 · Processes", questions:[
      { id:"d3q5a", q:"A risky configuration change should always include a documented:", options:["Marketing plan","Rollback/backout plan","New SSID","Heat map"], answer:1, explanation:"A rollback plan lets you revert if the change fails validation." },
      { id:"d3q5b", q:"Approved time to perform disruptive work is called a:", options:["Maintenance window","Lease time","RPO","Baseline"], answer:0, explanation:"Maintenance windows schedule disruptive changes with least impact." },
      { id:"d3q5c", q:"Which process posture-checks a device before granting network access?", options:["NAC (802.1X)","NTP","SNMP","STP"], answer:0, explanation:"Network Access Control with 802.1X authenticates/validates devices at the edge." },
      { id:"d3q5d", q:"Preventing 'configuration drift' across devices is the goal of:", options:["Incident response","Configuration management","Load balancing","Port security"], answer:1, explanation:"Configuration management uses golden configs/version control to keep devices consistent." },
      { id:"d3q5e", q:"EOL/EOS planning falls under:", options:["Life-cycle management","DNS management","Change freeze","Site survey"], answer:0, explanation:"Tracking end-of-life/support is part of asset life-cycle management." }
    ]}
  ],
  exam: { id:"d3exam", title:"Domain 3 Final Exam", questions:[
    { id:"d3e1", q:"Monitoring shows response times doubled this week, but you have nothing to compare against. What was missing?", options:["An SLA","A baseline","A NDA","A site survey"], answer:1, hint:"To know something changed, you needed a recorded 'normal' from before.", explanation:"Without a performance baseline, you can't quantify degradation from normal." },
    { id:"d3e2", q:"You need encrypted device monitoring instead of plaintext community strings. Use:", options:["SNMPv1","SNMPv2c","SNMPv3","Syslog"], answer:2, hint:"Only one SNMP version adds real authentication and encryption.", explanation:"SNMPv3 provides authentication and encryption; v1/v2c are plaintext." },
    { id:"d3e3", q:"A backup strategy must minimize restore complexity while keeping nightly backups small. Best combo?", options:["Daily full only","Weekly full + nightly incremental","Weekly full + nightly differential","Snapshots only"], answer:2, hint:"You want small nightly jobs but a restore that needs only two pieces.", explanation:"Full + differential restores from just full + the latest differential — simpler than chasing many incrementals." },
    { id:"d3e4", q:"Management asks the maximum data the business can lose in a disaster. You define the:", options:["RTO","RPO","MTTR","MTBF"], answer:1, hint:"This metric is about the *point in time* you can fall back to, not how fast.", explanation:"RPO sets the acceptable data-loss window; RTO is the time-to-recover." },
    { id:"d3e5", q:"VoIP calls break up though a bandwidth graph looks healthy. Which metric should you investigate?", options:["Throughput","Jitter","MTBF","RPO"], answer:1, hint:"Real-time audio hates *inconsistent* delay more than it hates a slow link.", explanation:"Jitter — variation in packet delay — degrades VoIP even with sufficient bandwidth." },
    { id:"d3e6", q:"Two core routers share one virtual gateway IP so hosts never notice a failure. This is:", options:["LACP","FHRP","STP","NAC"], answer:1, hint:"It's a redundancy protocol working at the 'first hop' for end devices.", explanation:"First Hop Redundancy Protocols (VRRP/HSRP) provide a shared virtual gateway." },
    { id:"d3e7", q:"During a change, a router config breaks routing. Following best practice, you should have prepared a:", options:["New baseline","Rollback/backout plan","Heat map","DHCP scope"], answer:1, hint:"Change management always plans for the change going wrong.", explanation:"A documented rollback plan lets you revert quickly to the last known-good state." },
    { id:"d3e8", q:"Which severity number would a syslog 'Emergency: system unusable' message carry?", options:["7","5","3","0"], answer:3, hint:"Lower numbers are worse; this is the very worst.", explanation:"Emergency is severity 0 (most critical); Debug is 7." },
    { id:"d3e9", q:"A facility needs to survive a 30-minute power blip AND a multi-hour outage. Best pairing?", options:["UPS only","Generator only","UPS + generator","PDU + ATS"], answer:2, hint:"Batteries bridge seconds-to-minutes; something fueled handles the long haul.", explanation:"A UPS bridges the gap while a generator spins up for sustained power." },
    { id:"d3e10", q:"A laptop must pass a health/posture check before getting on the LAN. Which control enforces this?", options:["NAC with 802.1X","SNMP traps","Spanning Tree","NTP"], answer:0, hint:"Think access control that authenticates and inspects a device at the port.", explanation:"NAC using 802.1X authenticates and posture-checks endpoints before granting access." }
  ]}
});
