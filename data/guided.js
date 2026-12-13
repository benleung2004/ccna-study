(function () {
  var firstLesson = {
    id: "OLD-001",
    title: "第一課 · OSI 與封包的第一跳",
    minutes: 30,
    goal: "用自己的話分清第一跳的目的 MAC 和封包的目的 IP。",
    next: "OLD-002、OLD-003 · 分層排障與 TCP/IP",
    steps: [
      {
        id: "read",
        title: "讀這三段（8 分鐘）",
        paragraphs: [
          "把一次通訊分成幾層來看。Ethernet Frame 像一段本地行程的送貨標籤，目的 MAC 指向這一跳的接收設備。IP 封包則帶着整段行程的目的 IP。",
          "主機用自己的 IP 和子網遮罩判斷目的地是否在同一網段。IPv4 的 Ethernet 網路上，目的地在本地時，可以用 ARP 查目的主機的 MAC。目的地在其他網段時，主機一般先用 ARP 查預設閘道的 MAC。",
          "TCP 或 UDP 的 Port 用來識別正在使用的服務或通訊端。例如 HTTPS 常見的目的 Port 是 443。排障時先問：本地鏈路通嗎？IP 能到嗎？服務連得到嗎？"
        ],
        links: [{ url: "https://github.com/benleung2004/ccna-study/blob/main/study/learning/ccna-foundation-01.md#old-001", label: "延伸閱讀 · OLD-001 完整筆記" }]
      },
      {
        id: "trace",
        title: "跟着例子走一次（7 分鐘）",
        paragraphs: [
          "電腦 A 是 192.0.2.20/24，電腦 B 是 192.0.2.30/24，兩台接同一個交換器。A 傳送資料給 B，先判斷 .30 屬於同一網段，再查 B 的 MAC。資料 Frame 的目的 MAC 是 B，裡面封包的目的 IP 是 192.0.2.30。",
          "現在在紙上畫「A → 交換器 → B」。在箭頭旁寫下兩行：Frame 送給哪個 MAC？封包送給哪個 IP？完成後勾選。"
        ]
      },
      {
        id: "practice",
        title: "做兩道短答（10 分鐘）",
        paragraphs: ["先用上面兩個問題走一遍，再把推理寫進下方「我的答案」。今課用文字推演，直接用手機就能完成。"]
      },
      {
        id: "report",
        title: "檢查並儲存作答（5 分鐘）",
        paragraphs: ["確認第 1 題寫了目的 MAC 所屬的設備、目的 IP 和理由，第 2 題寫了 ARP 查誰。勾選後按「儲存本次作答」。準備好一起批改時，到「查看全部作答」複製。"]
      }
    ],
    exercises: [
      "你的電腦是 192.168.1.10/24，預設閘道是 192.168.1.1，遠端伺服器是 203.0.113.20。假設網路路由正常，第一個承載這個 IP 封包的 Ethernet Frame，目的 MAC 屬於哪部設備？裡面的目的 IP 是甚麼？請寫一句理由。",
      "如果目的地換成同一網段的 192.168.1.25，ARP 快取沒有資料，電腦會查誰的 MAC？"
    ]
  };

  window.CCNA.guided = {
    current: {
      id: "OLD-002",
      title: "第二課 · 用 TCP/IP 分層找故障",
      minutes: 30,
      goal: "先重做第一跳，再用 IP、TCP 和 DNS 的證據判斷下一步。",
      next: "OLD-004、OLD-005 · Cisco IOS 模式與基本操作",
      steps: [
        {
          id: "refresh",
          title: "重做第一跳（5 分鐘）",
          paragraphs: [
            "先記住兩個問題。目的 IP 問「最後要到誰？」。目的 MAC 問「這一跳交給誰？」。同一網段就交給目的主機，跨網段通常先交給預設閘道。",
            "用手指跟着這兩條路徑走。你的電腦是 192.0.2.10/24，閘道是 192.0.2.1。送往 192.0.2.25 時，ARP 查 .25 的 MAC。送往 198.51.100.40 時，ARP 查 192.0.2.1 的 MAC，封包目的 IP 仍是 198.51.100.40。"
          ]
        },
        {
          id: "read",
          title: "讀四層，再跟一次排障（8 分鐘）",
          paragraphs: [
            "TCP/IP 可分成四層。Link 負責本地一跳，例如 Ethernet。Internet 負責 IP 定址與路由。Transport 包括 TCP 和 UDP，使用 Port。Application 包括 DNS 和 HTTPS 等應用協定。",
            "假設能 ping 到伺服器 IP，代表這次 ICMP 測試成功；瀏覽網站仍要用名稱解析、TCP、TLS 和 HTTP 等步驟。若名稱查得到 IP，TCP 443 卻連不上，下一步可查該 Port 的服務和沿途允許流量的政策。"
          ],
          links: [
            { url: "https://github.com/benleung2004/ccna-study/blob/main/study/learning/ccna-foundation-01.md#old-002", label: "延伸閱讀 · OLD-002 分層模型的用途" },
            { url: "https://github.com/benleung2004/ccna-study/blob/main/study/learning/ccna-foundation-01.md#old-003", label: "延伸閱讀 · OLD-003 TCP/IP 模型" }
          ]
        },
        {
          id: "practice",
          title: "做三道短答（12 分鐘）",
          paragraphs: ["先在第 1 題寫下兩個 IP，再判斷第一跳。第 2、3 題各寫一句理由。直接填進下方「我的答案」。"]
        },
        {
          id: "report",
          title: "核對作答格式並儲存（5 分鐘）",
          paragraphs: ["第 1 題要寫目的 MAC 所屬設備和目的 IP，第 2 題要寫 ARP 查誰，第 3 題要寫你會查甚麼和原因。按「儲存本次作答」。想一起批改時，到「查看全部作答」複製。"]
        }
      ],
      exercises: [
        "電腦是 10.10.4.8/24，閘道是 10.10.4.1，伺服器是 198.51.100.25。第一個資料 Frame 的目的 MAC 屬於哪部設備？裡面的目的 IP 是甚麼？",
        "同一台電腦改連 10.10.4.44，ARP 快取沒有資料。它會用 ARP 查哪個 IP 的 MAC？為甚麼？",
        "能 ping 到網站的 IP，DNS 也查到預期 IP，但 TCP 443 一直連不上。你會先查哪一類問題？為甚麼 ping 成功只提供部分證據？"
      ]
    },
    reviewed: [firstLesson]
  };
})();
