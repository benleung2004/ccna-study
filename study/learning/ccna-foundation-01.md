# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## OLD-001
### OSI網路參考模型

階段 CCNA Foundation

#### 學習目標

按順序說出 OSI 七層，將常見故障指向有證據的層。

#### 入門說明

Application、Presentation、Session、Transport、Network、Data Link、Physical。觀察 HTTP、TCP、IP、Ethernet 各用甚麼標頭。TLS、API 等實作跨概念層時，判斷要說明觀察位置。

#### 技術為何存在

先由使用者看到的現象開始，把同一條通訊拆成應用內容、端對端傳輸、IP 路徑、逐跳鏈路。模型提供共同的詞彙，讓 DCO 明確交接在哪一步取得證據。

#### 運作原理

Application、Presentation、Session、Transport、Network、Data Link、Physical。觀察 HTTP、TCP、IP、Ethernet 各用甚麼標頭。TLS、API 等實作跨概念層時，判斷要說明觀察位置。

發送端逐層向下加入標頭。Routing hop 取下收到的 frame header，遞減 IP TTL，再用下一段傳輸所需的鏈路標頭封裝。接收端逐層解封裝。IP 來源、目的通常端到端保留，NAT、隧道等是另需識別的例外。

#### 重要概念

HTTP/TLS、TCP/UDP、IP/ICMP、Ethernet、物理線路。交換器可同時有 Layer 2 與 Layer 3 功能，判別要看正在做哪一項操作。

#### 實務案例

網站打不開時，先確認解析是否得到預期 IP，再測傳輸層及 TLS。ICMP 回覆只能佐證該段 IP 通訊。

#### Cisco CLI／對應操作

概念本身不用開啟。教學路由器用 interface GigabitEthernet0/0、ip address 192.0.2.1 255.255.255.0 和 no shutdown 建立測試介面。介面名先查看設備。

#### 驗證

show interfaces、show ip interface brief、show ip route；端點 ping、traceroute、DNS 和 TCP 測試各驗證不同層。

#### 故障排查

把故障界定到最後一個成功步驟。Link down 先查媒介。路徑正常但 TCP 失敗再比對兩端 TCP 狀態或封包記錄。

#### 常見錯誤

用「ping 正常」代替應用連通性。把 L2 MAC 與 L3 IP 的處理範圍混淆。

#### 實驗及文字推演

把網頁、TCP port、路由、MAC、光纖分別對應到可查的層。

LAB-FND-002；文字：畫出 192.0.2.10 經 R1 到 198.51.100.10 的兩段 frame，指出每跳重寫的欄位。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

Application、Presentation、Session、Transport、Network、Data Link、Physical。觀察 HTTP、TCP、IP、Ethernet 各用甚麼標頭。TLS、API 等實作跨概念層時，判斷要說明觀察位置。

#### 相關 Topic ID

先修 起點。前後相聯 OLD-002, OLD-004。

---

## OLD-002
### 網路參考模型的意義

階段 CCNA Foundation

#### 學習目標

用分層縮小故障範圍。

#### 入門說明

IP 可在銅線、光纖或無線上工作，因為對上一層提供共同的傳輸介面。分層可以分開測試，但一次成功的底層測試只為自己提供證據。

#### 技術為何存在

先由使用者看到的現象開始，把同一條通訊拆成應用內容、端對端傳輸、IP 路徑、逐跳鏈路。模型提供共同的詞彙，讓 DCO 明確交接在哪一步取得證據。

#### 運作原理

IP 可在銅線、光纖或無線上工作，因為對上一層提供共同的傳輸介面。分層可以分開測試，但一次成功的底層測試只為自己提供證據。

發送端逐層向下加入標頭。Routing hop 取下收到的 frame header，遞減 IP TTL，再用下一段傳輸所需的鏈路標頭封裝。接收端逐層解封裝。IP 來源、目的通常端到端保留，NAT、隧道等是另需識別的例外。

#### 重要概念

HTTP/TLS、TCP/UDP、IP/ICMP、Ethernet、物理線路。交換器可同時有 Layer 2 與 Layer 3 功能，判別要看正在做哪一項操作。

#### 實務案例

網站打不開時，先確認解析是否得到預期 IP，再測傳輸層及 TLS。ICMP 回覆只能佐證該段 IP 通訊。

#### Cisco CLI／對應操作

概念本身不用開啟。教學路由器用 interface GigabitEthernet0/0、ip address 192.0.2.1 255.255.255.0 和 no shutdown 建立測試介面。介面名先查看設備。

#### 驗證

show interfaces、show ip interface brief、show ip route；端點 ping、traceroute、DNS 和 TCP 測試各驗證不同層。

#### 故障排查

把故障界定到最後一個成功步驟。Link down 先查媒介。路徑正常但 TCP 失敗再比對兩端 TCP 狀態或封包記錄。

#### 常見錯誤

用「ping 正常」代替應用連通性。把 L2 MAC 與 L3 IP 的處理範圍混淆。

#### 實驗及文字推演

針對 ping 正常但 HTTPS 失敗，列下一個應測的服務及理由。

LAB-FND-002；文字：畫出 192.0.2.10 經 R1 到 198.51.100.10 的兩段 frame，指出每跳重寫的欄位。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

IP 可在銅線、光纖或無線上工作，因為對上一層提供共同的傳輸介面。分層可以分開測試，但一次成功的底層測試只為自己提供證據。

#### 相關 Topic ID

先修 OLD-001。前後相聯 OLD-001, OLD-003。

---

## OLD-003
### TCPIP模型簡介

階段 CCNA Foundation

#### 學習目標

將 TCP/IP 四層與封裝對應。

#### 入門說明

常用四層寫法是 Application、Transport、Internet、Network Access。OSI 上三層粗略歸 Application；L1/L2 常歸 Network Access。映射是教學模型，用於標明通訊責任。

#### 技術為何存在

先由使用者看到的現象開始，把同一條通訊拆成應用內容、端對端傳輸、IP 路徑、逐跳鏈路。模型提供共同的詞彙，讓 DCO 明確交接在哪一步取得證據。

#### 運作原理

常用四層寫法是 Application、Transport、Internet、Network Access。OSI 上三層粗略歸 Application；L1/L2 常歸 Network Access。映射是教學模型，用於標明通訊責任。

發送端逐層向下加入標頭。Routing hop 取下收到的 frame header，遞減 IP TTL，再用下一段傳輸所需的鏈路標頭封裝。接收端逐層解封裝。IP 來源、目的通常端到端保留，NAT、隧道等是另需識別的例外。

#### 重要概念

HTTP/TLS、TCP/UDP、IP/ICMP、Ethernet、物理線路。交換器可同時有 Layer 2 與 Layer 3 功能，判別要看正在做哪一項操作。

#### 實務案例

網站打不開時，先確認解析是否得到預期 IP，再測傳輸層及 TLS。ICMP 回覆只能佐證該段 IP 通訊。

#### Cisco CLI／對應操作

概念本身不用開啟。教學路由器用 interface GigabitEthernet0/0、ip address 192.0.2.1 255.255.255.0 和 no shutdown 建立測試介面。介面名先查看設備。

#### 驗證

show interfaces、show ip interface brief、show ip route；端點 ping、traceroute、DNS 和 TCP 測試各驗證不同層。

#### 故障排查

把故障界定到最後一個成功步驟。Link down 先查媒介。路徑正常但 TCP 失敗再比對兩端 TCP 狀態或封包記錄。

#### 常見錯誤

用「ping 正常」代替應用連通性。把 L2 MAC 與 L3 IP 的處理範圍混淆。

#### 實驗及文字推演

用 DNS 查詢和回覆畫出 Host 到 Resolver 的封裝。

LAB-FND-002；文字：畫出 192.0.2.10 經 R1 到 198.51.100.10 的兩段 frame，指出每跳重寫的欄位。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

常用四層寫法是 Application、Transport、Internet、Network Access。OSI 上三層粗略歸 Application；L1/L2 常歸 Network Access。映射是教學模型，用於標明通訊責任。

#### 相關 Topic ID

先修 OLD-002。前後相聯 OLD-002, OLD-007, OLD-053。

---

## OLD-004
### Cisco IOS的3種模式

階段 CCNA Foundation

#### 學習目標

由提示符判斷模式及可用操作。

#### 入門說明

三個主要工作層次是 User EXEC、Privileged EXEC、Configuration；配置再按 interface、router 等用途分子模式。disable 返回 User EXEC，end 返回 Privileged EXEC。

#### 技術為何存在

提示符顯示目前命令的權限及設定範圍。IOS 把查詢、變更設定和保存分開，避免在錯誤的環境無意改動裝置。

#### 運作原理

三個主要工作層次是 User EXEC、Privileged EXEC、Configuration；配置再按 interface、router 等用途分子模式。disable 返回 User EXEC，end 返回 Privileged EXEC。

User EXEC 的 > 可做基本觀察。Privileged EXEC 的 # 可讀更多狀態。configure terminal 進入 running configuration，interface 子模式只作用到該介面。保存到 startup configuration 才能跨重啟保留。

#### 重要概念

User EXEC、Privileged EXEC、Global Configuration、Interface Configuration、running-config、startup-config、context-sensitive help。

#### 實務案例

DCO 看見工單要求檢查 uplink，先確認 hostname 及介面，再用 EXEC 查狀態。Lab 才寫入練習配置。

#### Cisco CLI／對應操作

enable、configure terminal、hostname LAB-R1、interface GigabitEthernet0/0、description LAB-LINK、end。只在確認要持久保存時用 copy running-config startup-config。

#### 驗證

show running-config、show startup-config、show ip interface brief。以 ? 核對該平台目前模式支援的命令。

#### 故障排查

遇到 Invalid input 找 ^ 停在哪，查模式、縮排、介面及命令支援。保留原描述後再改，讀回證明正確介面被設定。

#### 常見錯誤

把 running-config 視為自動保存；誤在生產裝置輸入示例；把 hostname 相似的兩台設備混用。

#### 實驗及文字推演

說明從 SW> 走到 SW(config-if)# 再返回 SW# 的命令。

LAB-FND-001；文字：根據 R1>、R1#、R1(config-if)# 描述從目前狀態返回 EXEC 的方式。

[LAB-FND-001](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-001)

#### 複習摘要

三個主要工作層次是 User EXEC、Privileged EXEC、Configuration；配置再按 interface、router 等用途分子模式。disable 返回 User EXEC，end 返回 Privileged EXEC。

#### 相關 Topic ID

先修 OLD-001。前後相聯 OLD-001, OLD-005, NEW-075。

---

## OLD-005
### IOS基本操作

階段 CCNA Foundation

#### 學習目標

用 help、查詢、讀回及回復完成單一變更。

#### 入門說明

命令縮寫只有唯一匹配時才有效；? 顯示可能參數，Tab 嘗試補完。show running-config 可查正在用的設定。以原值和預期輸出規劃恢復。

#### 技術為何存在

提示符顯示目前命令的權限及設定範圍。IOS 把查詢、變更設定和保存分開，避免在錯誤的環境無意改動裝置。

#### 運作原理

命令縮寫只有唯一匹配時才有效；? 顯示可能參數，Tab 嘗試補完。show running-config 可查正在用的設定。以原值和預期輸出規劃恢復。

User EXEC 的 > 可做基本觀察。Privileged EXEC 的 # 可讀更多狀態。configure terminal 進入 running configuration，interface 子模式只作用到該介面。保存到 startup configuration 才能跨重啟保留。

#### 重要概念

User EXEC、Privileged EXEC、Global Configuration、Interface Configuration、running-config、startup-config、context-sensitive help。

#### 實務案例

DCO 看見工單要求檢查 uplink，先確認 hostname 及介面，再用 EXEC 查狀態。Lab 才寫入練習配置。

#### Cisco CLI／對應操作

enable、configure terminal、hostname LAB-R1、interface GigabitEthernet0/0、description LAB-LINK、end。只在確認要持久保存時用 copy running-config startup-config。

#### 驗證

show running-config、show startup-config、show ip interface brief。以 ? 核對該平台目前模式支援的命令。

#### 故障排查

遇到 Invalid input 找 ^ 停在哪，查模式、縮排、介面及命令支援。保留原描述後再改，讀回證明正確介面被設定。

#### 常見錯誤

把 running-config 視為自動保存；誤在生產裝置輸入示例；把 hostname 相似的兩台設備混用。

#### 實驗及文字推演

把一個實驗介面描述改為 LAB-PORT，讀回再復原。

LAB-FND-001；文字：根據 R1>、R1#、R1(config-if)# 描述從目前狀態返回 EXEC 的方式。

[LAB-FND-001](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-001)

#### 複習摘要

命令縮寫只有唯一匹配時才有效；? 顯示可能參數，Tab 嘗試補完。show running-config 可查正在用的設定。以原值和預期輸出規劃恢復。

#### 相關 Topic ID

先修 OLD-004。前後相聯 OLD-004, OLD-006, OLD-086。

---

## OLD-006
### 【做題】OSI/TCPIP模型對應題

階段 CCNA Foundation

#### 學習目標

用證據完成 OSI/TCP-IP 分層題。

#### 入門說明

若 DNS 正常、IP 路徑正常、TCP SYN 回 RST，故障首先表現在 Transport 的連線建立。原因仍可能是 server 服務或中間策略。

#### 技術為何存在

先由使用者看到的現象開始，把同一條通訊拆成應用內容、端對端傳輸、IP 路徑、逐跳鏈路。模型提供共同的詞彙，讓 DCO 明確交接在哪一步取得證據。

#### 運作原理

若 DNS 正常、IP 路徑正常、TCP SYN 回 RST，故障首先表現在 Transport 的連線建立。原因仍可能是 server 服務或中間策略。

發送端逐層向下加入標頭。Routing hop 取下收到的 frame header，遞減 IP TTL，再用下一段傳輸所需的鏈路標頭封裝。接收端逐層解封裝。IP 來源、目的通常端到端保留，NAT、隧道等是另需識別的例外。

#### 重要概念

HTTP/TLS、TCP/UDP、IP/ICMP、Ethernet、物理線路。交換器可同時有 Layer 2 與 Layer 3 功能，判別要看正在做哪一項操作。

#### 實務案例

網站打不開時，先確認解析是否得到預期 IP，再測傳輸層及 TLS。ICMP 回覆只能佐證該段 IP 通訊。

#### Cisco CLI／對應操作

概念本身不用開啟。教學路由器用 interface GigabitEthernet0/0、ip address 192.0.2.1 255.255.255.0 和 no shutdown 建立測試介面。介面名先查看設備。

#### 驗證

show interfaces、show ip interface brief、show ip route；端點 ping、traceroute、DNS 和 TCP 測試各驗證不同層。

#### 故障排查

把故障界定到最後一個成功步驟。Link down 先查媒介。路徑正常但 TCP 失敗再比對兩端 TCP 狀態或封包記錄。

#### 常見錯誤

用「ping 正常」代替應用連通性。把 L2 MAC 與 L3 IP 的處理範圍混淆。

#### 實驗及文字推演

寫出最有分辨力的下一個封包比對及排除條件。

LAB-FND-002；文字：畫出 192.0.2.10 經 R1 到 198.51.100.10 的兩段 frame，指出每跳重寫的欄位。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

若 DNS 正常、IP 路徑正常、TCP SYN 回 RST，故障首先表現在 Transport 的連線建立。原因仍可能是 server 服務或中間策略。

#### 相關 Topic ID

先修 OLD-005。前後相聯 OLD-005。

---

## OLD-007
### 數據鏈路層-以太網

階段 CCNA Foundation

#### 學習目標

辨認一段 Ethernet 傳輸的範圍。

#### 入門說明

Ethernet frame 透過來源與目的 MAC 定址。跨 IP Router 時每段 L2 frame 可能不同；Switch 在同 VLAN 內通常不重寫原端點 MAC。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

Ethernet frame 透過來源與目的 MAC 定址。跨 IP Router 時每段 L2 frame 可能不同；Switch 在同 VLAN 內通常不重寫原端點 MAC。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

用直連交換器與兩端點標記第一個真實出埠。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

Ethernet frame 透過來源與目的 MAC 定址。跨 IP Router 時每段 L2 frame 可能不同；Switch 在同 VLAN 內通常不重寫原端點 MAC。

#### 相關 Topic ID

先修 OLD-003。前後相聯 OLD-003, OLD-008。

---

## OLD-008
### MAC地址構成

階段 CCNA Foundation

#### 學習目標

讀取並拆解 EUI-48 MAC。

#### 入門說明

常見 48 位 MAC 六個 octet，每 octet 兩個十六進制。首 octet 的低位表示 individual/group，次低位表示 universal/local。OUI 辨識適用於相應地址分配，虛擬位址不一定對應硬件廠商。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

常見 48 位 MAC 六個 octet，每 octet 兩個十六進制。首 octet 的低位表示 individual/group，次低位表示 universal/local。OUI 辨識適用於相應地址分配，虛擬位址不一定對應硬件廠商。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

比較 02:00:00:00:00:02 與 01:00:5e:00:00:02 的最低兩位。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

常見 48 位 MAC 六個 octet，每 octet 兩個十六進制。首 octet 的低位表示 individual/group，次低位表示 universal/local。OUI 辨識適用於相應地址分配，虛擬位址不一定對應硬件廠商。

#### 相關 Topic ID

先修 OLD-007。前後相聯 OLD-007, OLD-009。

---

## OLD-009
### MAC地址分類

階段 CCNA Foundation

#### 學習目標

區分 MAC Unicast、Multicast 與 Broadcast。

#### 入門說明

個別地址首 octet 的 I/G bit 為 0，群組為 1；ff:ff:ff:ff:ff:ff 是 Ethernet 廣播。組播轉送也會受 snooping 與平台設定影響。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

個別地址首 octet 的 I/G bit 為 0，群組為 1；ff:ff:ff:ff:ff:ff 是 Ethernet 廣播。組播轉送也會受 snooping 與平台設定影響。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

分類 02:00:00:00:00:02、33:33:00:00:00:01、ff:ff:ff:ff:ff:ff。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

個別地址首 octet 的 I/G bit 為 0，群組為 1；ff:ff:ff:ff:ff:ff 是 Ethernet 廣播。組播轉送也會受 snooping 與平台設定影響。

#### 相關 Topic ID

先修 OLD-008。前後相聯 OLD-008, OLD-010。

---

## OLD-010
### IP與MAC的區別

階段 CCNA Foundation

#### 學習目標

推導每跳 IP 與 MAC。

#### 入門說明

IP 提供跨網段定址，MAC 為目前 L2 link 上的交付。Host 遇遠端目的，frame 目的 MAC 是 Gateway，不是遠端應用伺服器。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

IP 提供跨網段定址，MAC 為目前 L2 link 上的交付。Host 遇遠端目的，frame 目的 MAC 是 Gateway，不是遠端應用伺服器。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

為 Host 到遠端 Loopback 寫第一跳 src/dst IP 與 MAC 的角色。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

IP 提供跨網段定址，MAC 為目前 L2 link 上的交付。Host 遇遠端目的，frame 目的 MAC 是 Gateway，不是遠端應用伺服器。

#### 相關 Topic ID

先修 OLD-009。前後相聯 OLD-009, OLD-011, OLD-012。

---

## OLD-011
### 數據通信封裝4個關鍵元素

階段 CCNA Foundation

#### 學習目標

辨認四個來源／目的欄位何時改變。

#### 入門說明

IP src/dst 會隨 NAT 等設計改寫，但普通 route hop 保留它們。Router 刪收進 frame header，再用自己出口和下一跳 MAC 重建。TTL 會減少。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

IP src/dst 會隨 NAT 等設計改寫，但普通 route hop 保留它們。Router 刪收進 frame header，再用自己出口和下一跳 MAC 重建。TTL 會減少。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

給兩 Router，逐跳填 src/dst MAC 並圈出 TTL 改變位置。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

IP src/dst 會隨 NAT 等設計改寫，但普通 route hop 保留它們。Router 刪收進 frame header，再用自己出口和下一跳 MAC 重建。TTL 會減少。

#### 相關 Topic ID

先修 OLD-010。前後相聯 OLD-010。

---

## OLD-012
### ARP請求-廣播

階段 CCNA Foundation

#### 學習目標

判斷何時發 ARP Request。

#### 入門說明

IPv4 送往本地或 Gateway 且缺快取時，通常向同一 VLAN 發 L2 Broadcast，請知道目標協議地址的裝置回應。廣播不會被一般 L3 轉送跨 VLAN。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

IPv4 送往本地或 Gateway 且缺快取時，通常向同一 VLAN 發 L2 Broadcast，請知道目標協議地址的裝置回應。廣播不會被一般 L3 轉送跨 VLAN。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

端點清空動態 ARP 後 ping Gateway，預測 Ethernet 目的地址。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

IPv4 送往本地或 Gateway 且缺快取時，通常向同一 VLAN 發 L2 Broadcast，請知道目標協議地址的裝置回應。廣播不會被一般 L3 轉送跨 VLAN。

#### 相關 Topic ID

先修 OLD-010。前後相聯 OLD-010, OLD-013。

---

## OLD-013
### ARP回復-單播

階段 CCNA Foundation

#### 學習目標

追蹤 ARP Reply 的目的與表項。

#### 入門說明

普通 Reply 多單播回 Request 的發送者。Proxy ARP 等可能由代理者回應，因此不能僅依 IP 斷定回覆的實體裝置。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

普通 Reply 多單播回 Request 的發送者。Proxy ARP 等可能由代理者回應，因此不能僅依 IP 斷定回覆的實體裝置。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

比較 ARP Request／Reply 在交換器上的 Source MAC 和 Exit Port。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

普通 Reply 多單播回 Request 的發送者。Proxy ARP 等可能由代理者回應，因此不能僅依 IP 斷定回覆的實體裝置。

#### 相關 Topic ID

先修 OLD-012。前後相聯 OLD-012, OLD-014。

---

## OLD-014
### ARP表項的來源

階段 CCNA Foundation

#### 學習目標

區分動態和手動 ARP 表項。

#### 入門說明

動態 ARP 由交換學得，會重新驗證或老化。手動 ARP 受配置控制；設備更換時舊 mapping 會造成單點問題。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

動態 ARP 由交換學得，會重新驗證或老化。手動 ARP 受配置控制；設備更換時舊 mapping 會造成單點問題。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

同個 Gateway IP 對應兩個不同 MAC 時，先用兩端記錄核對而非直接改表。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

動態 ARP 由交換學得，會重新驗證或老化。手動 ARP 受配置控制；設備更換時舊 mapping 會造成單點問題。

#### 相關 Topic ID

先修 OLD-013。前後相聯 OLD-013, OLD-015。

---

## OLD-015
### ARP協議工作流程

階段 CCNA Foundation

#### 學習目標

從次序把 ARP 與 ICMP 證據串起來。

#### 入門說明

Host 判斷下一跳、查快取，缺項才送 Request。取得 Reply 後才可送單播資料 frame。首次 Echo 等待解析可能逾時。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

Host 判斷下一跳、查快取，缺項才送 Request。取得 Reply 後才可送單播資料 frame。首次 Echo 等待解析可能逾時。

Host 先用 Prefix 判斷目標是否本地。它為本地目的或 Gateway 的 IP 發出 ARP Request，未解析時通常廣播。收到 Reply 後快取，資料 frame 可單播。交換器獨立以來源 MAC 加 VLAN 學習入口埠。

#### 重要概念

Destination MAC、Source MAC、EtherType、FCS、broadcast domain、ARP cache、dynamic MAC table。ARP 對 IPv4 使用，IPv6 用 NDP。

#### 實務案例

搬遷伺服器後，一台機器仍用舊 MAC。分開查看主機 ARP cache 與交換器 MAC address table，可辨別哪份表指向舊對象。

#### Cisco CLI／對應操作

在 Lab 設 access VLAN、設定端點 IP/PREFIX。用兩台同網段裝置互 ping 觸發 ARP；ARP 通常自動運作。

#### 驗證

show ip arp、show mac address-table dynamic、show interfaces counters errors。Packet Tracer Simulation 可看 Request/Reply。

#### 故障排查

先查 host 的 IP／mask；再查 ARP 是否取得正確 MAC；查交換器在正確 VLAN 學到 MAC；跨交換器時核對 Trunk 是否允許該 VLAN。

#### 常見錯誤

叫 ARP 尋找遠端網段伺服器的 MAC；認為 Switch 從目的 MAC 學習；將 MAC 老化與 ARP 老化當同一個計時器。

#### 實驗及文字推演

記錄 Packet Tracer Simulation 的 ARP 及 ICMP 行為。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

Host 判斷下一跳、查快取，缺項才送 Request。取得 Reply 後才可送單播資料 frame。首次 Echo 等待解析可能逾時。

#### 相關 Topic ID

先修 OLD-014。前後相聯 OLD-014, OLD-016, OLD-018。
