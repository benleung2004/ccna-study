# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## OLD-016
### 免費ARP報文的作用

階段 CCNA Foundation

#### 學習目標

解釋 Gratuitous ARP 的宣告與限制。

#### 入門說明

裝置可主動宣告自己的 IP/MAC，對切換虛擬或移動地址有用。接受更新、重複地址檢測和消息形式受 OS 行為影響。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

裝置可主動宣告自己的 IP/MAC，對切換虛擬或移動地址有用。接受更新、重複地址檢測和消息形式受 OS 行為影響。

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

模擬 Gateway 主備 MAC 的變動，說明誰需要重新學習。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

裝置可主動宣告自己的 IP/MAC，對切換虛擬或移動地址有用。接受更新、重複地址檢測和消息形式受 OS 行為影響。

#### 相關 Topic ID

先修 OLD-015。前後相聯 OLD-015, OLD-017。

---

## OLD-017
### 【做題】ARP流程+MAC地址判斷題

階段 CCNA Foundation

#### 學習目標

練習遠端 Ping 的 ARP 目標。

#### 入門說明

192.0.2.10/24 連 198.51.100.10 時，首段 ARP 應相對 Default Gateway，而 Ethernet 廣播只在來源 VLAN。

#### 技術為何存在

Ethernet 為同一鏈路上的 frame 提供定址與傳送。IPv4 用 ARP 將本地 next-hop IP 解析成 MAC，讓交換器可以轉送該 frame。

#### 運作原理

192.0.2.10/24 連 198.51.100.10 時，首段 ARP 應相對 Default Gateway，而 Ethernet 廣播只在來源 VLAN。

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

從空快取起畫 Request、Reply、ICMP，列每段證據。

LAB-FND-002；文字：第一次 PC-A ping PC-B 時，記錄 Request、Reply、ICMP 各自的 L2 目的。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

192.0.2.10/24 連 198.51.100.10 時，首段 ARP 應相對 Default Gateway，而 Ethernet 廣播只在來源 VLAN。

#### 相關 Topic ID

先修 OLD-016。前後相聯 OLD-016。

---

## OLD-018
### 以太網交換機簡介

階段 CCNA Foundation

#### 學習目標

讀出交換器如何依 VLAN 轉送。

#### 入門說明

L2 switch 每個 VLAN 有邏輯獨立的轉送對照。L3 switch 可由 SVI 等介面路由，使用不同的查表流程。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

L2 switch 每個 VLAN 有邏輯獨立的轉送對照。L3 switch 可由 SVI 等介面路由，使用不同的查表流程。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

比較 Host 上聯的 MAC 學習輸出與 SVI 的 IP 路由輸出。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

L2 switch 每個 VLAN 有邏輯獨立的轉送對照。L3 switch 可由 SVI 等介面路由，使用不同的查表流程。

#### 相關 Topic ID

先修 OLD-015。前後相聯 OLD-015, OLD-019, NEW-078。

---

## OLD-019
### 園網區三層組網架構

階段 CCNA Foundation

#### 學習目標

把 Campus 設計分為 Access、Distribution、Core。

#### 入門說明

Access 接端點，Distribution 聚合並常是政策邊界，Core 提供高速骨幹。兩層可合併部分功能。Spine-Leaf 多見於東西向資料中心流量。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

Access 接端點，Distribution 聚合並常是政策邊界，Core 提供高速骨幹。兩層可合併部分功能。Spine-Leaf 多見於東西向資料中心流量。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

為兩棟樓和一組伺服器畫出架構，標出兩種故障域。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

Access 接端點，Distribution 聚合並常是政策邊界，Core 提供高速骨幹。兩層可合併部分功能。Spine-Leaf 多見於東西向資料中心流量。

#### 相關 Topic ID

先修 OLD-018。前後相聯 OLD-018, OLD-020, NEW-079。

考綱對照 CCNA v1.1 1.2, 1.2.a, 1.2.b, 1.2.c, 1.2.d, 1.2.e, 1.2.f。

---

## OLD-020
### 交換機MAC地址表生成

階段 CCNA Foundation

#### 學習目標

解釋動態 MAC 表怎樣由來源生成。

#### 入門說明

收到有正常來源的 frame，Switch 以 VLAN/來源 MAC 記下 ingress port。目的欄是轉送決策的輸入，並非學習來源。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

收到有正常來源的 frame，Switch 以 VLAN/來源 MAC 記下 ingress port。目的欄是轉送決策的輸入，並非學習來源。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

用兩個端點發不同方向流量，先預測再讀 show mac address-table。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

收到有正常來源的 frame，Switch 以 VLAN/來源 MAC 記下 ingress port。目的欄是轉送決策的輸入，並非學習來源。

#### 相關 Topic ID

先修 OLD-019。前後相聯 OLD-019, OLD-021, OLD-025。

考綱對照 CCNA v1.1 1.13, 1.13.a, 1.13.b, 1.13.c, 1.13.d。

---

## OLD-021
### 交換機轉發數據帧的3種行為

階段 CCNA Foundation

#### 學習目標

區分 Forward、Flood、Filter。

#### 入門說明

目的 MAC 已知且出口可轉送就定向 Forward；未知單播在 VLAN 內 flood；已知目的與入埠同埠則不送回。組播可能依管理資料限制。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

目的 MAC 已知且出口可轉送就定向 Forward；未知單播在 VLAN 內 flood；已知目的與入埠同埠則不送回。組播可能依管理資料限制。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

已知 A 在 F0/1，B 在 F0/2。列出 B→A、C 未知、F0/1→A 三例。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

目的 MAC 已知且出口可轉送就定向 Forward；未知單播在 VLAN 內 flood；已知目的與入埠同埠則不送回。組播可能依管理資料限制。

#### 相關 Topic ID

先修 OLD-020。前後相聯 OLD-020, OLD-022。

考綱對照 CCNA v1.1 1.13, 1.13.a, 1.13.b, 1.13.c, 1.13.d。

---

## OLD-022
### MAC地址表老化問題

階段 CCNA Foundation

#### 學習目標

推導 MAC 老化和移動後重新學習。

#### 入門說明

動態 MAC aging 取決於平台與配置。表項逾時，未知目的的首批 frame 可能 flood；搬遷時新的來源 frame 可更新學到的埠。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

動態 MAC aging 取決於平台與配置。表項逾時，未知目的的首批 frame 可能 flood；搬遷時新的來源 frame 可更新學到的埠。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

搬動 PC 連線，記錯誤最先出現在哪個 MAC/VLAN，再核對變更。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

動態 MAC aging 取決於平台與配置。表項逾時，未知目的的首批 frame 可能 flood；搬遷時新的來源 frame 可更新學到的埠。

#### 相關 Topic ID

先修 OLD-021。前後相聯 OLD-021, OLD-023。

考綱對照 CCNA v1.1 1.13, 1.13.a, 1.13.b, 1.13.c, 1.13.d。

---

## OLD-023
### 以太網帧頭字段

階段 CCNA Foundation

#### 學習目標

解讀 Ethernet II 標頭與 FCS。

#### 入門說明

Ethernet II 以目的、來源和 EtherType 識別端點與上層。802.1Q 增加 VLAN tag。Preamble/SFD 屬線上傳送前導，不計入 MAC frame 常用長度。部分抓包工具不保留 FCS。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

Ethernet II 以目的、來源和 EtherType 識別端點與上層。802.1Q 增加 VLAN tag。Preamble/SFD 屬線上傳送前導，不計入 MAC frame 常用長度。部分抓包工具不保留 FCS。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

指出抓包若只顯示目的、來源、EtherType，還要查哪裡判斷 CRC。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

Ethernet II 以目的、來源和 EtherType 識別端點與上層。802.1Q 增加 VLAN tag。Preamble/SFD 屬線上傳送前導，不計入 MAC frame 常用長度。部分抓包工具不保留 FCS。

#### 相關 Topic ID

先修 OLD-022。前後相聯 OLD-022, OLD-024。

---

## OLD-024
### 【做題】Switch轉發行為判斷題

階段 CCNA Foundation

#### 學習目標

按已知及未知地址的順序推理。

#### 入門說明

先用 Source MAC 更新 VLAN 中學習位置，再以 Destination MAC 查出口。先驗所在 VLAN、出口狀態，才能定性能否收到。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

先用 Source MAC 更新 VLAN 中學習位置，再以 Destination MAC 查出口。先驗所在 VLAN、出口狀態，才能定性能否收到。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

MAC table、VLAN、CAM、forward/filter/flood、Access/Distribution/Core、Spine/Leaf。FCS 錯誤及丟棄行為按平台與轉送模式確認。

#### 實務案例

同一 MAC 在兩個 uplink 反覆變動可能與迴圈、裝置移動或接線設計有關；用日誌和拓撲證據判斷。

#### Cisco CLI／對應操作

interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42。必要時先用 vlan 42 建立 VLAN。

#### 驗證

show mac address-table dynamic vlan 42、show vlan brief、show interfaces status、show spanning-tree vlan 42。

#### 故障排查

追蹤錯誤的 MAC 在哪個 VLAN 及入口學習。比對進出 frame、Trunk 清單和 STP 角色，再排除接線錯誤。

#### 常見錯誤

把未知單播當跨 VLAN 廣播；把 Distribution 當端點接入層的替代；只靠單一截圖判斷 MAC flapping。

#### 實驗及文字推演

空表收到 PC-A 對 PC-B 的 unicast，列兩端發送第一個 frame 後的出口。

LAB-FND-002；用兩個 access 埠與一個 uplink，寫出空表時第一個 frame 跟後續 frame 的出口。

[LAB-FND-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-002)

#### 複習摘要

先用 Source MAC 更新 VLAN 中學習位置，再以 Destination MAC 查出口。先驗所在 VLAN、出口狀態，才能定性能否收到。

#### 相關 Topic ID

先修 OLD-023。前後相聯 OLD-023。

---

## OLD-025
### VLAN簡介

階段 CCNA Foundation

#### 學習目標

解釋為何 VLAN 限制廣播範圍。

#### 入門說明

VLAN 划分 L2 domain。同一 VLAN 可跨 Switch，跨 VLAN 資料要由 L3 Gateway 管理。IP 子網與 VLAN 是不同層的結構，設計常是一對一。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

VLAN 划分 L2 domain。同一 VLAN 可跨 Switch，跨 VLAN 資料要由 L3 Gateway 管理。IP 子網與 VLAN 是不同層的結構，設計常是一對一。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

VLAN ID、SVI、Access/Data/Voice VLAN、802.1Q、Native VLAN、Allowed VLAN list、同網段 ARP。

#### 實務案例

訪客與管理流量共用 trunk。只允許必要 VLAN，避免錯誤延伸廣播域。兩端 native 不一致可能讓未標記流量被分類到不同 VLAN。

#### Cisco CLI／對應操作

vlan 42；interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42；在 uplink 設 switchport mode trunk、switchport trunk allowed vlan add 42。

#### 驗證

show vlan brief、show interfaces trunk、show interfaces switchport、show spanning-tree vlan 42。

#### 故障排查

先確認端點埠 VLAN 和上聯狀態，再查看兩側 allowed、active、forwarding 欄。若已通同 VLAN 而跨 VLAN 不通，轉查 Gateway/SVI/Routing。

#### 常見錯誤

直接指定 allowed vlan 42 取代舊清單；只改一側；認為 native VLAN 就是 allowed VLAN 全部。

#### 實驗及文字推演

分配用戶和 NMS 的兩個 VLAN，各畫廣播與路由界線。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

VLAN 划分 L2 domain。同一 VLAN 可跨 Switch，跨 VLAN 資料要由 L3 Gateway 管理。IP 子網與 VLAN 是不同層的結構，設計常是一對一。

#### 相關 Topic ID

先修 OLD-020。前後相聯 OLD-020, OLD-026, OLD-038。

考綱對照 CCNA v1.1 2.1, 2.1.a, 2.1.b, 2.1.c。

---

## OLD-026
### VLAN創建與刪除

階段 CCNA Foundation

#### 學習目標

建立 VLAN 前查範圍及依賴。

#### 入門說明

使用 vlan 42 建立 VLAN 與名稱。normal range 含保留項目，extended 的支援與 VTP/平台有關。移除 VLAN 前要查看 Access、Trunk、SVI 依賴。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

使用 vlan 42 建立 VLAN 與名稱。normal range 含保留項目，extended 的支援與 VTP/平台有關。移除 VLAN 前要查看 Access、Trunk、SVI 依賴。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

VLAN ID、SVI、Access/Data/Voice VLAN、802.1Q、Native VLAN、Allowed VLAN list、同網段 ARP。

#### 實務案例

訪客與管理流量共用 trunk。只允許必要 VLAN，避免錯誤延伸廣播域。兩端 native 不一致可能讓未標記流量被分類到不同 VLAN。

#### Cisco CLI／對應操作

vlan 42；interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42；在 uplink 設 switchport mode trunk、switchport trunk allowed vlan add 42。

#### 驗證

show vlan brief、show interfaces trunk、show interfaces switchport、show spanning-tree vlan 42。

#### 故障排查

先確認端點埠 VLAN 和上聯狀態，再查看兩側 allowed、active、forwarding 欄。若已通同 VLAN 而跨 VLAN 不通，轉查 Gateway/SVI/Routing。

#### 常見錯誤

直接指定 allowed vlan 42 取代舊清單；只改一側；認為 native VLAN 就是 allowed VLAN 全部。

#### 實驗及文字推演

建立練習 VLAN 42，讀 show vlan brief，再找附屬埠。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

使用 vlan 42 建立 VLAN 與名稱。normal range 含保留項目，extended 的支援與 VTP/平台有關。移除 VLAN 前要查看 Access、Trunk、SVI 依賴。

#### 相關 Topic ID

先修 OLD-025。前後相聯 OLD-025, OLD-027。

---

## OLD-027
### Access與Trunk實驗

階段 CCNA Foundation

#### 學習目標

對照 Access 與 Trunk 在兩段 frame 上的分類。

#### 入門說明

一般 Access port 有一個 data VLAN，語音例外可另設 voice VLAN。Trunk 承載多 VLAN，兩側模式與 Native policy 應吻合。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

一般 Access port 有一個 data VLAN，語音例外可另設 voice VLAN。Trunk 承載多 VLAN，兩側模式與 Native policy 應吻合。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

VLAN ID、SVI、Access/Data/Voice VLAN、802.1Q、Native VLAN、Allowed VLAN list、同網段 ARP。

#### 實務案例

訪客與管理流量共用 trunk。只允許必要 VLAN，避免錯誤延伸廣播域。兩端 native 不一致可能讓未標記流量被分類到不同 VLAN。

#### Cisco CLI／對應操作

vlan 42；interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42；在 uplink 設 switchport mode trunk、switchport trunk allowed vlan add 42。

#### 驗證

show vlan brief、show interfaces trunk、show interfaces switchport、show spanning-tree vlan 42。

#### 故障排查

先確認端點埠 VLAN 和上聯狀態，再查看兩側 allowed、active、forwarding 欄。若已通同 VLAN 而跨 VLAN 不通，轉查 Gateway/SVI/Routing。

#### 常見錯誤

直接指定 allowed vlan 42 取代舊清單；只改一側；認為 native VLAN 就是 allowed VLAN 全部。

#### 實驗及文字推演

把 A/B 配到同 VLAN，證明跨 Trunk 能互 ping。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

一般 Access port 有一個 data VLAN，語音例外可另設 voice VLAN。Trunk 承載多 VLAN，兩側模式與 Native policy 應吻合。

#### 相關 Topic ID

先修 OLD-026。前後相聯 OLD-026, OLD-028, OLD-032。

考綱對照 CCNA v1.1 2.1, 2.1.a, 2.1.b, 2.1.c, 2.2, 2.2.a, 2.2.b, 2.2.c / CCNA v2.0 2.1, 2.1.a, 2.1.b, 2.1.c, 2.1.d, 2.2, 2.2.a, 2.2.b, 2.2.c, 2.2.d, 2.2.e / ENCOR v1.2 3.1, 3.1.a。

---

## OLD-028
### Trunk上的VLAN列表

階段 CCNA Foundation

#### 學習目標

用 Allowed 清單定位 Link up 的故障。

#### 入門說明

Allowed 是管理配置，active 表示 VLAN 存在且活躍，forwarding 欄再受 STP 和平台條件影響。更新單一 VLAN 用 add 以保留既有配置。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

Allowed 是管理配置，active 表示 VLAN 存在且活躍，forwarding 欄再受 STP 和平台條件影響。更新單一 VLAN 用 add 以保留既有配置。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

VLAN ID、SVI、Access/Data/Voice VLAN、802.1Q、Native VLAN、Allowed VLAN list、同網段 ARP。

#### 實務案例

訪客與管理流量共用 trunk。只允許必要 VLAN，避免錯誤延伸廣播域。兩端 native 不一致可能讓未標記流量被分類到不同 VLAN。

#### Cisco CLI／對應操作

vlan 42；interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42；在 uplink 設 switchport mode trunk、switchport trunk allowed vlan add 42。

#### 驗證

show vlan brief、show interfaces trunk、show interfaces switchport、show spanning-tree vlan 42。

#### 故障排查

先確認端點埠 VLAN 和上聯狀態，再查看兩側 allowed、active、forwarding 欄。若已通同 VLAN 而跨 VLAN 不通，轉查 Gateway/SVI/Routing。

#### 常見錯誤

直接指定 allowed vlan 42 取代舊清單；只改一側；認為 native VLAN 就是 allowed VLAN 全部。

#### 實驗及文字推演

把實驗 Trunk 的 VLAN 42 remove／add，保存 show interfaces trunk 差異。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

Allowed 是管理配置，active 表示 VLAN 存在且活躍，forwarding 欄再受 STP 和平台條件影響。更新單一 VLAN 用 add 以保留既有配置。

#### 相關 Topic ID

先修 OLD-027。前後相聯 OLD-027, OLD-029。

考綱對照 CCNA v1.1 2.2, 2.2.a, 2.2.b, 2.2.c。

---

## OLD-029
### 本征VLAN原理

階段 CCNA Foundation

#### 學習目標

正確辨認 Native VLAN。

#### 入門說明

未標記資料在 Trunk ingress 依 Native VLAN 分類。IOS 預設情形下 Native 資料可不加標籤，平台亦可設定標記 Native。部署時兩側和政策應一致。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

未標記資料在 Trunk ingress 依 Native VLAN 分類。IOS 預設情形下 Native 資料可不加標籤，平台亦可設定標記 Native。部署時兩側和政策應一致。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

VLAN ID、SVI、Access/Data/Voice VLAN、802.1Q、Native VLAN、Allowed VLAN list、同網段 ARP。

#### 實務案例

訪客與管理流量共用 trunk。只允許必要 VLAN，避免錯誤延伸廣播域。兩端 native 不一致可能讓未標記流量被分類到不同 VLAN。

#### Cisco CLI／對應操作

vlan 42；interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42；在 uplink 設 switchport mode trunk、switchport trunk allowed vlan add 42。

#### 驗證

show vlan brief、show interfaces trunk、show interfaces switchport、show spanning-tree vlan 42。

#### 故障排查

先確認端點埠 VLAN 和上聯狀態，再查看兩側 allowed、active、forwarding 欄。若已通同 VLAN 而跨 VLAN 不通，轉查 Gateway/SVI/Routing。

#### 常見錯誤

直接指定 allowed vlan 42 取代舊清單；只改一側；認為 native VLAN 就是 allowed VLAN 全部。

#### 實驗及文字推演

比較 Native 99/99 與 99/1。寫出未標記 frame 在兩端的分類結果。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

未標記資料在 Trunk ingress 依 Native VLAN 分類。IOS 預設情形下 Native 資料可不加標籤，平台亦可設定標記 Native。部署時兩側和政策應一致。

#### 相關 Topic ID

先修 OLD-028。前後相聯 OLD-028, OLD-030。

考綱對照 CCNA v1.1 2.2, 2.2.a, 2.2.b, 2.2.c。

---

## OLD-030
### 【Lab】Packet Tracer實際做VLAN+Trunk配置

階段 CCNA Foundation

#### 學習目標

交付可重現的 VLAN/Trunk Lab 記錄。

#### 入門說明

驗收要見到兩台設備的 VLAN、Allowed 和 STP 狀態，加一次正常和一次故障對照。Link up 只證明媒介的一部分。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

驗收要見到兩台設備的 VLAN、Allowed 和 STP 狀態，加一次正常和一次故障對照。Link up 只證明媒介的一部分。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

VLAN ID、SVI、Access/Data/Voice VLAN、802.1Q、Native VLAN、Allowed VLAN list、同網段 ARP。

#### 實務案例

訪客與管理流量共用 trunk。只允許必要 VLAN，避免錯誤延伸廣播域。兩端 native 不一致可能讓未標記流量被分類到不同 VLAN。

#### Cisco CLI／對應操作

vlan 42；interface GigabitEthernet1/0/1、switchport mode access、switchport access vlan 42；在 uplink 設 switchport mode trunk、switchport trunk allowed vlan add 42。

#### 驗證

show vlan brief、show interfaces trunk、show interfaces switchport、show spanning-tree vlan 42。

#### 故障排查

先確認端點埠 VLAN 和上聯狀態，再查看兩側 allowed、active、forwarding 欄。若已通同 VLAN 而跨 VLAN 不通，轉查 Gateway/SVI/Routing。

#### 常見錯誤

直接指定 allowed vlan 42 取代舊清單；只改一側；認為 native VLAN 就是 allowed VLAN 全部。

#### 實驗及文字推演

完成 LAB-CCNA-001 或 LAB-FND-003，記 Allowed VLAN 和 ARP 差異。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

驗收要見到兩台設備的 VLAN、Allowed 和 STP 狀態，加一次正常和一次故障對照。Link up 只證明媒介的一部分。

#### 相關 Topic ID

先修 OLD-029。前後相聯 OLD-029, OLD-031。
