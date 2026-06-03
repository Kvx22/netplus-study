/* Domain 1 — Networking Concepts (23%) */
window.APP_DATA.sections.push({
  id: "d1", number: 1, title: "Networking Concepts", weight: 23,
  blurb: "The foundation: how data moves. Models, ports, addressing, subnetting, cabling and core services. This is the largest concept domain — master it and the rest gets easier.",
  lessons: [
    {
      id: "d1l1", title: "OSI & TCP/IP Models", minutes: 12,
      content: [
        { type: "p", text: "The **OSI model** is a 7-layer reference framework. You must know each layer, its number, its job, and the devices/protocols that live there. CompTIA loves 'at which layer…' questions." },
        { type: "table", headers: ["#", "Layer", "Job", "Lives here"],
          rows: [
            ["7", "Application", "Interface to user apps", "HTTP, DNS, SMTP, FTP"],
            ["6", "Presentation", "Translation, encryption, compression", "TLS, ASCII, JPEG"],
            ["5", "Session", "Start/stop/manage sessions", "RPC, NetBIOS"],
            ["4", "Transport", "End-to-end delivery, **ports**", "TCP, UDP"],
            ["3", "Network", "Logical addressing & routing", "IP, ICMP, routers"],
            ["2", "Data Link", "Physical (MAC) addressing, frames", "Switches, ARP, 802.1Q"],
            ["1", "Physical", "Bits on the wire, signaling", "Cables, hubs, RJ45"]
          ] },
        { type: "key", text: "Mnemonic top→bottom: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing. PDUs: data (7-5) → **segment** (4) → **packet** (3) → **frame** (2) → **bits** (1)." },
        { type: "h", text: "TCP/IP model" },
        { type: "p", text: "A 4-layer practical model: **Application** (OSI 5-7), **Transport** (4), **Internet** (3), **Link/Network Access** (1-2). Same ideas, fewer boxes." },
        { type: "h", text: "TCP vs UDP" },
        { type: "list", items: [
          "**TCP** — connection-oriented, 3-way handshake (SYN, SYN-ACK, ACK), reliable, ordered, retransmits. Use for web, email, file transfer.",
          "**UDP** — connectionless, no handshake, no guaranteed delivery, low overhead. Use for DNS, DHCP, VoIP, streaming, SNMP." ] },
        { type: "key", text: "Reliability lives at Layer 4 in TCP. If a question stresses speed/low-latency/real-time, the answer is usually **UDP**." }
      ]
    },
    {
      id: "d1l2", title: "Ports, Protocols & Traffic Types", minutes: 14,
      content: [
        { type: "p", text: "Memorize these well-known ports — they appear on nearly every exam. Note the transport protocol too." },
        { type: "table", headers: ["Port", "Protocol", "TCP/UDP", "Purpose"],
          rows: [
            ["20/21","FTP","TCP","File transfer (data/control)"],
            ["22","SSH / SCP / SFTP","TCP","Secure remote shell & file copy"],
            ["23","Telnet","TCP","Remote shell (insecure)"],
            ["25","SMTP","TCP","Send email"],
            ["53","DNS","TCP/UDP","Name resolution"],
            ["67/68","DHCP","UDP","Dynamic IP assignment"],
            ["69","TFTP","UDP","Trivial file transfer"],
            ["80","HTTP","TCP","Web (cleartext)"],
            ["110","POP3","TCP","Retrieve email (download)"],
            ["123","NTP","UDP","Time sync"],
            ["143","IMAP","TCP","Retrieve email (sync)"],
            ["161/162","SNMP","UDP","Monitoring / traps"],
            ["389","LDAP","TCP/UDP","Directory services"],
            ["443","HTTPS","TCP","Web (TLS)"],
            ["445","SMB","TCP","Windows file sharing"],
            ["514","Syslog","UDP","Log collection"],
            ["636","LDAPS","TCP","Secure directory"],
            ["3389","RDP","TCP","Remote desktop"]
          ] },
        { type: "key", text: "Secure pairs to remember: HTTP→HTTPS (80→443), FTP→SFTP/FTPS (21→22/990), Telnet→SSH (23→22), LDAP→LDAPS (389→636), DNS→DoH/DoT (853)." },
        { type: "h", text: "Traffic types" },
        { type: "list", items: [
          "**Unicast** — one-to-one.",
          "**Broadcast** — one-to-all on a segment (IPv4 only; e.g. 255.255.255.255). IPv6 has no broadcast.",
          "**Multicast** — one-to-many subscribers (IPv4 224.0.0.0/4).",
          "**Anycast** — one-to-nearest of a group (used by DNS root servers)." ] }
      ]
    },
    {
      id: "d1l3", title: "IPv4 Addressing & Subnetting", minutes: 16,
      content: [
        { type: "p", text: "An IPv4 address is 32 bits, four octets (0-255). It pairs with a **subnet mask** that marks which bits are network vs host." },
        { type: "h", text: "Classes & special ranges" },
        { type: "table", headers: ["Class", "1st octet", "Default mask", "Note"],
          rows: [
            ["A","1-126","/8","127 = loopback"],
            ["B","128-191","/16",""],
            ["C","192-223","/24",""],
            ["D","224-239","—","Multicast"],
            ["E","240-255","—","Experimental"]
          ] },
        { type: "list", items: [
          "**Private (RFC 1918):** 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.",
          "**APIPA:** 169.254.0.0/16 — self-assigned when DHCP fails (a troubleshooting clue!).",
          "**Loopback:** 127.0.0.1.",
          "**CGNAT:** 100.64.0.0/10." ] },
        { type: "h", text: "Subnetting math" },
        { type: "p", text: "Hosts per subnet = 2^(host bits) − 2 (subtract network + broadcast). Block size in the interesting octet = 256 − mask value." },
        { type: "table", headers: ["CIDR", "Mask", "Addresses", "Usable hosts"],
          rows: [
            ["/24","255.255.255.0","256","254"],
            ["/25","255.255.255.128","128","126"],
            ["/26","255.255.255.192","64","62"],
            ["/27","255.255.255.224","32","30"],
            ["/28","255.255.255.240","16","14"],
            ["/29","255.255.255.248","8","6"],
            ["/30","255.255.255.252","4","2"]
          ] },
        { type: "key", text: "A **/30** gives exactly 2 usable hosts — the classic answer for a point-to-point router link. **VLSM** lets you mix mask lengths to avoid wasting addresses." }
      ]
    },
    {
      id: "d1l4", title: "IPv6 Essentials", minutes: 11,
      content: [
        { type: "p", text: "IPv6 is **128 bits**, written as eight groups of four hex digits. Shorten with two rules: drop leading zeros in a group, and replace one run of all-zero groups with `::` (only once)." },
        { type: "p", text: "Example: `2001:0db8:0000:0000:0000:ff00:0042:8329` → `2001:db8::ff00:42:8329`." },
        { type: "table", headers: ["Type", "Prefix", "Like IPv4…"],
          rows: [
            ["Global unicast","2000::/3","Public routable"],
            ["Link-local","fe80::/10","APIPA / on-link only"],
            ["Unique local","fc00::/7 (fd00::/8)","RFC1918 private"],
            ["Loopback","::1","127.0.0.1"],
            ["Multicast","ff00::/8","224.0.0.0/4"]
          ] },
        { type: "key", text: "IPv6 has **no broadcast** — it uses multicast and anycast. Addresses can auto-configure via **SLAAC** (router advertisements + EUI-64). **Dual stack** runs IPv4 and IPv6 together; **tunneling** (6to4, Teredo) carries v6 over v4." }
      ]
    },
    {
      id: "d1l5", title: "Cables, Connectors & Media", minutes: 13,
      content: [
        { type: "h", text: "Copper twisted pair" },
        { type: "table", headers: ["Category", "Max speed", "Distance", "Note"],
          rows: [
            ["Cat5e","1 Gbps","100 m","Baseline today"],
            ["Cat6","1 Gbps (10G ≤55m)","100 m",""],
            ["Cat6a","10 Gbps","100 m","Shielded options"],
            ["Cat7","10 Gbps","100 m","Shielded (S/FTP)"],
            ["Cat8","25/40 Gbps","30 m","Data-center, short runs"]
          ] },
        { type: "list", items: [
          "**Straight-through** (both ends T568B) connects unlike devices; **crossover** (one A, one B) connects like devices — though Auto-MDIX makes this mostly automatic now.",
          "**RJ45 (8P8C)** for Ethernet; **RJ11** for phone lines.",
          "Copper is cheap but limited to ~100 m and is vulnerable to **EMI/crosstalk** — use shielded (STP) or fiber near interference." ] },
        { type: "h", text: "Fiber" },
        { type: "list", items: [
          "**Single-mode (SMF)** — small core, laser, long distance (km+), usually yellow.",
          "**Multi-mode (MMF)** — larger core, LED/VCSEL, shorter runs (hundreds of m), aqua/orange.",
          "Connectors: **LC** (small/duplex), **SC** (square push-pull), **ST** (bayonet), **MPO/MTP** (high-density)." ] },
        { type: "key", text: "Fiber immune to EMI, no crosstalk, longest distance, hardest to tap = best for **security**, long runs, and high-EMI environments. **Coax** (RG-6) = cable internet/CATV with F-type/BNC connectors." }
      ]
    },
    {
      id: "d1l6", title: "Topologies, Network Types & Cloud", minutes: 12,
      content: [
        { type: "h", text: "Physical/logical topologies" },
        { type: "list", items: [
          "**Star** — all nodes to a central switch; dominant LAN topology. One switch fails → its nodes drop.",
          "**Mesh** — every node interconnected; max redundancy (full mesh links = n(n−1)/2), common in WAN/wireless.",
          "**Bus / Ring** — legacy; a single break can take down the segment.",
          "**Hub-and-spoke** and **spine-leaf** (data-center fabric, low east-west latency)." ] },
        { type: "h", text: "Network scopes" },
        { type: "list", items: [
          "**PAN** (personal, Bluetooth), **LAN** (building), **CAN** (campus), **MAN** (metro/city), **WAN** (global).",
          "**WLAN** (wireless LAN), **SAN** (storage area network)." ] },
        { type: "h", text: "Cloud models" },
        { type: "list", items: [
          "**IaaS** — you manage OS/apps, provider gives compute/network (e.g. VMs).",
          "**PaaS** — provider manages runtime; you deploy code.",
          "**SaaS** — fully managed app (e.g. webmail).",
          "Deployment: **public, private, hybrid, community**. **VPC**, **NFV**, and **SDN** (separates control plane from data plane) are key modern terms." ] },
        { type: "key", text: "**SDN** = centralized control plane programmability. **NFV** = network functions (firewall, LB) as software. **Elasticity** & **scalability** are why orgs move to cloud." }
      ]
    }
  ],
  quizzes: [
    { id: "d1q1", title: "Quiz 1 · OSI & Transport", questions: [
      { id:"d1q1a", q:"At which OSI layer do routers make forwarding decisions?", options:["Layer 2 (Data Link)","Layer 3 (Network)","Layer 4 (Transport)","Layer 1 (Physical)"], answer:1, explanation:"Routers use logical IP addresses to route — that's Layer 3, the Network layer." },
      { id:"d1q1b", q:"Which protocol is connectionless and best for real-time VoIP?", options:["TCP","UDP","ICMP","ARP"], answer:1, explanation:"UDP has no handshake and low overhead, ideal for latency-sensitive real-time traffic." },
      { id:"d1q1c", q:"What is the correct TCP three-way handshake order?", options:["ACK, SYN, SYN-ACK","SYN, ACK, SYN-ACK","SYN, SYN-ACK, ACK","SYN-ACK, SYN, ACK"], answer:2, explanation:"The initiator sends SYN, the server replies SYN-ACK, the initiator confirms with ACK." },
      { id:"d1q1d", q:"Which PDU is associated with the Transport layer?", options:["Frame","Packet","Segment","Bit"], answer:2, explanation:"Layer 4 works with segments; packets are Layer 3, frames Layer 2, bits Layer 1." },
      { id:"d1q1e", q:"MAC addresses operate at which layer?", options:["Network","Data Link","Session","Transport"], answer:1, explanation:"MAC (physical hardware) addressing is a Layer 2 / Data Link function." }
    ]},
    { id: "d1q2", title: "Quiz 2 · Ports & Protocols", questions: [
      { id:"d1q2a", q:"Which port does HTTPS use?", options:["80","8080","443","22"], answer:2, explanation:"HTTPS (HTTP over TLS) uses TCP port 443." },
      { id:"d1q2b", q:"SSH, SCP, and SFTP all share which port?", options:["21","22","23","25"], answer:1, explanation:"All three are carried over SSH on TCP 22." },
      { id:"d1q2c", q:"Which protocol/port pair is used to dynamically assign IP addresses?", options:["DNS / 53","DHCP / 67-68","SNMP / 161","NTP / 123"], answer:1, explanation:"DHCP uses UDP 67 (server) and 68 (client)." },
      { id:"d1q2d", q:"A admin needs secure remote desktop. Which port?", options:["3389","389","143","110"], answer:0, explanation:"RDP uses TCP 3389." },
      { id:"d1q2e", q:"Which is the SECURE replacement for Telnet?", options:["FTP","SSH","SMTP","TFTP"], answer:1, explanation:"SSH (22) replaces insecure Telnet (23), encrypting the session." }
    ]},
    { id: "d1q3", title: "Quiz 3 · IPv4 & Subnetting", questions: [
      { id:"d1q3a", q:"Which is a private (RFC 1918) address?", options:["172.32.0.5","11.0.0.1","192.168.10.5","169.254.1.1"], answer:2, explanation:"192.168.0.0/16 is private. 172 private range is only 172.16–172.31; 169.254 is APIPA." },
      { id:"d1q3b", q:"A host shows 169.254.23.9. What happened?", options:["Static IP set","DHCP succeeded","DHCP failed (APIPA)","It's a public IP"], answer:2, explanation:"169.254.0.0/16 is APIPA — auto-assigned when no DHCP server answers." },
      { id:"d1q3c", q:"How many usable hosts in a /27?", options:["32","30","62","14"], answer:1, explanation:"/27 = 32 addresses − 2 (network+broadcast) = 30 usable." },
      { id:"d1q3d", q:"Which mask gives exactly 2 usable hosts for a router link?", options:["/29","/30","/28","/31"], answer:1, explanation:"/30 = 4 addresses, 2 usable — the standard point-to-point link." },
      { id:"d1q3e", q:"What is the default mask for a Class C network?", options:["255.0.0.0","255.255.0.0","255.255.255.0","255.255.255.255"], answer:2, explanation:"Class C default is /24 = 255.255.255.0." }
    ]},
    { id: "d1q4", title: "Quiz 4 · IPv6 & Cabling", questions: [
      { id:"d1q4a", q:"How many bits is an IPv6 address?", options:["32","64","128","256"], answer:2, explanation:"IPv6 is 128 bits, written as eight 16-bit hex groups." },
      { id:"d1q4b", q:"Which IPv6 prefix is link-local?", options:["2000::/3","fe80::/10","fc00::/7","::1"], answer:1, explanation:"fe80::/10 is link-local — analogous to IPv4 APIPA." },
      { id:"d1q4c", q:"Which cable category supports 10 Gbps over a full 100 m?", options:["Cat5e","Cat6a","Cat3","Cat5"], answer:1, explanation:"Cat6a does 10 Gbps to 100 m; plain Cat6 only reaches 10G at ~55 m." },
      { id:"d1q4d", q:"Best media for a 2 km run immune to EMI?", options:["Cat6 UTP","Single-mode fiber","Coax RG-6","Cat5e"], answer:1, explanation:"Single-mode fiber spans kilometers and is immune to electromagnetic interference." },
      { id:"d1q4e", q:"IPv6 does NOT use which of these?", options:["Multicast","Anycast","Broadcast","Unicast"], answer:2, explanation:"IPv6 eliminated broadcast, replacing it with multicast/anycast." }
    ]},
    { id: "d1q5", title: "Quiz 5 · Topologies & Cloud", questions: [
      { id:"d1q5a", q:"Which topology connects every node to a central switch?", options:["Bus","Ring","Star","Mesh"], answer:2, explanation:"Star is the dominant modern LAN topology, centered on a switch." },
      { id:"d1q5b", q:"A cloud model where the provider delivers VMs and you manage the OS is:", options:["SaaS","PaaS","IaaS","DaaS"], answer:2, explanation:"IaaS gives infrastructure (compute/storage/network); you manage OS and up." },
      { id:"d1q5c", q:"Which technology separates the control plane from the data plane?", options:["NAT","SDN","VLAN","STP"], answer:1, explanation:"Software-Defined Networking centralizes the control plane for programmability." },
      { id:"d1q5d", q:"A city-wide network spanning multiple buildings is a:", options:["PAN","LAN","MAN","PAN"], answer:2, explanation:"A Metropolitan Area Network (MAN) covers a city/metro area." },
      { id:"d1q5e", q:"Which provides the MOST redundancy between sites?", options:["Star","Full mesh","Bus","Ring"], answer:1, explanation:"Full mesh interconnects every node, maximizing redundant paths." }
    ]}
  ],
  exam: { id: "d1exam", title: "Domain 1 Final Exam", questions: [
    { id:"d1e1", q:"A workstation can reach devices on its own subnet but nothing beyond it. At which OSI layer is the most likely misconfiguration?", options:["Layer 1","Layer 2","Layer 3","Layer 7"], answer:2, hint:"Reaching 'beyond the subnet' is about routing and logical addressing — think gateways.", explanation:"Local works but remote fails → a Layer 3 issue, typically a wrong/missing default gateway." },
    { id:"d1e2", q:"You must allow encrypted web traffic and secure file transfer over SSH through a firewall. Which two ports?", options:["80 and 21","443 and 22","8080 and 23","443 and 21"], answer:1, hint:"One port is HTTP's secure sibling; the other is the all-purpose secure shell port.", explanation:"HTTPS = 443, SFTP rides SSH = 22." },
    { id:"d1e3", q:"A subnet must support 50 hosts with the fewest wasted addresses. Which prefix?", options:["/24","/25","/26","/27"], answer:2, hint:"Find the smallest block whose usable count (2^h − 2) still clears your host number.", explanation:"/26 = 62 usable hosts, the tightest fit above 50. /27 only gives 30." },
    { id:"d1e4", q:"A PC shows IP 169.254.88.4 and can't reach the internet. Most likely cause?", options:["Wrong DNS server","DHCP server unreachable","Duplicate static IP","Bad HTTPS certificate"], answer:1, hint:"That address block is what a host gives itself when nobody answers a certain request.", explanation:"APIPA (169.254.x.x) means the DHCP DORA process failed to get a lease." },
    { id:"d1e5", q:"Which statement about UDP is TRUE?", options:["It guarantees ordered delivery","It performs a three-way handshake","It has lower overhead than TCP","It retransmits lost segments"], answer:2, hint:"Think about what you give up to gain speed.", explanation:"UDP is connectionless with minimal overhead; no handshake, ordering, or retransmission." },
    { id:"d1e6", q:"Condense 2001:0db8:0000:0000:0000:0000:0000:0001 correctly.", options:["2001:db8::1","2001:db8:0:1","2001::db8::1","2001:0db8::0001:1"], answer:0, hint:"Drop leading zeros, and collapse the longest single run of zero-groups exactly once.", explanation:"2001:db8::1 — '::' replaces the six zero groups once; leading zeros dropped." },
    { id:"d1e7", q:"An engineer needs a point-to-point WAN link between two routers, wasting no addresses. Best mask?", options:["/28","/29","/30","/24"], answer:2, hint:"Two endpoints, nothing else — what's the smallest subnet that still has usable hosts?", explanation:"/30 gives exactly 2 usable addresses for a P2P link." },
    { id:"d1e8", q:"Which media should you choose for a run through a factory floor with heavy electromagnetic interference?", options:["Cat5e UTP","Coax","Fiber optic","Cat6 UTP"], answer:2, hint:"One medium carries light, not electricity — interference can't touch it.", explanation:"Fiber is immune to EMI, the right pick near motors/industrial equipment." },
    { id:"d1e9", q:"In which cloud model does the customer manage the application but NOT the operating system or runtime?", options:["IaaS","PaaS","SaaS","On-prem"], answer:1, hint:"You bring code; the provider brings the platform underneath it.", explanation:"PaaS — the provider manages OS/runtime; the customer deploys and manages the app/code." },
    { id:"d1e10", q:"Which traffic type delivers a single stream to the nearest member of a group, used by DNS root servers?", options:["Broadcast","Multicast","Anycast","Unicast"], answer:2, hint:"'Nearest one of many' is the key phrase.", explanation:"Anycast routes to the topologically nearest node sharing the address." }
  ]}
});
