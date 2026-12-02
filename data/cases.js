// IDs are permanent because browser backups and spaced review use them.
(function () {
  const D = window.CCNA;
  function track(name) {
    D.modules.push({ name, ids: [], index: D.modules.length, cases: true });
  }
  function lesson(id, title, level, reference, video, conclusion, reasoning, exhibit, questions) {
    const module = D.modules.length - 1;
    D.modules[module].ids.push(id);
    D.topics.push({ id, module, title, level, reference, video, category: "案例研習", caseStudy: true,
      action: "重溫「" + video + "」影片", keywords: video, exhibit });
    C(id, [conclusion], [], [], questions);
    E(id, [["點樣判斷", reasoning], ["現場紀錄", exhibit, 1]]);
  }
  track("CCNA · 從封包到服務");
  lesson(100, "Ping 得通，點解網頁開唔到？", 4, 1, "OSI 網路參考模型與 TCP",
    "每個測試只證明一段流程成功。先找出最後一個成功步驟，再針對下一個失敗步驟收集證據。",
    "瀏覽器先將名稱解析成 IP，再連到目的 TCP port。一般 HTTPS over TCP 要完成三向交握，之後先有 TLS 同 HTTP。ICMP Echo 成功只表示當時兩端能交換 ICMP。收到 TCP RST 表示連線被明確拒絕，伺服器或中途設備都可能回覆。對照兩端封包可縮窄範圍。",
    "DNS  portal.example → 192.0.2.80（預期地址）\nICMP Echo reply ← 192.0.2.80\nClient → 192.0.2.80:443   SYN\nClient ← 192.0.2.80:443   RST, ACK",
    [
      ["同事建議先更改 DNS。根據紀錄，邊個失敗步驟最值得先查？", ["TCP 443 建立連線時被拒絕","DNS 未能解析名稱","TLS 驗證憑證時失敗","HTTP 伺服器回傳 403"], "名稱已解析到預期 IP。RST 在 TCP 交握期間出現，未有 TLS 或 HTTP 交換。"],
      ["你只見到用戶端紀錄。邊項驗證最能分辨服務未監聽，同防火牆代為拒絕？", ["比對伺服器端封包與 443 監聽狀態","增加 ping 次數","清除用戶端 DNS 快取","檢查 HTTP access log 有冇 403"], "若伺服器收到 SYN 並送出 RST，再查監聽程序。若伺服器收不到 SYN，用戶端卻收到 RST，就應沿途檢查政策設備。"],
      ["修正後見到 SYN、SYN/ACK、ACK，隨後瀏覽器提示憑證名稱不符。下一步應查咩？", ["比對網址主機名同憑證 SAN","重設交換機 VLAN","改用另一個預設閘道","重新開放 TCP 443"], "TCP 已建立，瀏覽器已收到憑證。SAN 要涵蓋用戶使用嘅名稱。"]
    ]);
  lesson(101, "同一 VLAN，跨樓層後失聯", 5, 28, "Trunk 上的 VLAN 列表",
    "Access port 決定終端所屬 VLAN，沿路每條 trunk 都要容許該 VLAN，而且該 VLAN 要處於轉發狀態。",
    "同子網目的地會直接做 ARP。若同層可通而跨層失敗，沿 trunk 查該 VLAN 有冇建立、獲准通過及被 STP 放行。修改前要保留其他正在使用的 VLAN。",
    "PC-A、PC-B：VLAN 30，同一 /24\nSW1 Gi1/0/48 ↔ SW2 Gi1/0/48：trunk\nSW1 allowed: 10,20     SW2 allowed: 10,20,30\n兩端 VLAN 30 均 active",
    [
      ["PC-A 清除 ARP 後連 PC-B，交換機最先要轉發邊種流量？",["VLAN 30 內的 ARP 廣播","送往預設閘道的單播","跨所有 VLAN 的 ARP","送往 DNS 的查詢"],"同子網直接解析目的 MAC，廣播只限該 VLAN。"],
      ["邊個 SW1 trunk 改動可恢復 VLAN 30 同時保留現有服務？",["switchport trunk allowed vlan add 30","switchport trunk allowed vlan 30","switchport access vlan 30","switchport trunk native vlan 30"],"add 會擴充列表。直接指定 30 會取代原有列表，影響 10、20。"],
      ["兩端 allowed 已一致，仍然唔通。下一項最有用證據係咩？",["兩端 VLAN 30 的 STP 轉發狀態與 MAC 學習位置","兩台交換機的 DNS domain","PC-A 的公網 NAT 地址","預設路由的 AD"],"allowed 只係其中一個條件。確認 VLAN 實際 forwarding，再追查來源 MAC 喺邊個接口學到。"]
    ]);
  lesson(102, "讀路由表揀下一跳", 6, 75, "最長匹配原則",
    "轉發封包先揀匹配目的 IP 的最長前綴。比較 AD 要睇相同前綴嘅候選路由。",
    "把目的地址逐項同已安裝前綴比較。/25 將最後一個 octet 分成 0–127 同 128–255。較短前綴可喺明細消失時提供後備，但下一跳仍要可用。",
    "S  0.0.0.0/0          via 192.0.2.1\nO  10.8.4.0/24        via 192.0.2.2\nS  10.8.4.128/25      via 192.0.2.3",
    [
      ["去 10.8.4.170，應該喺邊條鏈路擷取封包？",["往 192.0.2.3","往 192.0.2.2","往 192.0.2.1","三條鏈路平均分流"],"170 同時命中三條，/25 最具體。"],
      ["去 10.8.4.65 時，點解 default static 的較低 AD 冇令佢優先？",["已安裝的 /24 比 /0 更具體","OSPF 的 AD 必定低過 static","65 屬於 /25 的上半段","路由器先比較下一跳的數值"],"65 命中 /24 同 /0。轉發時比較前綴長度。"],
      ["只有 /25 被撤回，下一個去 .170 的封包會點走？",["改行 /24 經 192.0.2.2","立即改行 default","無條件丟棄","繼續使用已撤回的下一跳"],"剩餘匹配中 /24 最長。可用 show ip route 10.8.4.170 驗證。"]
    ]);
  lesson(103, "新 VLAN 攞唔到 DHCP 租約", 5, 78, "DHCP relay 與位址池",
    "DHCP client 起初用廣播。跨子網分配位址，要由用戶端閘道轉送請求，伺服器亦要有正確位址池同回程。",
    "relay 喺轉送請求時填入 giaddr，伺服器據此選擇位址池。逐段追 Discover、Offer、Request、ACK 可以分辨問題出在轉送、配置定回程。",
    "VLAN 40 SVI: 10.40.0.1/24，up/up\nServer: 10.1.1.20，位於另一子網\nVLAN 40 擷取：重複 DHCP Discover\nSVI 尚未設定 helper；靜態 IP 可連到 server",
    [
      ["第一個應改嘅位置係邊度？",["在 VLAN 40 SVI 指定 DHCP server 為 helper","在 server access port 開 trunk","在 client 加 default route 到 server","將所有用戶改為 server 所屬 VLAN"],"relay 應接收用戶 VLAN 的本地廣播，再單播轉送。"],
      ["server 收到 giaddr 10.40.0.1，應從邊個池分配？",["10.40.0.0/24 的可用位址","10.1.1.0/24","管理 VLAN 的任意位址","helper 的目的地址"],"giaddr 指示 client 所在鏈路。"],
      ["server 已送出 Offer，client 仍然只見 Discover。優先檢查咩？",["Offer 回到 relay 的路由，以及 relay 到 client 的轉送","再次改大位址池","替 client 更換 DNS suffix","改長租約期限"],"發出 Offer 已證明 server 收到請求並揀到地址。應沿回程找第一個缺失的封包。"]
    ]);
  track("CCNP Enterprise · ENCOR 案例");
  lesson(104, "OSPF 鄰居停喺 EXSTART", 8, 72, "OSPF 鄰接與 MTU",
    "OSPF 見到 Hello 唔代表資料庫已同步。鄰居狀態顯示故障發生喺建立鄰接的邊一階段。",
    "在 point-to-point 鏈路，雙方預期到 FULL。EXSTART / EXCHANGE 期間會協商主從及交換 DBD。比對雙端 IP MTU、router ID 同 DBD 紀錄，再決定改動。忽略 MTU 檢查亦唔會增加鏈路真正可載的封包大小。",
    "R1 ── point-to-point ── R2\nArea 0；Hello/Dead 10/40；Router ID 不同\nR1 IP MTU 1500，R2 IP MTU 1400\nR2 log: neighbor has larger interface MTU",
    [
      ["定時器一致而鄰居反覆進入 EXSTART。最直接證據指向邊個階段？",["DBD 交換時驗證介面 MTU","尚未收到任何 Hello","SPF 揀錯最低 cost","DR 等待 BDR 選舉"],"日誌直接指出鄰居宣告較大 MTU。point-to-point 不選 DR/BDR。"],
      ["要同時處理控制平面同資料平面，較合適做法係咩？",["確認鏈路可承載大小，協調雙端 IP MTU 一致","只提高 OSPF cost","只在較細 MTU 一端忽略檢查","將 dead timer 減半"],"統一到鏈路實際支援值，再測封包大小，避免只掩蓋資料平面限制。"],
      ["變更後邊組證據最完整？",["鄰居 FULL、預期前綴已安裝、指定大小 DF 封包可通","只見到 Hello","只見到 connected route","只見到介面 up/up"],"三項依次驗證鄰接、路由安裝及實際資料轉送。"]
    ]);
  lesson(105, "VRF 中有路由，監測卻逾時", 7, 67, "VRF 與路由表隔離",
    "VRF 有獨立的轉發上下文。同一個目的 IP，使用不同來源介面或 VRF 可以得到不同結果。",
    "先確定服務綁定的 VRF，再在相同路由表查目的地。回程亦要能返回測試所用來源 IP。若管理與生產網絡有隔離要求，監測應使用核准的管理上下文。",
    "Mgmt0  192.0.2.10/24  vrf MGMT\nMGMT:   198.51.100.0/24 via 192.0.2.1\nGlobal: 無 default，無 198.51.100.0/24\n目標：198.51.100.25",
    [
      ["一般 global ping 失敗，可推斷咩？",["global 表缺乏匹配，仍需驗證 MGMT 路徑","MGMT 表的路由已失效","遠端一定封鎖 ICMP","Mgmt0 線路中斷"],"測試上下文決定查哪一張表。"],
      ["要模擬管理來源，下一步點測？",["透過 MGMT VRF 以 192.0.2.10 作來源 ping 目的地","從 global 隨機選來源","先合併兩張路由表","移除管理介面的 VRF"],"固定 VRF 同來源，先可以重現服務實際使用嘅路徑。"],
      ["請求到達目標，回覆送往錯誤閘道。應查咩？",["遠端到 192.0.2.10 的回程路由","本端 global 的 OSPF cost","目標的 DNS 別名","本端 trunk 的 native VLAN"],"去程已由擷取確認。回覆目的地係測試來源，所以要查遠端回程。"]
    ]);
  lesson(106, "監測顯示斷線，服務仍然正常", 7, 96, "Syslog、SNMP 與網絡監測",
    "告警表示某個觀測條件成立。要分辨裝置失效、管理路徑失效同監測器失效，需用獨立來源核對時間線。",
    "主動輪詢依賴收集器同設備之間的連通。裝置本地 uptime、介面事件同另一觀測點可幫你區分流量中斷同遙測中斷。故障過後的成功測試只能描述當時狀態。",
    "09:10 Collector A 對 20 部裝置同時 timeout\n09:10–09:15 分店合成交易持續成功\n09:12 Collector B 成功輪詢相同裝置\n09:16 A 恢復；設備 uptime 均超過一星期",
    [
      ["邊個假設最符合現有證據？",["A 或 A 專用的管理路徑異常","20 部設備同時重啟","用戶 VLAN 全面中斷","B 同時失去連線"],"同時段獨立收集器有回應，業務亦成功，先查故障觀測點的共通依賴。"],
      ["要區分 A 程序停頓同回程封包遺失，邊項最有效？",["核對 A 的程序紀錄及同時段請求、回應擷取","事後只在 B ping 一次","將輪詢間隔改為一小時","立即清除所有設備計數器"],"請求有冇發出、回覆有冇到達可以定位收集器與網絡的分界。"],
      ["點設計告警能提升下次判斷質素？",["分開標示收集器健康、設備輪詢及端到端服務成功率","任何 timeout 一律列為業務中斷","只保留最新一筆結果","關閉 A 的所有告警"],"不同指標描述不同故障面，時間對齊後可交叉驗證。"]
    ]);
  track("CCNP Enterprise · ENARSI 案例");
  lesson(107, "重分佈回流令流量繞路", 9, 74, "雙點重分佈與 route tag",
    "雙邊界重分佈要記住路由來源。route tag 可將來源資訊帶到另一個協定，供另一邊界決定可否重新匯入。",
    "例子中 A 域原生路由匯入 B 時一律標記 110。兩個邊界都要喺 B→A 方向拒絕 tag 110，再按政策允許其他前綴。先確認協定會保留標記，並檢查已有 route-map 次序同隱含拒絕。",
    "A 域 ─ BR1 / BR2 ─ B 域\n10.20.0.0/16 原生於 A\nBR1 A→B：tag 110\nBR2 B→A：permit all，觀察到該前綴被匯回",
    [
      ["哪項證據最能證實回流？",["BR2 從 B 收到相同前綴帶 tag 110，再向 A 匯入","兩邊 hello timer 相同","BR1 與 BR2 有相同介面速率","兩邊都能 ping 閘道"],"前綴、來源標記同實際匯入方向共同證實路由繞返來源域。"],
      ["應該喺邊個位置落政策？",["兩台邊界在 B→A 匯入前拒絕 tag 110，再允許合資格路由","只在 A→B 移除 tag","在所有用戶介面封鎖該前綴資料流","將所有路由標記 110 並全部拒絕"],"喺回流方向比對來源，保留 B 域原生路由的匯入。"],
      ["推出政策後，點驗證冇誤擋正常路由？",["比對兩域原生測試前綴、來源與下一跳，逐一模擬單邊界失效","只確認 route-map 已存在","只 ping BR1 loopback","只比較路由表總數"],"總數相同也可能換了前綴。要同時驗證阻止回流、合法可達同故障切換。"]
    ]);
})();
