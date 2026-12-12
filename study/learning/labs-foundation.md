# CCNA Foundation 實驗手冊

用 Cisco Packet Tracer 的 Mac 版本或兩三部有權使用的實驗設備。Packet Tracer 模擬一部分 IOS 功能，選相符設備後用介面名和問號查看可用語法。進階功能可改用手冊內的文字情境。每個 Lab 另存一份拓撲副本，修改前截取基線，清理時按原值復原。以下皆為預期結果。CLI 提示符和介面名稱依機型調整，避免使用生產設備。

[官方 Packet Tracer 安裝說明](https://www.netacad.com/skillsforall/files/Cisco_Packet_Tracer_Download_and_Installation_Instructions.pdf)

## LAB-FND-001

### IOS CLI、運行設定與保存
**目標與 Topic ID**　OLD-004、OLD-005、NEW-010。會辨認提示符與變更持久性。

**拓撲及設備**　單部 IOS Router，PC 可經 Console。**初始設定**　使用空白實驗設備，記原 hostname 和介面標籤。先以原始快照留作清理。

**配置任務**

    enable
    show startup-config
    configure terminal
    hostname LAB-R1
    interface GigabitEthernet0/0
     description CANDIDATE-LAB
    end
    show running-config

比較後才執行 copy running-config startup-config。

**驗證及預期**　提示符由 > 轉 #，然後是 (config)# 和 (config-if)#。第一次只更改 running，保存後 startup 也有新 hostname。未連接線材的埠即使啟用仍可 Down。

**故障及常見錯誤**　在 global config 查 show ip interface brief 時，依平台用 do show 或 end 後再讀。Invalid input 先看錯誤指示及模式。避免對錯機、誤把 description 當埠已啟用。

**清理**　還原原 hostname 及 description。用原快照確認 startup 也復原。

## LAB-FND-002

### Ethernet、MAC table 與 ARP
**目標與 Topic ID**　OLD-007、OLD-012、OLD-015、OLD-020、OLD-021。從空表追蹤一次 frame。

**拓撲及設備**　一部 L2 Switch，PC-A/B/C 各接一埠。**初始設定**　同一 VLAN 42，A 192.0.2.11/24、B .12/24、C .13/24，無 Gateway 也可做同網段測試。

**配置任務**　在 Switch 建 vlan 42；在三個接入埠設 switchport mode access、switchport access vlan 42。開 Simulation 過濾 ARP 和 ICMP，從 A ping B。再做第二次。

**驗證及預期**　show mac address-table dynamic vlan 42，先學 A 來源，再學 B。第一次 ARP Request 往同 VLAN 的其他埠，Reply 多為單播。Ping frame 在 MAC table 已知時只往 B 方向。

**故障及常見錯誤**　把 B 移到 VLAN 43，確認 A 的請求抵達 C，並比對 B 的埠 VLAN。不要把學到 MAC 視為 IP 正常。

**清理**　把 B 還原 VLAN 42，驗證通信，再恢復端點和埠的原配置或丟棄 Lab 副本。

## LAB-FND-003

### VLAN、Trunk 與 Native VLAN
**目標與 Topic ID**　OLD-025、OLD-027、OLD-028、OLD-029。分辨 VLAN 存在、allowed 和 forwarding。

**拓撲及設備**　兩部 Switch，每台一部 PC。SW1/SW2 的 G0/1 相連。**初始設定**　PC-A/B 分別 192.0.2.11／.12，遮罩 /24，接入埠 F0/1，兩端都建立 VLAN 42 和實驗 Native VLAN 99。

**配置任務**

    interface FastEthernet0/1
     switchport mode access
     switchport access vlan 42
    interface GigabitEthernet0/1
     switchport mode trunk
     switchport trunk native vlan 99
     switchport trunk allowed vlan 42,99

此範例完整指定清單，只用於新建 Lab uplink。既有鏈路加 VLAN 用 allowed vlan add。

**驗證及預期**　show vlan brief、show interfaces trunk、show spanning-tree vlan 42。兩端 Native 99，VLAN 42 須在 allowed 及 forwarding。A、B 互 ping 成功。

**故障及常見錯誤**　在 SW1 trunk 設 switchport trunk allowed vlan remove 42。Link 仍 up，A/B 失聯。在同個埠 add 42 復原。Native 不配對時先比對兩端讀回，勿直接更改單邊生產設定。

**清理**　復原測試埠的 Native、Allowed 和 Access 設定。刪除自建 VLAN 前確認無其他依賴。

## LAB-FND-004

### Router-on-a-stick 跨 VLAN 路由
**目標與 Topic ID**　NEW-005、NEW-102。以不同 Gateway 使兩個 VLAN 通訊。

**拓撲及設備**　一部 Router、一部 L2 Switch、兩部 PC。Router G0/0 到 SW G0/1。**初始設定**　A VLAN 42，192.0.2.10/27，Gateway .1。B VLAN 43，192.0.2.42/27，Gateway .33。Switch 各接入埠屬相應 VLAN。

**配置任務**　SW G0/1 設 trunk，允許 42、43。Router 物理 G0/0 啟用、不配置本實驗的 IP。然後配置：

    interface GigabitEthernet0/0.42
     encapsulation dot1q 42
     ip address 192.0.2.1 255.255.255.224
    interface GigabitEthernet0/0.43
     encapsulation dot1q 43
     ip address 192.0.2.33 255.255.255.224

**驗證及預期**　show ip interface brief、show interfaces trunk、show ip route connected。A/B 先各自可 ping Gateway，隨後可互 ping。

**故障及常見錯誤**　在 Switch 只移除 Allowed VLAN 43。A 的 Gateway 正常，B 的 ARP 無回覆。按對應 VLAN 追查，避免誤加 Static Route。

**清理**　在隔離 Lab 用 no interface 刪除自建子介面，恢復 Switch 埠及 PC 的初始狀態。

## LAB-FND-005

### Rapid PVST+ 與冗餘
**目標與 Topic ID**　OLD-040、OLD-045、OLD-047、OLD-048、OLD-051。辨認 Root、Root Port、Alternate，驗證備援。

**拓撲及設備**　三部支援 Rapid PVST+ 的 L2 Switch，三角互接，兩部 PC 位於不同 Switch。**初始設定**　每條 trunk 允許 VLAN 42，PC 設同一子網。先等拓撲穩定。

**配置任務**　各台執行 spanning-tree mode rapid-pvst。S1 設 spanning-tree vlan 42 priority 24576，S2 設 priority 28672，S3 保持預設。只在接 PC 的端口測 PortFast 與 BPDU Guard。

**驗證及預期**　show spanning-tree vlan 42。S1 為 Root，各非 Root 有一個 Root Port；冗餘 segment 一側處於 Alternate/Discarding。連續 ping 觀察轉送。

**故障及常見錯誤**　拔掉 S3 的 Root Port 相連線，重新讀兩個端口的角色和前後時間，確認替代路徑接手。勿在三角鏈路關閉 STP，勿把 Root Port 選成同一台機的最低端口編號而忽略 Cost/Tie-break。

**清理**　接回鏈路、驗證原角色。復原 VLAN 的自訂 priority 及 PortFast/BPDU Guard。

## LAB-FND-006

### LACP EtherChannel
**目標與 Topic ID**　OLD-032、OLD-035、NEW-022。用兩條鏈路聚合並追蹤成員掉線。

**拓撲及設備**　兩部支援 LACP 的 Switch，兩條相同速率鏈路 G0/1、G0/2。一部 PC 在每端 VLAN 42。**初始設定**　兩端 Access 及 VLAN 42 已建。先停用兩條待聚合鏈路。

**配置任務**　兩側配置成員為相容的 L2 trunk 並加入 channel-group 1 mode active。由 interface Port-channel1 配同一 Trunk/Allowed 內容後開啟實體成員。不同機型的 channel-group 和 interface range 支援以平台規定為準。

**驗證及預期**　show etherchannel summary、show lacp neighbor、show interfaces trunk。預期 L2 Port-channel in use、兩個成員 bundled，單線中斷仍能 ping。

**故障及常見錯誤**　在 Lab 讓兩端為 passive 後重新建立，記錄未聚合情況。至少一側使用 active。若已有鄰居但成員 suspended，先比對模式、Allowed 和速率。

**清理**　關閉測試成員後去除 channel-group 及本 Lab 的 Port-channel，再恢復原項目。

## LAB-FND-007

### IPv4 靜態、預設與回程路由
**目標與 Topic ID**　OLD-055、OLD-067、OLD-069、OLD-075。平行驗證本地、轉送與回程。

**拓撲及設備**　兩部 Router 以 192.0.2.0/30 互連，R1 .1，R2 .2。R1 Loopback0 198.51.100.11/32，R2 Loopback0 203.0.113.22/32。**初始設定**　設 IP 和 no shutdown，確認互連可 ping。

**配置任務**　R1 執行 ip route 203.0.113.22 255.255.255.255 192.0.2.2。R2 執行 ip route 198.51.100.11 255.255.255.255 192.0.2.1。比較 Network、Host 與 Default Route 的差異。

**驗證及預期**　show ip route static，預期兩側都有對端 Loopback 的 S。以來源 Loopback ping 對端 Loopback，應雙向成功。

**故障及常見錯誤**　移除 R2 回程；R1 普通 ping 可能仍因來源用直連口而成功，以指定來源證明缺回程。確認 next hop 可遞迴解析。

**清理**　刪除本 Lab 的 ip route 和 Loopback，或復原設備快照。

## LAB-FND-008

### 單區 OSPFv2 鄰接與路由來源
**目標與 Topic ID**　OLD-071 至 OLD-077、NEW-101。先會 OSPFv2 的基本驗證，再過渡 OSPFv3。

**拓撲及設備**　使用 LAB-FND-007 的兩個 Router 和 Loopback。**初始設定**　先移除對端 Loopback 的靜態路由，保留兩端已互通的 /30。

**配置任務**　兩端 router ospf 10，設定獨立 router-id 1.1.1.1／2.2.2.2。兩端 network 192.0.2.0 0.0.0.3 area 0，R1 另宣告 198.51.100.11 0.0.0.0 area 0，R2 宣告 203.0.113.22 0.0.0.0 area 0。Loopback 可設 passive-interface Loopback0。

**驗證及預期**　show ip ospf neighbor、show ip ospf interface、show ip route ospf。只有兩台 Router 時期待鄰接達 FULL，對端 Loopback 顯示 O，指定 Loopback 來源能 ping。

**故障及常見錯誤**　在 R2 把鏈路指向 Area 1。IP link ping 正常但鄰接中止。從 show ip ospf interface 比對 Area 後修正。兩端 Process ID 無須相同，Router ID 則須唯一。

**清理**　從 Lab 副本移除自建 OSPF process，復原 VLAN 和介面。

## LAB-FND-009

### Extended ACL 順序與方向
**目標與 Topic ID**　OLD-082、OLD-085、NEW-041。把流量意圖換成可查證規則。

**拓撲及設備**　一部 Router，中間連測試端點與服務器；服務器 IP 198.51.100.10，測試端點 192.0.2.10。**初始設定**　兩個 /24 已路由，伺服器的測試 HTTPS 功能須開啟。Packet Tracer 若無該服務，選 HTTP 且將測試規則埠改 80。

**配置任務**

    ip access-list extended LAB-WEB
     10 permit tcp host 192.0.2.10 host 198.51.100.10 eq 443
     20 deny ip any any
    interface GigabitEthernet0/0
     ip access-group LAB-WEB in

G0/0 為端點流量進入 Router 的那一面。

**驗證及預期**　show ip access-lists LAB-WEB、show ip interface GigabitEthernet0/0。HTTPS 命中 10，測試 ICMP 命中 20。先確定服務在無 ACL 基線時能回覆。

**故障及常見錯誤**　在無其他人在用的 Lab 把 deny 前移，預測 permit 被遮蔽並以 counters 證明。不要把兩個 host 參數互換。

**清理**　先從介面解除 ip access-group 再刪除 Lab ACL，確認基線兩種流量都恢復。

## LAB-FND-010

### PAT 與轉換表
**目標與 Topic ID**　OLD-079、OLD-081、NEW-032。讀出 inside local 和 inside global。

**拓撲及設備**　兩部 Router、兩部內網 PC。NAT Router 的 G0/0 192.0.2.1/24、G0/1 198.51.100.1/30；ISP Lab R2 198.51.100.2/30。**初始設定**　PC .10、.11 使用 .1 Gateway。ISP 在自身加 Loopback 203.0.113.9/32。NAT Router 加去 Loopback 的靜態路由。

**配置任務**　G0/0 設 ip nat inside，G0/1 設 ip nat outside。新增 access-list 1 permit 192.0.2.0 0.0.0.255 及 ip nat inside source list 1 interface GigabitEthernet0/1 overload。若 ACL 1 已被使用，另選空白的 ACL 編號。

**驗證及預期**　兩部 PC ping 203.0.113.9。show ip nat translations、show ip nat statistics；兩個 inside local 共用 198.51.100.1，ICMP 與 TCP 用不同的流量識別方式。

**故障及常見錯誤**　暫時撤銷 ip nat inside，觀察無新 mapping。復原再測。先讀 RIB 及 ACL 計數，避免誤以為 NAT 會自動提供外部路由。

**清理**　在隔離 Lab 停止流量，去除 overload、inside/outside 設定以及本 Lab ACL 和路由。要清除活躍轉換時只在實驗設備使用相應清除命令。

## LAB-FND-011

### DHCPv4 Pool 與 Relay
**目標與 Topic ID**　OLD-078、NEW-011、NEW-067。能循 Discover 到 ACK 查故障。

**拓撲及設備**　PC（DHCP）→ R1 LAN 192.0.2.1/24 → R2 DHCP server，互連為 198.51.100.0/30，R1 .1、R2 .2。**初始設定**　確認 R2 有 192.0.2.0/24 經 198.51.100.1 的回程路由。

**配置任務**　R2 以 ip dhcp excluded-address 192.0.2.1 192.0.2.20 排除保留 IP，在 ip dhcp pool LAB42 內設定 network 192.0.2.0 255.255.255.0、default-router 192.0.2.1。R1 LAN 介面設定 ip helper-address 198.51.100.2，PC 更新租約。

**驗證及預期**　show ip dhcp pool、show ip dhcp binding、show ip interface <LAN>。預期 PC 取到 .21 之後的可用地址和 .1 Gateway；端點或模擬模式確認 DHCP 往返。

**故障及常見錯誤**　在 LAN 移除 helper 再以另一 PC 或 Renew 測新租約。既有租約可能仍有效，需識別首次取得和續租。常見失誤是把 helper 放在 R1 WAN 或缺 server 回程。

**清理**　移除本 Lab helper、pool、excluded-address 及回程路由，恢復端點地址方式。
