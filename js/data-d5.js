/* Domain 5 — Network Troubleshooting (24%) */
window.APP_DATA.sections.push({
  id: "d5", number: 5, title: "Network Troubleshooting", weight: 24,
  blurb: "The biggest domain. A repeatable methodology plus the tools and symptom-to-cause reasoning to diagnose cabling, IP, DNS, and wireless problems fast.",
  lessons: [
    {
      id: "d5l1", title: "The Troubleshooting Methodology", minutes: 11,
      content: [
        { type: "p", text: "CompTIA's 7-step method is testable in order. Expect 'what's the NEXT step?' questions." },
        { type: "table", headers: ["#", "Step"],
          rows: [
            ["1","Identify the problem (gather info, question users, duplicate, note changes)"],
            ["2","Establish a theory of probable cause (question the obvious)"],
            ["3","Test the theory to determine the cause"],
            ["4","Establish a plan of action (consider impact)"],
            ["5","Implement the solution or escalate"],
            ["6","Verify full system functionality (and preventive measures)"],
            ["7","Document findings, actions, and outcomes"] ] },
        { type: "key", text: "If a theory is **confirmed**, go to step 4 (plan). If a theory is **not** confirmed, form a new theory or **escalate** (back to step 2). **Documentation is always last.** 'What changed recently?' is the #1 question in step 1." }
      ]
    },
    {
      id: "d5l2", title: "Command-Line Tools", minutes: 15,
      content: [
        { type: "table", headers: ["Tool", "Use it to…"],
          rows: [
            ["ping","Test reachability/latency (ICMP echo)"],
            ["tracert / traceroute","Show the hop-by-hop path; find where it breaks"],
            ["pathping / mtr","Combine ping+traceroute with per-hop loss"],
            ["ipconfig / ifconfig / ip","View/renew IP config (ipconfig /all, /release, /renew)"],
            ["nslookup / dig","Query DNS records"],
            ["netstat","Show active connections & listening ports"],
            ["arp -a","View the IP↔MAC table"],
            ["nmap","Scan hosts/ports/services"],
            ["route","View/modify the routing table"],
            ["tcpdump / Wireshark","Capture and analyze packets"],
            ["iperf","Measure throughput between two hosts"]
          ] },
        { type: "key", text: "Reachability fails? **ping** the loopback (127.0.0.1) → own IP → gateway → remote IP → remote name. Where it first fails localizes the problem. **tracert** shows *where* the path dies; **nslookup** isolates DNS." },
        { type: "h", text: "Hardware tools" },
        { type: "list", items: [
          "**Cable tester** — continuity & wiremap (opens, shorts, miswires).",
          "**Toner probe (fox & hound)** — locate/trace a specific cable.",
          "**Loopback plug** — test a NIC/port.",
          "**OTDR / light meter** — fiber faults and signal loss.",
          "**Punchdown tool** & **crimper** — terminate cable; **WiFi analyzer** — channels/signal." ] }
      ]
    },
    {
      id: "d5l3", title: "Cabling & Physical Issues", minutes: 13,
      content: [
        { type: "list", items: [
          "**Attenuation** — signal loss over distance; exceeding 100 m on copper causes drops.",
          "**Crosstalk** (NEXT/FEXT) — interference between pairs; from untwisting too much at terminations.",
          "**EMI/RFI** — outside interference (motors, fluorescent lights); use shielded cable or fiber.",
          "**Open/short** — broken conductor or two touching; found with a cable tester.",
          "**Wrong pinout** — TX/RX miswire; verify T568A/B consistency.",
          "**Bad/dirty fiber connector** or exceeded bend radius → high loss.",
          "**Duplex mismatch** — one side full, one half → late collisions, terrible throughput.",
          "**Speed mismatch / auto-negotiation failure**, and **bad SFP/transceiver**." ] },
        { type: "h", text: "Interface counters & symptoms" },
        { type: "list", items: [
          "**CRC errors** → bad cable/EMI/connector; **late collisions** → duplex mismatch; **runts/giants** → framing issues.",
          "**Port flapping** → loose cable or failing transceiver.",
          "**Increasing input errors** → physical media problem." ] },
        { type: "key", text: "Steady throughput crater with collisions on a full-duplex link almost always = **duplex mismatch** (hardcode both sides the same, or let both auto-negotiate). CRC errors point to a **physical/cable** fault." }
      ]
    },
    {
      id: "d5l4", title: "IP, DNS & DHCP Problems", minutes: 14,
      content: [
        { type: "h", text: "Addressing symptoms" },
        { type: "list", items: [
          "**169.254.x.x (APIPA)** → DHCP not reachable (server down, relay/IP-helper missing, VLAN issue).",
          "**Duplicate IP** → static conflicts with DHCP; you'll see intermittent connectivity.",
          "**Wrong subnet mask** → can reach some hosts, not others.",
          "**Wrong/missing default gateway** → local works, remote fails.",
          "**Exhausted DHCP scope** → new clients get no lease." ] },
        { type: "h", text: "DNS symptoms" },
        { type: "list", items: [
          "Can ping an **IP** but not the **name** → DNS resolution problem.",
          "Wrong/stale records → use `nslookup`/`dig`; flush cache (`ipconfig /flushdns`).",
          "Wrong DNS server set on client, or missing record on server." ] },
        { type: "h", text: "Routing & connectivity" },
        { type: "list", items: [
          "**tracert** to find where the path breaks (a hop that stops responding).",
          "**Asymmetric routing**, missing route, or ACL/firewall blocking a port.",
          "**MTU/MTU black hole** issues (large packets dropped, small ones pass)." ] },
        { type: "key", text: "Golden test: **ping the IP, then the hostname.** IP works + name fails = **DNS**. Both fail = routing/gateway/physical. Neither even leaves the host = local IP/gateway config." }
      ]
    },
    {
      id: "d5l5", title: "Wireless & Performance Troubleshooting", minutes: 12,
      content: [
        { type: "h", text: "Wireless issues" },
        { type: "list", items: [
          "**Low signal / dead zone** → distance, walls, AP placement; check with a WiFi analyzer/heat map.",
          "**Interference** → overlapping channels, microwaves, Bluetooth (2.4 GHz); pick 1/6/11 or move to 5 GHz.",
          "**Channel overlap / co-channel contention** → too many APs on the same channel.",
          "**Wrong passphrase / mismatched security** (e.g. client only WPA2, AP WPA3-only).",
          "**Roaming problems** → weak overlap between cells; **band steering** misconfig.",
          "**Capacity** → too many clients per AP; **insufficient wireless coverage**." ] },
        { type: "h", text: "Performance issues" },
        { type: "list", items: [
          "**High latency / jitter / packet loss** → congestion, bad QoS, faulty link.",
          "**Bandwidth saturation** → identify top talkers with NetFlow; apply **QoS**.",
          "**Bottleneck** → a slow link/duplex mismatch between fast endpoints.",
          "**Broadcast storm** → missing STP / loop." ] },
        { type: "key", text: "2.4 GHz = range but crowded/interference-prone; 5 GHz = speed but shorter range. Choppy real-time audio = **jitter**. Whole-segment slowdown + flooding = **loop/broadcast storm** (check STP)." }
      ]
    }
  ],
  quizzes: [
    { id:"d5q1", title:"Quiz 1 · Methodology", questions:[
      { id:"d5q1a", q:"What is the FIRST step of the troubleshooting method?", options:["Establish a theory","Identify the problem","Document findings","Implement the solution"], answer:1, explanation:"Step 1 is identifying the problem (gather info, ask what changed)." },
      { id:"d5q1b", q:"After confirming your theory of the cause, the next step is to:", options:["Document everything","Establish a plan of action","Re-question users","Escalate"], answer:1, explanation:"Confirmed theory → step 4, establish a plan of action." },
      { id:"d5q1c", q:"The LAST step is always to:", options:["Verify functionality","Test the theory","Document findings and outcomes","Escalate"], answer:2, explanation:"Documentation is the final step (step 7)." },
      { id:"d5q1d", q:"Your theory is NOT confirmed by testing. You should:", options:["Implement anyway","Establish a new theory or escalate","Document and close","Reboot everything"], answer:1, explanation:"If unconfirmed, form a new theory or escalate." },
      { id:"d5q1e", q:"In step 1, the single most useful question is usually:", options:["What is your password?","What changed recently?","Which vendor made it?","How old is the cable?"], answer:1, explanation:"Recent changes are the most common root cause clue." }
    ]},
    { id:"d5q2", title:"Quiz 2 · Tools", questions:[
      { id:"d5q2a", q:"Which tool shows the hop-by-hop path to a destination?", options:["ping","tracert/traceroute","arp","netstat"], answer:1, explanation:"traceroute/tracert reveals each router hop along the path." },
      { id:"d5q2b", q:"To verify a DNS record resolves correctly, use:", options:["ipconfig","nslookup/dig","ping -t","route"], answer:1, explanation:"nslookup/dig query DNS directly." },
      { id:"d5q2c", q:"Which command renews a Windows DHCP lease?", options:["ipconfig /flushdns","ipconfig /renew","netstat -an","arp -d"], answer:1, explanation:"ipconfig /renew requests a fresh DHCP lease." },
      { id:"d5q2d", q:"Which tool locates a specific cable in a bundle?", options:["Loopback plug","Toner probe (fox & hound)","Multimeter","OTDR"], answer:1, explanation:"A toner probe traces and identifies a specific cable." },
      { id:"d5q2e", q:"Which tool measures achievable throughput between two hosts?", options:["iperf","arp","nslookup","ping"], answer:0, explanation:"iperf generates traffic to measure throughput/bandwidth." }
    ]},
    { id:"d5q3", title:"Quiz 3 · Physical Layer", questions:[
      { id:"d5q3a", q:"Full-duplex link with terrible throughput and late collisions indicates:", options:["DNS failure","Duplex mismatch","APIPA","Wrong gateway"], answer:1, explanation:"Late collisions on a full-duplex link are the signature of a duplex mismatch." },
      { id:"d5q3b", q:"CRC errors on an interface most likely indicate:", options:["A DNS problem","A physical/cable or EMI fault","An expired DHCP scope","A routing loop"], answer:1, explanation:"CRC errors point to bad cabling, connectors, or interference." },
      { id:"d5q3c", q:"Signal loss from running copper beyond 100 m is called:", options:["Crosstalk","Attenuation","Reflection","Jitter"], answer:1, explanation:"Attenuation is signal weakening over distance." },
      { id:"d5q3d", q:"Interference between adjacent wire pairs is:", options:["Crosstalk","Latency","Echo","Collision"], answer:0, explanation:"Crosstalk (NEXT/FEXT) is inter-pair interference, often from over-untwisting." },
      { id:"d5q3e", q:"A port repeatedly going up and down (flapping) suggests:", options:["A perfect cable","A loose cable or failing transceiver","Correct config","High RPO"], answer:1, explanation:"Flapping usually means a loose connector or dying SFP/cable." }
    ]},
    { id:"d5q4", title:"Quiz 4 · IP/DNS/DHCP", questions:[
      { id:"d5q4a", q:"A host can ping 8.8.8.8 but not google.com. The problem is:", options:["Routing","DNS resolution","Bad cable","Duplex mismatch"], answer:1, explanation:"IP works but name fails → DNS resolution issue." },
      { id:"d5q4b", q:"A 169.254.x.x address means:", options:["Static IP set correctly","DHCP server unreachable","DNS is down","Gateway is wrong"], answer:1, explanation:"APIPA self-assignment indicates DHCP wasn't reachable." },
      { id:"d5q4c", q:"Local hosts reachable but nothing remote works. Suspect:", options:["Wrong/missing default gateway","DNS cache","Bad SFP","Channel overlap"], answer:0, explanation:"Local OK + remote fail = default gateway problem." },
      { id:"d5q4d", q:"Intermittent connectivity with an IP conflict warning indicates:", options:["Duplicate IP address","Attenuation","Crosstalk","Jitter"], answer:0, explanation:"A duplicate IP (static vs DHCP) causes intermittent drops." },
      { id:"d5q4e", q:"New clients get no IP while existing ones work. Likely cause:", options:["DNS poisoning","Exhausted DHCP scope","STP loop","Bad fiber"], answer:1, explanation:"An exhausted DHCP pool can't lease addresses to new clients." }
    ]},
    { id:"d5q5", title:"Quiz 5 · Wireless & Performance", questions:[
      { id:"d5q5a", q:"Choppy VoIP audio with adequate bandwidth points to:", options:["Jitter","Attenuation","APIPA","CRC errors"], answer:0, explanation:"Jitter (variable latency) disrupts real-time audio." },
      { id:"d5q5b", q:"Many 2.4 GHz APs interfering should be set to channels:", options:["1, 6, 11","1, 2, 3","All channel 6","Any random"], answer:0, explanation:"Channels 1, 6, 11 are non-overlapping in 2.4 GHz." },
      { id:"d5q5c", q:"A whole switch segment slows down with frames flooding everywhere. Check:", options:["DNS","STP / a switching loop","NTP","RPO"], answer:1, explanation:"A loop/broadcast storm floods the segment — verify Spanning Tree." },
      { id:"d5q5d", q:"Best tool to find Wi-Fi dead zones and channel conflicts:", options:["Cable tester","WiFi analyzer / heat map","OTDR","Crimper"], answer:1, explanation:"A WiFi analyzer/heat map reveals signal coverage and channel use." },
      { id:"d5q5e", q:"To prioritize VoIP over bulk downloads on a congested link, apply:", options:["QoS","STP","NAT","APIPA"], answer:0, explanation:"Quality of Service prioritizes latency-sensitive traffic during congestion." }
    ]}
  ],
  exam: { id:"d5exam", title:"Domain 5 Final Exam", questions:[
    { id:"d5e1", q:"You verified a theory that a bad NIC caused the outage. Per the methodology, your NEXT step is to:", options:["Document the outcome","Establish a plan of action","Form a new theory","Question the user again"], answer:1, hint:"Theory confirmed — you don't jump to fixing or documenting; there's a planning step between.", explanation:"After confirming the cause, step 4 is to establish a plan of action (then implement)." },
    { id:"d5e2", q:"A user can reach internal IPs but no websites by name, while ping 1.1.1.1 succeeds. Where do you look?", options:["Default gateway","DNS configuration","Switch duplex","STP"], answer:1, hint:"Numbers work, names don't — something that translates names is failing.", explanation:"IP reachable + name unresolved isolates the fault to DNS." },
    { id:"d5e3", q:"A gigabit link between two servers crawls and shows late collisions. Most likely cause?", options:["DNS misconfig","Duplex mismatch","DHCP exhaustion","Channel overlap"], answer:1, hint:"Late collisions shouldn't exist on a properly negotiated full-duplex link.", explanation:"Late collisions are the classic symptom of a duplex mismatch." },
    { id:"d5e4", q:"Several PCs show 169.254 addresses after a VLAN change. What broke?", options:["DNS server","Reachability to the DHCP server (relay/helper)","The default route only","Wireless channel plan"], answer:1, hint:"That address means a request went unanswered — likely the path to the lease server.", explanation:"APIPA after a VLAN change usually means the DHCP relay/IP-helper or server path is broken." },
    { id:"d5e5", q:"To pinpoint exactly which hop a connection dies at across the WAN, run:", options:["nslookup","tracert/traceroute","arp -a","netstat"], answer:1, hint:"You want the path, hop by hop, not just a yes/no reachability.", explanation:"traceroute shows where along the path packets stop, localizing the break." },
    { id:"d5e6", q:"Interface counters show rising CRC errors on one switch port. First thing to check?", options:["DNS records","The physical cable/connector and EMI","DHCP scope","Routing table"], answer:1, hint:"CRC = corrupted frames on the wire; think Layer 1, not Layer 3.", explanation:"CRC errors indicate a physical fault — inspect/replace cabling and check for interference." },
    { id:"d5e7", q:"After adding a redundant link, one VLAN's whole segment grinds to a halt with frames flooding. Cause?", options:["DNS loop","Switching loop / broadcast storm (no STP)","DHCP exhaustion","Bad SFP only"], answer:1, hint:"Redundant Layer 2 paths without protection do something destructive in a circle.", explanation:"A loop creates a broadcast storm; verify/enable Spanning Tree." },
    { id:"d5e8", q:"Wi-Fi users near a microwave/break room drop only at lunchtime. Best fix?", options:["Switch to 2.4 GHz channel 6","Move that AP/clients to 5 GHz or change channel","Lengthen the passphrase","Disable QoS"], answer:1, hint:"The interference source lives in the crowded lower band — get away from it.", explanation:"2.4 GHz suffers microwave interference; move to 5 GHz or a cleaner channel." },
    { id:"d5e9", q:"A user reports intermittent connectivity; the switch logs an IP conflict. Likely root cause?", options:["Crosstalk","A static IP duplicating a DHCP-assigned address","Attenuation","Wrong DNS"], answer:1, hint:"Two devices are fighting over the same address.", explanation:"A duplicate IP (often a static set inside the DHCP range) causes intermittent drops." },
    { id:"d5e10", q:"On a saturated link, management wants VoIP protected from large file transfers. Implement:", options:["STP","QoS prioritization","NAT","Port security"], answer:1, hint:"You need to tell the network which traffic matters most when the pipe is full.", explanation:"QoS classifies and prioritizes latency-sensitive VoIP over bulk traffic." }
  ]}
});
