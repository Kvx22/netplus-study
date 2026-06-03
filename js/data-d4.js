/* Domain 4 — Network Security (14%) */
window.APP_DATA.sections.push({
  id: "d4", number: 4, title: "Network Security", weight: 14,
  blurb: "Protecting the network: core principles, the attacks you'll be asked to recognize, authentication systems, and hardening. Smaller domain, high-value concepts.",
  lessons: [
    {
      id: "d4l1", title: "Security Concepts & Models", minutes: 12,
      content: [
        { type: "h", text: "Foundational triads" },
        { type: "list", items: [
          "**CIA triad** — **Confidentiality** (encryption, access control), **Integrity** (hashing, signatures), **Availability** (redundancy, DDoS protection).",
          "**AAA** — **Authentication** (who you are), **Authorization** (what you may do), **Accounting** (logging what you did).",
          "**Non-repudiation** — proof of action (digital signatures) so a user can't deny it." ] },
        { type: "h", text: "Modern frameworks" },
        { type: "list", items: [
          "**Defense in depth** — layered controls so no single failure is fatal.",
          "**Zero Trust** — never trust, always verify; authenticate every request, assume breach, **least privilege**, micro-segmentation.",
          "**Least privilege** & **separation of duties** limit blast radius and insider risk.",
          "**Risk concepts:** threat, vulnerability, exploit; risk = likelihood × impact." ] },
        { type: "h", text: "Encryption basics" },
        { type: "list", items: [
          "**Symmetric** (AES) — one shared key, fast, bulk data. **Asymmetric** (RSA, ECC) — public/private key pair, used for key exchange & signatures.",
          "**Hashing** (SHA-256) — integrity, one-way. **TLS** secures data in transit; **IPsec** secures VPN tunnels." ] },
        { type: "key", text: "Match the goal: secrecy→**Confidentiality/encryption**; 'has it been tampered with?'→**Integrity/hashing**; 'is it reachable?'→**Availability**." }
      ]
    },
    {
      id: "d4l2", title: "Threats & Attacks", minutes: 15,
      content: [
        { type: "h", text: "Network attacks" },
        { type: "table", headers: ["Attack", "What it does"],
          rows: [
            ["DoS / DDoS","Floods a target to exhaust resources (DDoS = many sources/botnet)"],
            ["On-path (MITM)","Attacker intercepts/relays traffic between two parties"],
            ["ARP spoofing/poisoning","Fakes MAC↔IP mappings to redirect LAN traffic"],
            ["DNS poisoning","Corrupts DNS answers to redirect users"],
            ["MAC flooding","Overflows switch CAM table to force flooding (sniffing)"],
            ["VLAN hopping","Escapes a VLAN via double-tagging/switch spoofing"],
            ["Rogue DHCP","Hands out bad gateways/DNS to hijack clients"]
          ] },
        { type: "h", text: "Wireless attacks" },
        { type: "list", items: [
          "**Rogue AP** — unauthorized access point on your network.",
          "**Evil twin** — a malicious AP mimicking a legitimate SSID to harvest credentials.",
          "**Deauthentication** attack — forces clients off to capture handshakes.",
          "**War driving** — scanning for open wireless." ] },
        { type: "h", text: "Human & malware" },
        { type: "list", items: [
          "**Social engineering:** **phishing** (email), **spear phishing** (targeted), **whaling** (executives), **vishing** (voice), **smishing** (SMS), **pretexting**, **tailgating**.",
          "**Malware:** ransomware, worm, trojan, rootkit, spyware, logic bomb.",
          "**Insider threat** and **zero-day** (unknown/unpatched vulnerability)." ] },
        { type: "key", text: "'Same SSID, fake AP stealing creds' = **evil twin**. 'Fake gateway via DHCP' = **rogue DHCP**. 'Switch CAM overflow to sniff' = **MAC flooding** (mitigate with **port security**)." }
      ]
    },
    {
      id: "d4l3", title: "Authentication & Access Control", minutes: 13,
      content: [
        { type: "table", headers: ["System", "Transport/Port", "Notes"],
          rows: [
            ["RADIUS","UDP 1812/1813","Encrypts only the password; AAA; cross-vendor"],
            ["TACACS+","TCP 49","Encrypts the whole payload; Cisco; granular command authz"],
            ["Kerberos","TCP/UDP 88","Ticket-based SSO (KDC); time-sensitive"],
            ["LDAP / LDAPS","389 / 636","Directory queries (AD)"]
          ] },
        { type: "h", text: "Access concepts" },
        { type: "list", items: [
          "**802.1X** — port-based network access control using **EAP** with a RADIUS server; a **supplicant** authenticates to an **authenticator** (switch/AP) backed by an **authentication server**.",
          "**MFA** combines factors: something you **know** (password), **have** (token/phone), **are** (biometric), plus **somewhere you are** / **something you do**.",
          "**SSO** — one login for many services (often Kerberos/SAML).",
          "Access models: **RBAC** (role-based), **MAC** (mandatory/labels), **DAC** (owner-controlled)." ] },
        { type: "key", text: "RADIUS vs TACACS+: TACACS+ uses **TCP 49** and encrypts the **entire** packet with granular command control; RADIUS uses **UDP** and encrypts only the password. 802.1X = the framework that ties switches/APs to RADIUS." }
      ]
    },
    {
      id: "d4l4", title: "Hardening & Wireless Security", minutes: 12,
      content: [
        { type: "h", text: "Device & network hardening" },
        { type: "list", items: [
          "Change **default credentials**, disable unused ports/services, update firmware.",
          "**Port security**, **DHCP snooping** (stops rogue DHCP), **Dynamic ARP Inspection** (stops ARP spoofing), **BPDU Guard**.",
          "**Network segmentation / VLANs / DMZ (screened subnet)** isolate exposed services.",
          "**ACLs** and firewalls enforce least-privilege traffic; **disable Telnet/HTTP**, use SSH/HTTPS.",
          "**Private VLANs**, **MAC filtering**, and **NAC** for endpoint control." ] },
        { type: "h", text: "Wireless security" },
        { type: "table", headers: ["Standard", "Crypto", "Verdict"],
          rows: [
            ["WEP","RC4","Broken — never use"],
            ["WPA","TKIP","Deprecated"],
            ["WPA2","AES-CCMP","Strong (PSK or Enterprise/802.1X)"],
            ["WPA3","AES + SAE","Current best; resists offline cracking"]
          ] },
        { type: "list", items: [
          "**WPA2/WPA3-Enterprise** uses 802.1X/RADIUS (per-user creds) vs **Personal** (shared PSK).",
          "Disable **WPS**, hide/limit SSIDs only as defense-in-depth (not real security), use a **guest network** isolated from internal.",
          "**Captive portal** for guest auth; rotate keys; strong passphrases." ] },
        { type: "key", text: "Best current Wi-Fi security = **WPA3**; if unavailable, **WPA2-AES**. Never WEP/WPA-TKIP. 'Stops rogue DHCP' = **DHCP snooping**; 'stops ARP poisoning' = **Dynamic ARP Inspection**." }
      ]
    }
  ],
  quizzes: [
    { id:"d4q1", title:"Quiz 1 · Core Concepts", questions:[
      { id:"d4q1a", q:"Encrypting a file to keep it secret supports which CIA principle?", options:["Integrity","Availability","Confidentiality","Non-repudiation"], answer:2, explanation:"Encryption protects confidentiality (secrecy of data)." },
      { id:"d4q1b", q:"Verifying a file hasn't been altered uses:", options:["Hashing (integrity)","Load balancing","DHCP","A UPS"], answer:0, explanation:"Hashing verifies integrity — any change alters the hash." },
      { id:"d4q1c", q:"'Never trust, always verify; assume breach' describes:", options:["Defense in depth","Zero Trust","Open access","DAC"], answer:1, explanation:"Zero Trust verifies every request and enforces least privilege." },
      { id:"d4q1d", q:"In AAA, recording what a user did is:", options:["Authentication","Authorization","Accounting","Encryption"], answer:2, explanation:"Accounting logs actions; authentication identifies, authorization permits." },
      { id:"d4q1e", q:"Which uses a public/private key pair?", options:["AES","Asymmetric (RSA)","SHA-256","WEP"], answer:1, explanation:"Asymmetric crypto (RSA/ECC) uses key pairs; AES is symmetric; SHA is hashing." }
    ]},
    { id:"d4q2", title:"Quiz 2 · Attacks", questions:[
      { id:"d4q2a", q:"A fake access point mimicking your corporate SSID to steal credentials is a(n):", options:["Rogue DHCP","Evil twin","MAC flood","Logic bomb"], answer:1, explanation:"An evil twin impersonates a legitimate SSID to harvest credentials." },
      { id:"d4q2b", q:"Flooding a switch's CAM table to force it to broadcast frames is:", options:["ARP spoofing","MAC flooding","DNS poisoning","Phishing"], answer:1, explanation:"MAC flooding overflows the CAM table; mitigate with port security." },
      { id:"d4q2c", q:"Many compromised hosts flooding one target describes a:", options:["DoS","DDoS","MITM","Replay"], answer:1, explanation:"A Distributed DoS uses many sources (a botnet) against one target." },
      { id:"d4q2d", q:"A targeted phishing email aimed at a company's CFO is:", options:["Whaling","Smishing","Vishing","War driving"], answer:0, explanation:"Whaling targets high-value executives specifically." },
      { id:"d4q2e", q:"An attacker secretly relaying traffic between two parties is performing a(n):", options:["On-path (MITM) attack","DDoS","Brute force","Tailgating"], answer:0, explanation:"On-path/MITM intercepts and may alter traffic between endpoints." }
    ]},
    { id:"d4q3", title:"Quiz 3 · Authentication", questions:[
      { id:"d4q3a", q:"Which protocol encrypts the entire payload and runs over TCP 49?", options:["RADIUS","TACACS+","Kerberos","LDAP"], answer:1, explanation:"TACACS+ (TCP 49) encrypts the whole packet and offers granular command authorization." },
      { id:"d4q3b", q:"802.1X port-based authentication relies on which back-end server?", options:["DNS","RADIUS","NTP","DHCP"], answer:1, explanation:"802.1X uses EAP with a RADIUS authentication server." },
      { id:"d4q3c", q:"Which is an example of multifactor authentication?", options:["Two passwords","Password + phone token","PIN + security question","Username + password"], answer:1, explanation:"MFA mixes factor types — 'know' (password) + 'have' (token)." },
      { id:"d4q3d", q:"Ticket-based single sign-on using a KDC describes:", options:["Kerberos","TACACS+","WEP","SNMP"], answer:0, explanation:"Kerberos issues tickets from a Key Distribution Center for SSO." },
      { id:"d4q3e", q:"Granting permissions based on a user's job function is:", options:["MAC","RBAC","DAC","ACL"], answer:1, explanation:"Role-Based Access Control assigns rights by role/job function." }
    ]},
    { id:"d4q4", title:"Quiz 4 · Wireless Security", questions:[
      { id:"d4q4a", q:"Which wireless security standard is current best practice?", options:["WEP","WPA","WPA2-TKIP","WPA3"], answer:3, explanation:"WPA3 (SAE/AES) is the strongest current option." },
      { id:"d4q4b", q:"Which encryption is considered broken and must never be used?", options:["WPA3","WPA2-AES","WEP","802.1X"], answer:2, explanation:"WEP's RC4 implementation is easily cracked and deprecated." },
      { id:"d4q4c", q:"WPA2-Enterprise authenticates users via:", options:["A shared PSK","802.1X/RADIUS","WPS PIN","MAC filtering"], answer:1, explanation:"Enterprise mode uses 802.1X with RADIUS for per-user credentials." },
      { id:"d4q4d", q:"Which feature should be disabled because its PIN is easily brute-forced?", options:["WPA3","WPS","SSID","DHCP"], answer:1, explanation:"WPS PIN is vulnerable to brute force; disable it." },
      { id:"d4q4e", q:"Isolating guests from the internal LAN is best done with a:", options:["Separate guest VLAN/network","Hidden SSID only","Longer password","Static IPs"], answer:0, explanation:"A separated guest VLAN/network prevents guest access to internal resources." }
    ]},
    { id:"d4q5", title:"Quiz 5 · Hardening", questions:[
      { id:"d4q5a", q:"Which feature prevents rogue DHCP servers on a switch?", options:["DHCP snooping","Port mirroring","STP","Jumbo frames"], answer:0, explanation:"DHCP snooping trusts only authorized ports for DHCP offers." },
      { id:"d4q5b", q:"Dynamic ARP Inspection mitigates:", options:["DNS poisoning","ARP spoofing/poisoning","DDoS","Phishing"], answer:1, explanation:"DAI validates ARP packets against DHCP snooping bindings to stop spoofing." },
      { id:"d4q5c", q:"A first, essential hardening step on any new device is to:", options:["Open all ports","Change default credentials","Disable logging","Enable Telnet"], answer:1, explanation:"Default credentials are a top attack vector — change them immediately." },
      { id:"d4q5d", q:"A screened subnet (DMZ) is used to:", options:["Speed up DNS","Host public-facing services isolated from the LAN","Replace VLANs","Assign IPs"], answer:1, explanation:"A DMZ isolates internet-facing services from the internal network." },
      { id:"d4q5e", q:"Which secure protocols should replace Telnet and HTTP for management?", options:["FTP and SMTP","SSH and HTTPS","TFTP and POP3","SNMPv1 and NTP"], answer:1, explanation:"Use SSH (22) and HTTPS (443) instead of insecure Telnet/HTTP." }
    ]}
  ],
  exam: { id:"d4exam", title:"Domain 4 Final Exam", questions:[
    { id:"d4e1", q:"A retailer must ensure card data can't be read if captured in transit. Which CIA goal and tool?", options:["Integrity / hashing","Availability / redundancy","Confidentiality / encryption","Non-repudiation / logging"], answer:2, hint:"The concern is secrecy of data while it moves — what scrambles it?", explanation:"Confidentiality via encryption protects data from being read in transit." },
    { id:"d4e2", q:"Employees connect to a Wi-Fi named like the corporate SSID and enter credentials that are stolen. What happened?", options:["MAC flooding","Evil twin","VLAN hopping","DNS tunneling"], answer:1, hint:"A look-alike access point is impersonating the real one.", explanation:"An evil twin AP mimics the SSID to capture user credentials." },
    { id:"d4e3", q:"You need per-user Wi-Fi authentication tied to Active Directory, not a shared password. Configure:", options:["WPA2-Personal (PSK)","WPA2/WPA3-Enterprise (802.1X)","WEP","Open + captive portal"], answer:1, hint:"Per-user means you need an authentication server behind the AP, not one shared key.", explanation:"Enterprise mode uses 802.1X/RADIUS for individual credentials." },
    { id:"d4e4", q:"Auditors want full-packet encryption and granular control over which commands admins can run on routers. Choose:", options:["RADIUS","TACACS+","Kerberos","LDAP"], answer:1, hint:"One AAA protocol is Cisco-favored, runs on TCP, and controls commands precisely.", explanation:"TACACS+ encrypts the whole payload and supports granular command authorization." },
    { id:"d4e5", q:"Clients on a LAN are being redirected because an attacker forged MAC-to-IP mappings. The mitigation is:", options:["DHCP snooping","Dynamic ARP Inspection","BPDU Guard","Port mirroring"], answer:1, hint:"The attack abuses the protocol that resolves IP to MAC — inspect those messages.", explanation:"Dynamic ARP Inspection validates ARP to stop spoofing/poisoning." },
    { id:"d4e6", q:"A switch suddenly floods all frames out every port, letting an attacker sniff traffic. The cause and fix?", options:["ARP spoofing / DAI","MAC flooding / port security","Rogue DHCP / snooping","Evil twin / WPA3"], answer:1, hint:"The switch's address table got overwhelmed — limit how many MACs a port accepts.", explanation:"MAC flooding overflows the CAM table; port security limits MACs per port." },
    { id:"d4e7", q:"Which authentication scenario is true MFA?", options:["Password then PIN","Fingerprint then password","Two security questions","Password twice"], answer:1, hint:"Real MFA crosses *categories* of factors, not two of the same kind.", explanation:"Fingerprint ('are') + password ('know') combines two different factor types." },
    { id:"d4e8", q:"A company exposes a public web server but must keep it isolated from internal systems. Place it in a:", options:["Native VLAN","Screened subnet (DMZ)","Loopback","Management VLAN"], answer:1, hint:"There's a dedicated zone for internet-facing services between outside and inside.", explanation:"A DMZ/screened subnet isolates public-facing hosts from the internal LAN." },
    { id:"d4e9", q:"Following Zero Trust, a user authenticated to one app requests another. The system should:", options:["Grant automatically (already trusted)","Re-verify and apply least privilege","Disable logging","Trust the subnet"], answer:1, hint:"The whole point of this model is that prior trust doesn't carry over.", explanation:"Zero Trust re-verifies every request and grants only least-privilege access." },
    { id:"d4e10", q:"Legacy WEP is in use. The single most important change is to:", options:["Hide the SSID","Enable MAC filtering","Upgrade to WPA3 (or WPA2-AES)","Lengthen the WEP key"], answer:2, hint:"The encryption itself is broken — tweaks around it won't help; replace the standard.", explanation:"WEP is fundamentally broken; migrating to WPA3/WPA2-AES is the real fix." }
  ]}
});
