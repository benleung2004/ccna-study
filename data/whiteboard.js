window.CCNA.whiteboard = {
  order: ["Network Fundamentals", "Network Access", "IP Connectivity", "IP Services", "Security", "Automation"],
  lessons: [{
    id: "OLD-001",
    title: "OSI 同 TCP/IP Model",
    domain: "Network Fundamentals",
    goals: [
      "跟住一個 HTTPS 封包，分清每一跳嘅 MAC 同端到端嘅 IP。",
      "用 OSI 同 TCP/IP 嘅層級，解讀 Port、IP 同 Ethernet Frame。"
    ],
    nodes: [
      { name: "PC-A", icon: "pc", details: ["192.0.2.10/24"] },
      { name: "SW1", icon: "switch", details: ["Layer 2"] },
      { name: "R1", icon: "router", details: ["LAN 192.0.2.1", "Gi0/1 198.51.100.1"] },
      { name: "Server", icon: "server", details: ["198.51.100.20/24"] }
    ],
    branch: { from: 1, name: "PC-B", icon: "pc", details: ["192.0.2.25/24"] },
    networks: ["LAN A · 192.0.2.0/24", "LAN B · 198.51.100.0/24"],
    boundary: 2,
    addresses: [
      ["PC-A", "192.0.2.10", "02:00:00:00:00:10"],
      ["PC-B", "192.0.2.25", "02:00:00:00:00:25"],
      ["R1 入口", "192.0.2.1", "02:00:00:00:00:01"],
      ["R1 出口", "198.51.100.1", "02:00:00:00:00:02"],
      ["Server", "198.51.100.20", "02:00:00:00:00:20"]
    ],
    concepts: {
      layers: "OSI 同 TCP/IP 分層",
      nextHop: "同網段、跨網段同 ARP 查詢目標",
      rewrite: "Router 逐跳重封裝同 IP／MAC 分工",
      verify: "用 IOS 查路由、ARP 同 MAC Table"
    },
    frames: [
      {
        id: "encapsulate", title: "PC-A 準備封包", move: [0, 0], label: "封裝",
        headers: ["HTTPS 資料", "TCP · Port 443", "IPv4 · 目的 IP", "Ethernet · 目的 MAC 待查"],
        text: "先拆開一個經 TCP 傳送嘅 HTTPS 封包，睇吓需要加邊啲標頭。送出 Ethernet Frame 之前，PC-A 要知道下一跳嘅 MAC。",
        layers: [
          ["Application", "OSI L5–L7", "HTTPS 資料"],
          ["Transport", "OSI L4", "TCP · 目的 Port 443"],
          ["Internet", "OSI L3", "目標 198.51.100.20"],
          ["Link", "OSI L1–L2", "準備 Ethernet Frame"]
        ],
        concept: "layers",
        prompt: "TCP 目的 Port 443 屬於邊一層？",
        options: ["Application", "Transport", "Internet"],
        correct: 1,
        feedback: "Port 喺 TCP／UDP 標頭，屬於 Transport（OSI L4）。HTTPS 就係使用 TCP 嘅應用協定。"
      },
      {
        id: "arp", title: "PC-A 查第一跳", move: [0, 2], label: "ARP", branch: true, reply: [2, 0],
        text: "回到 PC-A 第一次準備發送嘅時候。目的 IP 喺另一個網段，而 ARP Cache 係空。PC-A 發 ARP Request，SW1 複製廣播去 R1 嘅 LAN 介面同 PC-B。廣播停留喺 LAN A。",
        concept: "nextHop",
        prompt: "呢個 ARP Request 想查邊個 IP 嘅 MAC？",
        options: ["192.0.2.10（PC-A）", "198.51.100.20（Server）", "192.0.2.1（R1 嘅 LAN 介面）"],
        correct: 2,
        feedback: "第一跳交俾 Default Gateway。ARP 問 192.0.2.1 嘅 MAC，R1 再單播回覆 PC-A。HTTPS 封包嘅目的 IP 保持 198.51.100.20。撳重播可以再睇 ARP Reply 點返去 PC-A。"
      },
      {
        id: "route", title: "R1 換新 Frame", arrival: [1, 2], move: [2, 3], label: "轉送",
        text: "R1 收到 Frame，按目的 IP 查路由。假設 R1 已知 Server 嘅 MAC，而路徑冇 NAT。先估一估轉送後嘅欄位會點。",
        comparison: [
          ["來源 MAC", "02:00:00:00:00:10", "02:00:00:00:00:02", "PC-A", "R1 出口"],
          ["目的 MAC", "02:00:00:00:00:01", "02:00:00:00:00:20", "R1 入口", "Server"],
          ["來源 IP", "192.0.2.10", "192.0.2.10"],
          ["目的 IP", "198.51.100.20", "198.51.100.20"],
          ["IPv4 TTL", "64", "63"]
        ],
        concept: "rewrite",
        prompt: "R1 轉送後，以下邊一項講得啱？",
        options: ["換新 Ethernet 標頭，封包仍然去 198.51.100.20", "Ethernet 標頭一直相同", "目的 IP 改成 198.51.100.1"],
        correct: 0,
        feedback: "逐跳換嘅係 Ethernet 標頭。冇 NAT 呢個前提下，IP 地址仍指向原本兩個端點。IPv4 TTL 會減 1。"
      },
      {
        id: "ios", title: "Cisco IOS 指令示範", move: [2, 2], label: "查表",
        text: "用下面嘅示意輸出核對 R1 嘅判斷。呢度只演示查詢，指令輸出會隨 IOS 版本同介面名而異。",
        cli: [
          "R1# show ip route 198.51.100.20\nRouting entry for 198.51.100.0/24\n  Known via \"connected\"\n  * directly connected, via GigabitEthernet0/1",
          "R1# show ip arp 198.51.100.20\nProtocol  Address        Age (min)  Hardware Addr   Type  Interface\nInternet  198.51.100.20          0  0200.0000.0020  ARPA  Gi0/1"
        ],
        concept: "verify",
        prompt: "要核對 R1 已經學到 Server IP 對應嘅 MAC，應睇邊個輸出？",
        options: ["show ip route", "show ip arp", "show version"],
        correct: 1,
        feedback: "ARP Table 提供 IP → MAC。Routing Table 用目的 IP 查路徑，Switch MAC Table 就用 MAC 查出埠。"
      },
      {
        id: "trap", title: "常見考試陷阱", move: [0, 2], label: "ARP", branch: true,
        text: "今次只改目的地。PC-B（192.0.2.25/24）同 PC-A 喺同一個 VLAN。廣播仍會經 SW1 去同一個 VLAN 嘅其他埠。",
        concept: "nextHop",
        prompt: "如果 PC-A 改為連 PC-B，ARP Cache 又係空，會查邊個地址？",
        options: ["192.0.2.1", "198.51.100.20", "192.0.2.25"],
        correct: 2,
        feedback: "目的地同網段，ARP 查目的主機。做題先比對目的 IP 同本地子網，再揀下一跳。"
      }
    ],
    practice: [
      { id: "q1", concept: "layers", prompt: "喺 TCP/IP 模型，IPv4 同路由屬於邊一層？", options: ["Internet", "Link", "Transport"], correct: 0, feedback: "Internet（約對應 OSI L3）處理 IP 定址同路由。" },
      { id: "q2", concept: "nextHop", prompt: "PC 係 10.20.30.40/24，Gateway 係 10.20.30.1。PC 要連 203.0.113.8。本地資料 Frame 嘅目的 MAC 屬於邊個？", options: ["10.20.30.40", "10.20.30.1", "203.0.113.8"], correct: 1, feedback: "203.0.113.8 喺另一個網段，本地資料 Frame 先交俾 Gateway。" },
      { id: "q3", concept: "rewrite", prompt: "一個 IPv4 封包經 Router 轉送，途中冇 NAT。目的 IP 會點？", options: ["換成 Router 出口 IP", "每跳清空一次", "保持原來目的 IP"], correct: 2, feedback: "目的 IP 仍指向原本目的主機。Router 會減 TTL 同換 Ethernet 封裝。" },
      { id: "q4", concept: "verify", prompt: "想知道 SW1 學到某個 MAC 喺邊個實體埠，應執行乜嘢？", options: ["show mac address-table dynamic", "show ip route", "show ip arp"], correct: 0, feedback: "Switch MAC Table 提供 MAC → 出埠。ARP Table 提供 IP → MAC。" },
      { id: "q5", concept: "layers", prompt: "一段資料用 TCP 送出，再由 IP 同 Ethernet 封裝。由內到外嘅標頭次序係？", options: ["IP → Ethernet → TCP", "TCP → IP → Ethernet", "Ethernet → IP → TCP"], correct: 1, feedback: "TCP Segment 放入 IP Packet，IP Packet 再放入 Ethernet Frame。" }
    ],
    recall: [
      { id: "r1", concept: "layers", prompt: "OSI 第 2 層睇 Ethernet Frame。喺 TCP/IP 模型約對應邊一層？", options: ["Transport", "Link", "Internet"], correct: 1, feedback: "TCP/IP Link 涵蓋 OSI Data Link 同 Physical 嘅工作。" },
      { id: "r2", concept: "nextHop", prompt: "10.10.8.9/24 要連 10.10.8.55，Gateway 係 10.10.8.1。ARP Cache 係空，會查邊個？", options: ["10.10.8.55", "10.10.8.1", "10.10.8.9"], correct: 0, feedback: "同一網段直接交俾 10.10.8.55，所以查呢部主機嘅 MAC。" },
      { id: "r3", concept: "rewrite", prompt: "Router 將封包轉發去下一個 Router。新 Frame 嘅目的 MAC 係邊個？", options: ["原 PC", "最終 Server", "下一個 Router 嘅接收介面"], correct: 2, feedback: "新 Frame 交俾下一跳嘅 Ethernet 介面。" },
      { id: "r4", concept: "verify", prompt: "想知道 R1 會從邊個介面將封包送去某個 IP，先查邊個表？", options: ["ARP Table", "IP Routing Table", "Switch MAC Table"], correct: 1, feedback: "路由表用目的 IP 選路。要搵該鏈路上嘅 MAC 時再查 ARP。" }
    ]
  }]
};
