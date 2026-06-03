/* Domain 2 — Network Implementation (20%) */
window.APP_DATA.sections.push({
  id: "d2", number: 2, title: "Network Implementation", weight: 20,
  blurb: "Building the network: routing, switching, wireless, and the appliances that tie it together. Heavy on configuration choices and 'which device/protocol' decisions.",
  lessons: [
    {
      id: "d2l1", title: "Routing Technologies", minutes: 14,
      content: [
        { type: "p", text: "Routers move packets between networks using a **routing table**. Routes are either **static** (manually set, no overhead, no auto-failover) or **dynamic** (protocols that learn and adapt)." },
        { type: "h", text: "Dynamic routing protocol families" },
        { type: "table", headers: ["Protocol", "Type", "Metric", "Notes"],
          rows: [
            ["RIP","Distance vector","Hop count","Max 15 hops; simple, slow to converge"],
            ["OSPF","Link state","Cost (bandwidth)","Open standard, fast convergence, areas"],
            ["EIGRP","Advanced/hybrid","Bandwidth+delay","Cisco; fast"],
            ["BGP","Path vector","AS path/policy","The routing protocol of the Internet"]
          ] },
        { type: "key", text: "**Administrative distance (AD)** breaks ties when multiple protocols offer a route — lower is more trusted: Connected 0, Static 1, EIGRP 90, OSPF 110, RIP 120. The **default route** is 0.0.0.0/0 (the 'gateway of last resort')." },
        { type: "h", text: "Supporting concepts" },
        { type: "list", items: [
          "**NAT/PAT** — translate private IPs to public; PAT (overload) maps many hosts to one public IP via ports.",
          "**Longest prefix match** — the most specific matching route wins.",
          "**FHRP** (VRRP/HSRP) — gives hosts a virtual gateway IP for router redundancy." ] }
      ]
    },
    {
      id: "d2l2", title: "Switching, VLANs & STP", minutes: 15,
      content: [
        { type: "p", text: "Switches forward **frames** using a **MAC address table** (learned by reading source MACs). Unknown destinations are flooded out all ports except the source." },
        { type: "h", text: "VLANs & trunking" },
        { type: "list", items: [
          "A **VLAN** is a logical broadcast domain — segments traffic without separate hardware.",
          "An **access port** carries one VLAN to an endpoint; a **trunk port** carries many VLANs between switches using **802.1Q** tagging.",
          "The **native VLAN** on a trunk is untagged (leave it unused/changed for security).",
          "**Inter-VLAN routing** needs a Layer 3 device (router-on-a-stick or L3 switch/SVI)." ] },
        { type: "h", text: "Spanning Tree Protocol (STP)" },
        { type: "p", text: "STP (802.1D; rapid version **RSTP 802.1w**) prevents Layer 2 **switching loops** by blocking redundant paths, electing a **root bridge** (lowest bridge ID)." },
        { type: "key", text: "Loops cause **broadcast storms** and MAC table instability. STP fixes that. **BPDU Guard** and **PortFast** protect/optimize edge ports." },
        { type: "h", text: "Port features" },
        { type: "list", items: [
          "**Port security** — limits/locks MAC addresses per port (stops rogue devices).",
          "**Link aggregation (LACP, 802.3ad)** — bundles ports for more bandwidth/redundancy.",
          "**PoE** — power over the data cable: 802.3af ≈15.4W, 802.3at (PoE+) ≈30W, 802.3bt (PoE++) 60–100W.",
          "**Jumbo frames** — MTU up to ~9000 bytes for storage/iSCSI efficiency." ] }
      ]
    },
    {
      id: "d2l3", title: "Wireless Standards & Design", minutes: 14,
      content: [
        { type: "table", headers: ["Standard", "Wi-Fi name", "Band(s)", "Max (theoretical)"],
          rows: [
            ["802.11a","—","5 GHz","54 Mbps"],
            ["802.11b","—","2.4 GHz","11 Mbps"],
            ["802.11g","—","2.4 GHz","54 Mbps"],
            ["802.11n","Wi-Fi 4","2.4/5 GHz","600 Mbps (MIMO)"],
            ["802.11ac","Wi-Fi 5","5 GHz","~6.9 Gbps (MU-MIMO)"],
            ["802.11ax","Wi-Fi 6/6E","2.4/5/6 GHz","~9.6 Gbps (OFDMA)"]
          ] },
        { type: "key", text: "**2.4 GHz** = longer range, more interference, only 3 non-overlapping channels (**1, 6, 11**). **5/6 GHz** = more channels, more throughput, shorter range. Wi-Fi 6E adds the 6 GHz band." },
        { type: "h", text: "Design & antennas" },
        { type: "list", items: [
          "**Omnidirectional** antennas radiate all around (typical AP); **directional** (Yagi/parabolic) focus a beam for point-to-point/long range.",
          "Avoid **co-channel** and **adjacent-channel interference** with a proper channel plan.",
          "A **site survey / heat map** validates coverage; watch for dead zones and overlapping cells.",
          "**SSID** = network name; **BSSID** = the AP's MAC. Use a **wireless controller (WLC)** to manage many APs (roaming, RF tuning)." ] }
      ]
    },
    {
      id: "d2l4", title: "Network Appliances & Services", minutes: 13,
      content: [
        { type: "table", headers: ["Device", "Layer", "Role"],
          rows: [
            ["Hub","1","Dumb repeater (legacy, one collision domain)"],
            ["Switch","2","Frame forwarding, VLANs"],
            ["Router","3","Routes between networks"],
            ["Firewall","3-7","Filters by rules/ACLs; stateful inspection"],
            ["Load balancer","4-7","Spreads traffic across servers"],
            ["Proxy","7","Intermediary for client (forward) or server (reverse)"],
            ["IDS / IPS","3-7","Detect / detect+block intrusions"]
          ] },
        { type: "list", items: [
          "**Stateful** firewall tracks connection state; **stateless** filters each packet alone via ACLs.",
          "**NGFW** adds app-awareness, IPS, and deep inspection.",
          "**Forward proxy** hides clients & caches/filters web; **reverse proxy** fronts servers (TLS offload, LB).",
          "**IDS** alerts only (out-of-band); **IPS** sits inline and can drop malicious traffic." ] },
        { type: "h", text: "Core services" },
        { type: "list", items: [
          "**DHCP** — leases IPs; key options: scope, reservation, exclusion, **DHCP relay/IP helper** to forward requests across subnets.",
          "**DNS** record types: **A** (IPv4), **AAAA** (IPv6), **CNAME** (alias), **MX** (mail), **PTR** (reverse), **TXT** (SPF/DKIM), **NS**, **SOA**.",
          "**NTP** keeps clocks in sync (critical for logs, certs, Kerberos)." ] },
        { type: "key", text: "Classic mappings: 'spread load across web servers' → **load balancer**; 'cache & filter user web access' → **forward proxy**; 'forward DHCP across a router' → **IP helper/relay'." }
      ]
    }
  ],
  quizzes: [
    { id:"d2q1", title:"Quiz 1 · Routing", questions:[
      { id:"d2q1a", q:"Which routing protocol is used between autonomous systems on the Internet?", options:["RIP","OSPF","BGP","EIGRP"], answer:2, explanation:"BGP is the path-vector protocol that connects autonomous systems across the Internet." },
      { id:"d2q1b", q:"If both OSPF and RIP offer a route to the same network, which is chosen and why?", options:["RIP, lower hop count","OSPF, lower administrative distance","RIP, higher AD","OSPF, higher metric"], answer:1, explanation:"OSPF's AD is 110 vs RIP's 120; lower AD wins regardless of metric." },
      { id:"d2q1c", q:"RIP becomes unusable beyond how many hops?", options:["15","16","255","32"], answer:0, explanation:"RIP's max is 15 hops; 16 is considered unreachable (infinity)." },
      { id:"d2q1d", q:"What does PAT primarily conserve?", options:["MAC addresses","Public IPv4 addresses","VLAN IDs","Bandwidth"], answer:1, explanation:"PAT maps many private hosts to one public IP using ports, conserving scarce public IPv4." },
      { id:"d2q1e", q:"A default route is written as:", options:["255.255.255.255","127.0.0.1","0.0.0.0/0","169.254.0.0/16"], answer:2, explanation:"0.0.0.0/0 matches any destination — the gateway of last resort." }
    ]},
    { id:"d2q2", title:"Quiz 2 · Switching & VLANs", questions:[
      { id:"d2q2a", q:"Which standard tags frames for VLAN trunking?", options:["802.1X","802.1Q","802.3af","802.11ac"], answer:1, explanation:"802.1Q inserts the VLAN tag into Ethernet frames on trunk links." },
      { id:"d2q2b", q:"What problem does Spanning Tree Protocol prevent?", options:["IP conflicts","Layer 2 switching loops","DNS poisoning","Slow DHCP"], answer:1, explanation:"STP blocks redundant paths to stop loops and broadcast storms." },
      { id:"d2q2c", q:"What is required to route traffic between two VLANs?", options:["A hub","A Layer 3 device","A crossover cable","More switches"], answer:1, explanation:"Inter-VLAN routing needs a router or Layer 3 switch (SVI)." },
      { id:"d2q2d", q:"802.3at (PoE+) delivers approximately how much power per port?", options:["15.4 W","30 W","60 W","100 W"], answer:1, explanation:"PoE+ (802.3at) provides ~30W; standard PoE (af) is ~15.4W." },
      { id:"d2q2e", q:"Which feature limits the MAC addresses allowed on a switch port?", options:["Port security","Trunking","Jumbo frames","LACP"], answer:0, explanation:"Port security restricts/locks MACs per port to stop rogue devices." }
    ]},
    { id:"d2q3", title:"Quiz 3 · Wireless", questions:[
      { id:"d2q3a", q:"Which 2.4 GHz channels are non-overlapping (US)?", options:["1, 5, 9","1, 6, 11","2, 7, 12","1, 4, 8"], answer:1, explanation:"Channels 1, 6, and 11 don't overlap in the 2.4 GHz band." },
      { id:"d2q3b", q:"Which standard introduced the 6 GHz band?", options:["802.11n","802.11ac","802.11ax (Wi-Fi 6E)","802.11g"], answer:2, explanation:"Wi-Fi 6E (802.11ax) extends into the 6 GHz band." },
      { id:"d2q3c", q:"For a long-range point-to-point wireless bridge, choose which antenna?", options:["Omnidirectional","Directional (Yagi/parabolic)","Dipole","Rubber duck"], answer:1, explanation:"Directional antennas focus signal energy for distance and point-to-point links." },
      { id:"d2q3d", q:"What does a wireless site survey / heat map identify?", options:["Open TCP ports","Coverage gaps and interference","DNS records","Routing loops"], answer:1, explanation:"A survey maps signal strength, coverage holes, and interference for AP placement." },
      { id:"d2q3e", q:"The MAC address that identifies a specific access point radio is the:", options:["SSID","BSSID","ESSID","VLAN"], answer:1, explanation:"BSSID is the AP radio's MAC; SSID is the human-readable network name." }
    ]},
    { id:"d2q4", title:"Quiz 4 · Appliances", questions:[
      { id:"d2q4a", q:"Which device distributes incoming requests across multiple servers?", options:["Proxy","Load balancer","Hub","Repeater"], answer:1, explanation:"A load balancer spreads traffic to improve availability and scale." },
      { id:"d2q4b", q:"An IDS differs from an IPS because the IDS:", options:["Blocks traffic inline","Only detects and alerts","Routes packets","Assigns IPs"], answer:1, explanation:"IDS is passive/out-of-band (alerts); IPS is inline and can block." },
      { id:"d2q4c", q:"A reverse proxy primarily protects and fronts:", options:["Internal clients","Servers","Switches","DNS roots"], answer:1, explanation:"Reverse proxies sit in front of servers (TLS offload, caching, LB)." },
      { id:"d2q4d", q:"Which firewall type tracks the state of active connections?", options:["Stateless","Stateful","Packet hub","Proxy ARP"], answer:1, explanation:"A stateful firewall maintains a connection table to allow return traffic intelligently." },
      { id:"d2q4e", q:"What forwards DHCP requests from a client subnet to a DHCP server on another subnet?", options:["DNS forwarder","IP helper / DHCP relay","Default gateway only","STP"], answer:1, explanation:"An IP helper/DHCP relay forwards broadcast DHCP requests across subnets." }
    ]},
    { id:"d2q5", title:"Quiz 5 · Services & DNS", questions:[
      { id:"d2q5a", q:"Which DNS record maps a hostname to an IPv6 address?", options:["A","AAAA","MX","CNAME"], answer:1, explanation:"AAAA records hold IPv6 addresses; A records hold IPv4." },
      { id:"d2q5b", q:"Which DNS record directs email to a mail server?", options:["PTR","TXT","MX","NS"], answer:2, explanation:"MX (Mail Exchanger) records route email for a domain." },
      { id:"d2q5c", q:"A CNAME record is used to:", options:["Reverse-resolve an IP","Create an alias to another name","Sign DNS responses","Assign a MAC"], answer:1, explanation:"CNAME aliases one hostname to another canonical name." },
      { id:"d2q5d", q:"A reserved IP that always goes to the same device via DHCP is a:", options:["Exclusion","Reservation","Scope","Lease time"], answer:1, explanation:"A DHCP reservation binds a MAC to a fixed IP within the scope." },
      { id:"d2q5e", q:"Why is NTP critical to security systems like Kerberos and certificates?", options:["It encrypts traffic","It synchronizes clocks","It assigns IPs","It blocks malware"], answer:1, explanation:"Accurate time is required for ticket/cert validity and correlated logging." }
    ]}
  ],
  exam: { id:"d2exam", title:"Domain 2 Final Exam", questions:[
    { id:"d2e1", q:"A router has routes to 10.1.1.0/24 from both OSPF and EIGRP. Which is installed, and what's the deciding factor?", options:["OSPF, lower AD","EIGRP, lower AD","OSPF, lower metric","EIGRP, higher hop count"], answer:1, hint:"Two different protocols disagree — the router trusts one source more by default. Smaller number wins.", explanation:"EIGRP's AD (90) is lower than OSPF's (110), so EIGRP is preferred." },
    { id:"d2e2", q:"Users in VLAN 10 cannot reach VLAN 20 though both work internally. What's missing?", options:["A second DHCP scope","Inter-VLAN routing (L3 device/SVI)","A crossover cable","STP"], answer:1, hint:"VLANs are separate broadcast domains — crossing between them needs something that operates a layer up.", explanation:"Traffic between VLANs requires a Layer 3 device or switch SVI to route." },
    { id:"d2e3", q:"After adding a redundant switch link, the network suffers broadcast storms. What should be enabled?", options:["Port mirroring","Spanning Tree Protocol","Jumbo frames","Port forwarding"], answer:1, hint:"Redundant Layer 2 paths can loop; a protocol exists specifically to block the extra path.", explanation:"STP blocks the redundant path to break the loop and stop the storm." },
    { id:"d2e4", q:"An office needs maximum Wi-Fi throughput with least interference in a dense building. Best choice?", options:["802.11g on 2.4 GHz","802.11ax on 5/6 GHz","802.11b","802.11a only"], answer:1, hint:"Newer standard, higher bands — more clean channels and modern modulation.", explanation:"Wi-Fi 6/6E (802.11ax) on 5/6 GHz gives the most channels and throughput in dense areas." },
    { id:"d2e5", q:"You must hide ~200 internal hosts behind one public IP. Which technology?", options:["Static NAT","PAT (NAT overload)","DNS round robin","Proxy ARP"], answer:1, hint:"Many to one — the trick is using port numbers to tell sessions apart.", explanation:"PAT (NAT overload) multiplexes many private hosts onto one public IP via ports." },
    { id:"d2e6", q:"A security audit says the trunk's native VLAN is the default VLAN 1 carrying data. The risk is:", options:["Slower routing","VLAN hopping","IP exhaustion","DNS spoofing"], answer:1, hint:"Untagged traffic on a trunk can be abused to jump where it shouldn't.", explanation:"Leaving native VLAN as default/data enables VLAN hopping; change it to an unused VLAN." },
    { id:"d2e7", q:"Which device should front a web farm to provide TLS offload and distribute sessions?", options:["Forward proxy","Reverse proxy / load balancer","Layer 2 switch","IDS"], answer:1, hint:"It sits in front of the servers, not the clients, and shares the work.", explanation:"A reverse proxy/load balancer terminates TLS and balances traffic to backend servers." },
    { id:"d2e8", q:"An IP phone needs power and data over one cable, drawing ~25W. Minimum standard?", options:["802.3af","802.3at","802.3ad","802.11ac"], answer:1, hint:"Plain PoE tops out near 15W — you need the '+' tier.", explanation:"802.3at (PoE+) supplies ~30W, enough for a 25W device; 802.3af only ~15.4W." },
    { id:"d2e9", q:"Email to a domain is failing. Which DNS record should you verify first?", options:["A","CNAME","MX","PTR"], answer:2, hint:"Which record type literally points mail to its destination?", explanation:"MX records direct mail; a missing/incorrect MX breaks inbound email." },
    { id:"d2e10", q:"To give hosts a single virtual gateway IP shared by two redundant routers, use:", options:["STP","FHRP (VRRP/HSRP)","LACP","802.1Q"], answer:1, hint:"You want gateway redundancy that's invisible to end hosts.", explanation:"First Hop Redundancy Protocols (VRRP/HSRP) present one virtual gateway across redundant routers." }
  ]}
});
