# Cisco IOS XE 文字實驗與故障排查

練習輸出是教學示例。所有設定均在獨立練習環境操作。介面名稱依實驗設備調整。識別碼可記在學習紀錄的 Lab Result 或反思欄。

## LAB-CCNA-001 追蹤 VLAN 42 跨交換器轉送

對應主題 OLD-025、OLD-027、OLD-028、OLD-030。

**概念與用途**　VLAN 把 Layer 2 廣播分開。Access port 把端點的未標記 frame 歸入指定 VLAN。Trunk 為多個 VLAN 共用連線，802.1Q tag 讓接收端知道 frame 所屬 VLAN。若一條中繼鏈路沒有允許該 VLAN，即使兩部端點使用相同 IP 前綴，也無法跨交換器完成 ARP。

**拓撲**　PC-A 192.0.2.11/24 接 SW1 Gi1/0/1。PC-B 192.0.2.12/24 接 SW2 Gi1/0/1。兩部交換器經 Gi1/0/48 相連。同一子網的測試只需要主機位址和遮罩。

**兩台交換器的基線**

    configure terminal
    vlan 42
    interface GigabitEthernet1/0/1
     switchport mode access
     switchport access vlan 42
     no shutdown
    interface GigabitEthernet1/0/48
     switchport mode trunk
     switchport trunk allowed vlan add 42
     no shutdown
    end

**驗證**　檢查 show vlan brief、show interfaces trunk、show spanning-tree vlan 42 和 show mac address-table dynamic vlan 42。待 STP 進入 forwarding，從 PC-A ping PC-B。記下雙方 MAC 分別在哪個埠學到。第一次 ping 可能要等 ARP。

**單一故障與復原**　在 SW1 的 Trunk 埠執行 switchport trunk allowed vlan remove 42。實體 Link 應維持 up，Allowed 清單少 42，PC-A 的 ARP 廣播無法跨過 Trunk。用 add 42 復原，再讀一次 Allowed 清單。檢查指令有沒有誤用 switchport trunk allowed vlan 42，後者會取代原清單。

**文字練習**　若兩邊 access port 正確、Trunk up，但只有 SW2 允許 42，寫出故障所在及一項驗證欄位。考綱應用為 CCNA v1.1 2.1、2.2 與 v2.0 2.1、2.4。

## LAB-ENCOR-001 驗證多區域 OSPFv2

對應主題 OLD-076、NEW-024。先熟悉單區和 Routing Table。

**概念與用途**　OSPF Router 用 Hello 建立鄰居，再同步該 Area 的 Link-State 資料。Area 內從 LSDB 執行 SPF。ABR 位於兩個 Area 的邊界，通告跨 Area 可達的 Prefix。校園網絡可用 Area 劃分降低局部拓撲改動的影響範圍。

**拓撲**　R1 G0/0 192.0.2.1/30 連 R2 G0/0 192.0.2.2/30，Area 0。R2 G0/1 192.0.2.5/30 連 R3 G0/0 192.0.2.6/30，Area 10。R3 Loopback0 198.51.100.33/32，Area 10。先以各介面的 ip address、no shutdown 設好位址。

**R1**

    router ospf 10
     router-id 1.1.1.1
     network 192.0.2.0 0.0.0.3 area 0

**R2**

    router ospf 10
     router-id 2.2.2.2
     network 192.0.2.0 0.0.0.3 area 0
     network 192.0.2.4 0.0.0.3 area 10

**R3**

    router ospf 10
     router-id 3.3.3.3
     network 192.0.2.4 0.0.0.3 area 10
     network 198.51.100.33 0.0.0.0 area 10
     passive-interface Loopback0

**驗證**　R2 以 show ip ospf neighbor 證實兩側均到 FULL。R1 以 show ip route 198.51.100.33 查看 O IA 和 next hop 192.0.2.2，再 ping Loopback。以 show ip ospf database summary 觀察跨區域通告。

**故障排查**　在隔離 Lab，將 R3 的連線網段指到 Area 11。用 no network 192.0.2.4 0.0.0.3 area 10 移除原規則，再新增同網段的 area 11 規則。比較 IP 鄰接 link 的 ping 和 show ip ospf interface GigabitEthernet0/0 的 Area。查明後移除 Area 11 規則，恢復 Area 10。兩端 OSPF Process ID 可以不同，鄰接鏈路的 Area 則必須匹配。

**文字練習**　看到 G0/0 up/up 且同網段 ping 成功，但無 OSPF 鄰居。記下兩側 Area 及另外兩個可檢查欄位，例如 Hello/Dead timer 和 Network Type。對應 ENCOR v1.2 3.2.b。

## LAB-ENARSI-001 排查 AD 與 Prefix Length

對應主題 OLD-074、OLD-075、NEW-093。可延續上一個 Lab，或直接讀下面的模擬 Routing Table。

**概念與用途**　路由來源對同一 Prefix 競爭時，Cisco IOS XE 用 AD 選較可信來源。每個 Prefix 裝入 Routing Table 後，資料平面以 longest prefix match 為每個目的選最具體的路由。DCO 排障時若混淆兩步，常會以為降低備援路由 AD 可以覆蓋另一條更長的 Prefix。

**情境**　R1 從 OSPF 收到 198.51.100.0/24，此文字情境假設內部 OSPF 路由 AD 110。192.0.2.2 和 192.0.2.6 都是可達的教學 next hop。使用 IOS XE 練習拓撲時可將它們替換成真實的 Lab 鄰居。

    ip route 198.51.100.0 255.255.255.0 192.0.2.6 200
    ip route 198.51.100.64 255.255.255.192 192.0.2.6 220

**預期**　.50 命中 OSPF /24，該 /24 的浮動靜態路由只在 OSPF /24 消失且 next hop 可達時接手。.70 命中靜態 /26，因為 /26 較具體。即使 AD 220 大於 OSPF 的 110，兩條 Prefix 仍可同時安裝。

**證據與復原**　檢查 show ip route 198.51.100.50、show ip route 198.51.100.70、show ip route static。先確定兩個 next hop 可達，再在隔離 Lab 暫停 /24 廣告來源。記下 /24 換到 AD 200 的靜態路徑，.70 仍命中 /26。恢復廣告，確認路徑返回基線。

**考綱應用**　ENARSI v1.1 1.1。向自己解釋「哪兩條路由在競爭同一個 Prefix」，再回答「目的地址命中哪個 Prefix」。如果完全沒有路由，先查遞迴 next hop 的可達性與彙總範圍。
