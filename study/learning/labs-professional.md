# ENCOR 與 ENARSI 實驗手冊

每個實驗使用 1–3 台試驗設備或合成文字輸出。Apple Silicon Mac 不可直接執行官方 x86_64 Cisco Modeling Labs VM。進階 Lab 選具備授權的 x86 測試主機、遠端設備或支援相應功能的 Cisco Sandbox。Packet Tracer 只模擬部分功能。先用 show version、show inventory 和命令 help 核對，避免正式配置、流量及秘密。下列是預期結果和文字練習，家中可先逐步預測、再上機對照。 [Cisco Modeling Labs 系統需求](https://developer.cisco.com/docs/modeling-labs/system-requirements/) · [Cisco CML 版本限制](https://developer.cisco.com/docs/modeling-labs/cml-release-notes/)

## LAB-ADV-001

### 多區 OSPF、NSSA 與鄰接排查
**目標與 Topic ID**　NEW-024、NEW-051、NEW-052。識別 ABR/ASBR、Type 7 及 Type 5。

**設備與拓撲**　三個支援 OSPFv2 NSSA 的 IOS XE Router。R1 .1/30 ↔ R2 .2/30，192.0.2.0/30，Area 0；R2 .5/30 ↔ R3 .6/30，192.0.2.4/30，Area 10。**初始配置**　按既有 LAB-ENCOR-001 建址與正常 Area，兩端驗 FULL 及 Ping。

**任務**　在 R2、R3 的 router ospf 10 同設 area 10 nssa。R3 新增 Loopback7 地址 203.0.113.33/32，避免該埠加入 OSPF。只重分佈該 Loopback。

    ip prefix-list LAB-EXT seq 10 permit 203.0.113.33/32
    route-map LAB-OSPF-EXT permit 10
     match ip address prefix-list LAB-EXT
    router ospf 10
     redistribute connected subnets route-map LAB-OSPF-EXT

**驗證及預期**　R3 show ip ospf database nssa-external 見 Type 7，R1 show ip ospf database external 查 Type 5，show ip route 203.0.113.33 比較路由類型。

**故障與常見錯誤**　只在 R3 撤掉 area 10 nssa，觀察鄰接重新建立失敗。比對兩側 show ip ospf、show ip ospf interface 的區域類型，避免一次改 MTU 和 Area。

**清理**　先移除重分佈、測試 Loopback 及本 Lab 政策，再將兩側 Area 10 恢復 Normal，確認原基線。

## LAB-ADV-002

### 雙 AS eBGP 與前綴政策
**目標與 Topic ID**　NEW-027、NEW-028、NEW-054。區分會話、BGP 路由及 RIB。

**設備與拓撲**　兩台 Router，A AS 65001、B AS 65002，鏈路 192.0.2.0/30，A .1、B .2。A Loopback 198.51.100.11/32，B Loopback 203.0.113.22/32。**初始配置**　設 IP、no shutdown 的實體接口，確認 exact /32 已在相應本機 RIB。

**配置任務**　A：

    router bgp 65001
     neighbor 192.0.2.2 remote-as 65002
     address-family ipv4 unicast
      neighbor 192.0.2.2 activate
      network 198.51.100.11 mask 255.255.255.255

B 用 AS65002、neighbor 指向 A、宣告本地 203.0.113.22/32。A 用 ip prefix-list LAB-IN permit 203.0.113.22/32 設白名單，AF 中套 neighbor 192.0.2.2 prefix-list LAB-IN in。改動後依版本使用 soft inbound route refresh。

**驗證及預期**　show bgp ipv4 unicast summary 看接收數量，show bgp ipv4 unicast 203.0.113.22 和 show ip route 203.0.113.22 證明 BGP 與 RIB。實驗端點做來源 Loopback ping 並驗回程。

**故障與常見錯誤**　A inbound list 改 Permit 不相關 Prefix，Session 應仍在但目標不進表。常見失誤是 network statement 未對應本機 RIB 的 exact Prefix。

**清理**　移除 AF inbound 策略，保留證據後撤 Lab BGP process、Loopback 與 Prefix-list。

## LAB-ADV-003

### 限制 Route Redistribution 的範圍
**目標與 Topic ID**　NEW-029、NEW-056、NEW-057。驗證批准前綴、Tag 和拒絕樣本。

**設備與拓撲**　三個 Router。R1 ↔ R2 在 192.0.2.0/30 執行 EIGRP AS100。R2 ↔ R3 在 192.0.2.4/30 執行 OSPF Area 0。R1 Loopback 198.51.100.11/32 與 .12/32。**初始配置**　R1 宣告兩個 Loopback，R2 確認兩條 D；R3 OSPF FULL，尚未有這兩個 Prefix。

**配置任務**　R2：

    ip prefix-list LAB-NATIVE seq 10 permit 198.51.100.11/32
    route-map LAB-EIGRP-TO-OSPF permit 10
     match ip address prefix-list LAB-NATIVE
     set tag 101
    router ospf 10
     redistribute eigrp 100 subnets route-map LAB-EIGRP-TO-OSPF

保持單向。文字延伸畫出另一個邊界，設計反向策略時先拒絕 tag 101，再允許各自原生白名單。

**驗證及預期**　R2 查兩個 Prefix 都是 D。R3 show ip ospf database external 和 show ip route 得 .11，且帶 tag 101，.12 缺席。

**故障與常見錯誤**　白名單誤設 /24 exact，不會匹配 /32。R3 失去 .11，應比對 prefix-list 長度，而非加廣泛 Permit。

**清理**　先移除 redistribute，撤自建 route-map、prefix-list，確認 OSPF 鄰接仍 Full。

## LAB-ADV-004

### VRF-Lite 重疊地址
**目標與 Topic ID**　NEW-018、NEW-060。以相同網段證明查表隔離。

**設備與拓撲**　一 Router 與兩台互不相連端點。RED/BLUE 各用 192.0.2.0/24；Router 各 VRF .1，端點各 .10。**初始配置**　兩 Router 埠空白，與各自端點連通。

**配置任務**

    vrf definition RED
     address-family ipv4
     exit-address-family
    vrf definition BLUE
     address-family ipv4
     exit-address-family
    interface GigabitEthernet0/0
     vrf forwarding RED
     ip address 192.0.2.1 255.255.255.0
     no shutdown
    interface GigabitEthernet0/1
     vrf forwarding BLUE
     ip address 192.0.2.1 255.255.255.0
     no shutdown

**驗證及預期**　show vrf、show ip route vrf RED、show ip route vrf BLUE。兩個 VRF 各有 192.0.2.0/24 connected；ping vrf RED 192.0.2.10 與 BLUE 各走自己接口，Global table 無此實驗路由。

**故障及常見錯誤**　套 vrf forwarding 可能移除介面 IP；重新配置並讀取。不要用 global ping 判斷 VRF 服務。

**清理**　先拆 Lab IP/VRF 綁定，再在無依賴時移除 RED/BLUE，保留現有 VRF。

## LAB-ADV-005

### IKEv2／IPsec 靜態 VTI
**目標與 Topic ID**　NEW-019、NEW-082、NEW-063。分開驗證 Underlay、IKE、ESP、VTI、回程。

**設備與拓撲**　兩部支援 IKEv2 sVTI 的 IOS XE Router。外層 R1 192.0.2.1/30、R2 .2；Tunnel R1 198.51.100.1/30、R2 .2；Loopback 為 203.0.113.11/32 與 .22/32。**初始配置**　建外層 link 和 Loopback，驗兩端 Underlay Address 可達。沒有相容硬件時用下方文字輸出推理。

**配置任務**　參照 [Cisco IKEv2 sVTI 範例](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-apx-ikev2-legacy.html)，兩端建立相容 Proposal／Policy、隔離 Lab 專用 PSK keyring、匹配對端身份的 IKEv2 Profile 和 IPsec Transform/Profile。勿將 PSK 存入學習庫。R1 將已準備的 LAB-IPSEC 套入 VTI：

    interface Tunnel0
     ip address 198.51.100.1 255.255.255.252
     tunnel source GigabitEthernet0/0
     tunnel destination 192.0.2.2
     tunnel mode ipsec ipv4
     tunnel protection ipsec profile LAB-IPSEC
    ip route 203.0.113.22 255.255.255.255 198.51.100.2

R2 對調內外端點，將 203.0.113.11/32 指向 198.51.100.1。

**驗證及預期**　以 Loopback 來源測跨站點。show crypto ikev2 sa 證明會話，show crypto ipsec sa 證明封裝與解封裝增加，show ip route 及 show interfaces Tunnel0 證明轉送路徑。基線樣本：Underlay ping OK、IKE READY、Encaps 10 / Decaps 10。

**故障及常見錯誤**　若 IKE READY、Encaps 0，且缺遠端 Loopback 路由，先診斷必要路由。若 Encaps 增而對端 Decaps 無變化則查看封包抵達及 IPsec 條件。勿把 GRE 當加密。

**清理**　移除 Lab 靜態路由及 Tunnel，再移除自建 IPsec profile/transform、IKEv2 profile、keyring、proposal/policy。

## LAB-ADV-006

### Assurance、Syslog、Flow 與 IP SLA
**目標與 Topic ID**　NEW-033 至 NEW-038、NEW-068、NEW-069、NEW-096。用兩份以上證據重建故障。

**設備與拓撲**　兩部 IOS XE Router 以 192.0.2.0/30 互連，R1 .1、R2 .2。可選 Syslog Collector。FNF/SPAN 僅用支援功能的平台。**初始配置**　連線互 ping、兩端時間一致，記正常計數。

**配置任務**

    ip sla 10
     icmp-echo 192.0.2.2 source-interface GigabitEthernet0/0
     frequency 5
    ip sla schedule 10 life forever start-time now
    track 10 ip sla 10 reachability
    service timestamps log datetime msec

有私人 Collector 才配置 logging host 至相應地址。支援 FNF 時另依官方機型指南建 record/exporter/monitor，先只測一個 ingress。仿真請在圖上選二個測量點。

**驗證及預期**　show ip sla statistics、show track 10 預期 Up；show logging 與介面讀回以相同時窗比對。文字基線：Success 8、Track Up、CRC delta 0。

**故障及常見錯誤**　Lab 關閉 R2 接口，觀察 Probe timeout 和 Track Down；合成樣本 Link up、CRC delta +35、Timeout 3 可先調查鏈路錯誤。若只有 FNF 缺資料，查 cache、template、export counters、方向。累計數不可當速率。

**清理**　還原 R2，移除 Track、SLA、本次 collector 設定。時間戳若原已有配置，還原原值。

## LAB-ADV-007

### 管理通道與安全證據
**目標與 Topic ID**　NEW-039、NEW-040、NEW-041、NEW-043、NEW-064、NEW-065。分辨身份、授權、ACL 和控制面限速。

**設備與拓撲**　一台 IOS XE Router、一條可用 Console。管理端 192.0.2.10/24、未授權端 .20、Router .1。**初始配置**　已驗 Console，Router 支援 SSHv2。依平台先設 host key 與專用 Lab 管理帳號。

**配置任務**　先以雙端建立現況。設定標準 ACL，再套到該 Lab Router 所有 SSH 使用的 VTY 線（介面範圍按版本）：

    ip access-list standard LAB-MGMT
     permit host 192.0.2.10
    line vty 0 4
     login local
     transport input ssh
     access-class LAB-MGMT in

AAA 和 CoPP 用三個文字輸出：RADIUS reject、RADIUS timeout、control-plane SSH class drops。為每個列出最有區分度的證據和命令。

**驗證及預期**　管理站可登入 SSH，未授權來源不可，原 Console 仍可用。核對 show ip ssh、show users、show ip access-lists、show logging。CoPP 僅用預期／模擬 counters 練習。

**故障及常見錯誤**　漏允許管理地址會命中 implicit deny，應從 Console 核對。辨認 timeout、reject 和授權失敗。先預備恢復，勿直接更改正式 VTY。

**清理**　從 Console 還原 line 中的 access-class 及 login 設定，然後刪本 Lab ACL 和測試帳號。

## LAB-ADV-008

### 離線 Automation 與 EEM 驗證
**目標與 Topic ID**　NEW-044、NEW-045、NEW-046、NEW-049、NEW-090、NEW-091、NEW-100。核對 parser、schema、每台回傳及事件觸發。

**設備與拓撲**　Mac 本機文字編輯器和 Python3，可選一台支援 EEM 的 IOS XE Router。**初始配置**　只使用合成資料，無外部網絡或 API Token 需求。

**配置任務**　建立 inventory.json：

    {"interfaces":[
      {"name":"Gi0/1","admin":"up","oper":"up"},
      {"name":"Gi0/2","admin":"up","oper":"down"}
    ]}

用 python3 -m json.tool inventory.json 驗語法，再讀資料：

    import json
    with open("inventory.json", encoding="utf-8") as handle:
        inventory = json.load(handle)
    for interface in inventory["interfaces"]:
        if interface["admin"] == "up" and interface["oper"] == "down":
            print(interface["name"])

文字版 Ansible 練習寫 Inventory group、cisco.ios.ios_command 只讀 task、預期 per-host stdout。可選在 Lab 裝置加入 event manager applet LAB-LINK、event syslog pattern "LINEPROTO.*down"、action 1.0 syslog msg "LAB link event"，在專用實驗埠觸發一次。

**驗證及預期**　Python 只列 Gi0/2。EEM 用 show event manager policy registered、show event manager history events、show logging 檢查。以「有 registered 沒有 history」的文字樣本寫需要核對的原本事件。

**故障及常見錯誤**　加尾逗號應報語法錯；缺 oper 是結構資料錯。EEM action 不應重現事件比對字串，避免再次觸發。

**清理**　測試檔可保留供離線複習。IOS XE 移除 no event manager applet LAB-LINK，還原測試埠。
