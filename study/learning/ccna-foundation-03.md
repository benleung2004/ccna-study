# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## OLD-031
### 【做題】VLAN/Trunk配置題

階段 CCNA Foundation

#### 學習目標

完成一題針對 VLAN SVI 的排查。

#### 入門說明

題示 Trunk up、允許 VLAN 42，但第二台未建立 VLAN 42。故障安裝點在第二台的 VLAN active 狀態；先核實再建立受授權的 VLAN。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

題示 Trunk up、允許 VLAN 42，但第二台未建立 VLAN 42。故障安裝點在第二台的 VLAN active 狀態；先核實再建立受授權的 VLAN。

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

寫出兩條驗證命令與預期正常欄位。

LAB-CCNA-001 及 LAB-FND-003；分別觀察 Trunk Link up 但 VLAN 42 不允許與 VLAN 42 forwarding 的差異。

[LAB-CCNA-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md) / [LAB-FND-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-003)

#### 複習摘要

題示 Trunk up、允許 VLAN 42，但第二台未建立 VLAN 42。故障安裝點在第二台的 VLAN active 狀態；先核實再建立受授權的 VLAN。

#### 相關 Topic ID

先修 OLD-030。前後相聯 OLD-030。

---

## OLD-032
### 以太通道背景

階段 CCNA Foundation

#### 學習目標

解釋為何將多條 Link 變成 Port-channel。

#### 入門說明

獨立平行 Link 在 STP 可能有備用不轉送。EtherChannel 把同組實體口當一條邏輯鏈路交給 STP，可增加多 flow 的聚合容量。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

獨立平行 Link 在 STP 可能有備用不轉送。EtherChannel 把同組實體口當一條邏輯鏈路交給 STP，可增加多 flow 的聚合容量。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

LACP、PAgP、靜態 on、Port-channel、partner、hash、TLV、CDP/LLDP。L2/L3 模式、Trunk 及成員屬性要一致。

#### 實務案例

兩條機櫃上聯其中一條故障時，先確認 Port-channel 是否保持可用，再量測剩餘容量。以鄰居資訊核對線路標籤。

#### Cisco CLI／對應操作

在兩端選兩個一致的成員，interface range GigabitEthernet1/0/1 - 2，channel-group 1 mode active。由 interface Port-channel1 設共同 Trunk 屬性。只在需要的裝置啟用 lldp run。

#### 驗證

show etherchannel summary、show lacp neighbor、show interfaces port-channel 1、show lldp neighbors detail、show cdp neighbors。

#### 故障排查

先比對鏈路與成員的模式，再查 partner、bundled/suspended、VLAN 和 STP。獨立一條線失效後驗證其他成員仍轉送。

#### 常見錯誤

將 on 與 LACP active 混接；以 passive/passive 期待協商；把鄰居發現當連通性或拓撲永遠正確的證明。

#### 實驗及文字推演

分辨兩個客戶流與一個大型單 flow 如何靠 hash 使用鏈路。

LAB-FND-006；記錄 active/passive、passive/passive 及拔掉一條線時的摘要旗標。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

獨立平行 Link 在 STP 可能有備用不轉送。EtherChannel 把同組實體口當一條邏輯鏈路交給 STP，可增加多 flow 的聚合容量。

#### 相關 Topic ID

先修 OLD-027。前後相聯 OLD-027, OLD-033。

---

## OLD-033
### 靜態模式以太通道配置

階段 CCNA Foundation

#### 學習目標

辨認靜態 on 的限制。

#### 入門說明

on 無協商，兩側必須一致。單邊靜態聚合易造成錯誤轉送；優先在可協商的環境用 LACP。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

on 無協商，兩側必須一致。單邊靜態聚合易造成錯誤轉送；優先在可協商的環境用 LACP。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

LACP、PAgP、靜態 on、Port-channel、partner、hash、TLV、CDP/LLDP。L2/L3 模式、Trunk 及成員屬性要一致。

#### 實務案例

兩條機櫃上聯其中一條故障時，先確認 Port-channel 是否保持可用，再量測剩餘容量。以鄰居資訊核對線路標籤。

#### Cisco CLI／對應操作

在兩端選兩個一致的成員，interface range GigabitEthernet1/0/1 - 2，channel-group 1 mode active。由 interface Port-channel1 設共同 Trunk 屬性。只在需要的裝置啟用 lldp run。

#### 驗證

show etherchannel summary、show lacp neighbor、show interfaces port-channel 1、show lldp neighbors detail、show cdp neighbors。

#### 故障排查

先比對鏈路與成員的模式，再查 partner、bundled/suspended、VLAN 和 STP。獨立一條線失效後驗證其他成員仍轉送。

#### 常見錯誤

將 on 與 LACP active 混接；以 passive/passive 期待協商；把鄰居發現當連通性或拓撲永遠正確的證明。

#### 實驗及文字推演

在離線圖比較 on/on 與 on/active，寫出哪邊能看到 LACP Partner。

LAB-FND-006；記錄 active/passive、passive/passive 及拔掉一條線時的摘要旗標。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

on 無協商，兩側必須一致。單邊靜態聚合易造成錯誤轉送；優先在可協商的環境用 LACP。

#### 相關 Topic ID

先修 OLD-032。前後相聯 OLD-032, OLD-034。

考綱對照 ENCOR v1.2 3.1, 3.1.b。

---

## OLD-034
### 以太通道配置分類

階段 CCNA Foundation

#### 學習目標

按協商能力比較 on、LACP、PAgP。

#### 入門說明

PAgP 是 Cisco 協定常用 desirable/auto，LACP 是標準協定 active/passive。跨設備先核對共同支援模式。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

PAgP 是 Cisco 協定常用 desirable/auto，LACP 是標準協定 active/passive。跨設備先核對共同支援模式。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

LACP、PAgP、靜態 on、Port-channel、partner、hash、TLV、CDP/LLDP。L2/L3 模式、Trunk 及成員屬性要一致。

#### 實務案例

兩條機櫃上聯其中一條故障時，先確認 Port-channel 是否保持可用，再量測剩餘容量。以鄰居資訊核對線路標籤。

#### Cisco CLI／對應操作

在兩端選兩個一致的成員，interface range GigabitEthernet1/0/1 - 2，channel-group 1 mode active。由 interface Port-channel1 設共同 Trunk 屬性。只在需要的裝置啟用 lldp run。

#### 驗證

show etherchannel summary、show lacp neighbor、show interfaces port-channel 1、show lldp neighbors detail、show cdp neighbors。

#### 故障排查

先比對鏈路與成員的模式，再查 partner、bundled/suspended、VLAN 和 STP。獨立一條線失效後驗證其他成員仍轉送。

#### 常見錯誤

將 on 與 LACP active 混接；以 passive/passive 期待協商；把鄰居發現當連通性或拓撲永遠正確的證明。

#### 實驗及文字推演

為 Cisco 對第三方的上聯選相容模式及查證命令。

LAB-FND-006；記錄 active/passive、passive/passive 及拔掉一條線時的摘要旗標。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

PAgP 是 Cisco 協定常用 desirable/auto，LACP 是標準協定 active/passive。跨設備先核對共同支援模式。

#### 相關 Topic ID

先修 OLD-033。前後相聯 OLD-033, OLD-035。

---

## OLD-035
### 動態模式以太通道配置

階段 CCNA Foundation

#### 學習目標

用 LACP 主動／被動模式建立聚合。

#### 入門說明

只要至少一側 active，另一側 passive 可回應。兩端模式正確仍需符合 VLAN、速率與介面屬性。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

只要至少一側 active，另一側 passive 可回應。兩端模式正確仍需符合 VLAN、速率與介面屬性。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

LACP、PAgP、靜態 on、Port-channel、partner、hash、TLV、CDP/LLDP。L2/L3 模式、Trunk 及成員屬性要一致。

#### 實務案例

兩條機櫃上聯其中一條故障時，先確認 Port-channel 是否保持可用，再量測剩餘容量。以鄰居資訊核對線路標籤。

#### Cisco CLI／對應操作

在兩端選兩個一致的成員，interface range GigabitEthernet1/0/1 - 2，channel-group 1 mode active。由 interface Port-channel1 設共同 Trunk 屬性。只在需要的裝置啟用 lldp run。

#### 驗證

show etherchannel summary、show lacp neighbor、show interfaces port-channel 1、show lldp neighbors detail、show cdp neighbors。

#### 故障排查

先比對鏈路與成員的模式，再查 partner、bundled/suspended、VLAN 和 STP。獨立一條線失效後驗證其他成員仍轉送。

#### 常見錯誤

將 on 與 LACP active 混接；以 passive/passive 期待協商；把鄰居發現當連通性或拓撲永遠正確的證明。

#### 實驗及文字推演

按 LAB-FND-006 記 P、I、s 等摘要旗標並對照機型說明。

LAB-FND-006；記錄 active/passive、passive/passive 及拔掉一條線時的摘要旗標。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

只要至少一側 active，另一側 passive 可回應。兩端模式正確仍需符合 VLAN、速率與介面屬性。

#### 相關 Topic ID

先修 OLD-034。前後相聯 OLD-034, OLD-036, NEW-022。

考綱對照 CCNA v1.1 2.4 / ENCOR v1.2 3.1, 3.1.b。

---

## OLD-036
### 鏈路層發現協議

階段 CCNA Foundation

#### 學習目標

用 CDP/LLDP 核對相鄰設備和端口。

#### 入門說明

以 TLV 通告設備 ID、Port ID、能力等資料，接收方快取項目至 TTL。輸出只提供單跳證據，錯誤的標籤或管理地址仍需核對。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

以 TLV 通告設備 ID、Port ID、能力等資料，接收方快取項目至 TTL。輸出只提供單跳證據，錯誤的標籤或管理地址仍需核對。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

LACP、PAgP、靜態 on、Port-channel、partner、hash、TLV、CDP/LLDP。L2/L3 模式、Trunk 及成員屬性要一致。

#### 實務案例

兩條機櫃上聯其中一條故障時，先確認 Port-channel 是否保持可用，再量測剩餘容量。以鄰居資訊核對線路標籤。

#### Cisco CLI／對應操作

在兩端選兩個一致的成員，interface range GigabitEthernet1/0/1 - 2，channel-group 1 mode active。由 interface Port-channel1 設共同 Trunk 屬性。只在需要的裝置啟用 lldp run。

#### 驗證

show etherchannel summary、show lacp neighbor、show interfaces port-channel 1、show lldp neighbors detail、show cdp neighbors。

#### 故障排查

先比對鏈路與成員的模式，再查 partner、bundled/suspended、VLAN 和 STP。獨立一條線失效後驗證其他成員仍轉送。

#### 常見錯誤

將 on 與 LACP active 混接；以 passive/passive 期待協商；把鄰居發現當連通性或拓撲永遠正確的證明。

#### 實驗及文字推演

以 show lldp neighbors detail 比對圖紙和現場埠標籤。

LAB-FND-006；記錄 active/passive、passive/passive 及拔掉一條線時的摘要旗標。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

以 TLV 通告設備 ID、Port ID、能力等資料，接收方快取項目至 TTL。輸出只提供單跳證據，錯誤的標籤或管理地址仍需核對。

#### 相關 Topic ID

先修 OLD-035。前後相聯 OLD-035, OLD-037。

考綱對照 CCNA v1.1 2.3 / CCNA v2.0 2.3。

---

## OLD-037
### 【做題】EtherChannel配置模式判斷題

階段 CCNA Foundation

#### 學習目標

診斷 Port-channel 沒有聚合。

#### 入門說明

先分物理 Down、協商未發起、成員屬性不一致。passive/passive 連線燈可亮、Partner 仍未建立。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

先分物理 Down、協商未發起、成員屬性不一致。passive/passive 連線燈可亮、Partner 仍未建立。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

LACP、PAgP、靜態 on、Port-channel、partner、hash、TLV、CDP/LLDP。L2/L3 模式、Trunk 及成員屬性要一致。

#### 實務案例

兩條機櫃上聯其中一條故障時，先確認 Port-channel 是否保持可用，再量測剩餘容量。以鄰居資訊核對線路標籤。

#### Cisco CLI／對應操作

在兩端選兩個一致的成員，interface range GigabitEthernet1/0/1 - 2，channel-group 1 mode active。由 interface Port-channel1 設共同 Trunk 屬性。只在需要的裝置啟用 lldp run。

#### 驗證

show etherchannel summary、show lacp neighbor、show interfaces port-channel 1、show lldp neighbors detail、show cdp neighbors。

#### 故障排查

先比對鏈路與成員的模式，再查 partner、bundled/suspended、VLAN 和 STP。獨立一條線失效後驗證其他成員仍轉送。

#### 常見錯誤

將 on 與 LACP active 混接；以 passive/passive 期待協商；把鄰居發現當連通性或拓撲永遠正確的證明。

#### 實驗及文字推演

為兩端 Passive 的情境寫最小修正和兩個證據。

LAB-FND-006；記錄 active/passive、passive/passive 及拔掉一條線時的摘要旗標。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

先分物理 Down、協商未發起、成員屬性不一致。passive/passive 連線燈可亮、Partner 仍未建立。

#### 相關 Topic ID

先修 OLD-036。前後相聯 OLD-036。

---

## OLD-038
### STP生成樹背景

階段 CCNA Foundation

#### 學習目標

用廣播迴圈的例子說明 STP。

#### 入門說明

L2 廣播沒有像 IP TTL 一般的逐跳失效機制。在三角拓撲上無適當阻擋時 frame 可重覆，MAC 可能不斷換入口。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

L2 廣播沒有像 IP TTL 一般的逐跳失效機制。在三角拓撲上無適當阻擋時 frame 可重覆，MAC 可能不斷換入口。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

在紙上畫三角形、追蹤首個廣播，標出阻擋一處怎樣停止重覆。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

L2 廣播沒有像 IP TTL 一般的逐跳失效機制。在三角拓撲上無適當阻擋時 frame 可重覆，MAC 可能不斷換入口。

#### 相關 Topic ID

先修 OLD-025。前後相聯 OLD-025, OLD-039。

---

## OLD-039
### STP的目標

階段 CCNA Foundation

#### 學習目標

說明 STP 下的冗餘保留及作用。

#### 入門說明

STP 讓部分埠不承載資料以維持邏輯樹，實體鏈路仍存在。活動路徑失效時，其他路徑可能轉成 Forwarding。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

STP 讓部分埠不承載資料以維持邏輯樹，實體鏈路仍存在。活動路徑失效時，其他路徑可能轉成 Forwarding。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

解釋實體 uplink 為 up、資料仍不轉送的兩個合理情境。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

STP 讓部分埠不承載資料以維持邏輯樹，實體鏈路仍存在。活動路徑失效時，其他路徑可能轉成 Forwarding。

#### 相關 Topic ID

先修 OLD-038。前後相聯 OLD-038, OLD-040。

---

## OLD-040
### Root根選舉

階段 CCNA Foundation

#### 學習目標

按同一 VLAN 的 Bridge ID 選 Root。

#### 入門說明

以最低 Bridge ID 為準。同一 VLAN 的擴展 ID 一致，先比配置 priority，再比 MAC。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

以最低 Bridge ID 為準。同一 VLAN 的擴展 ID 一致，先比配置 priority，再比 MAC。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

在 priority 28672/32768 且 MAC 反序的情境，指出 Root 及理據。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

以最低 Bridge ID 為準。同一 VLAN 的擴展 ID 一致，先比配置 priority，再比 MAC。

#### 相關 Topic ID

先修 OLD-039。前後相聯 OLD-039, OLD-041。

考綱對照 CCNA v1.1 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / CCNA v2.0 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d。

---

## OLD-041
### BPDU中的字段

階段 CCNA Foundation

#### 學習目標

讀 BPDU 內的 Root ID、Sender ID 和 Cost。

#### 入門說明

Root ID 列發送者所認為的根，Sender ID 說明 BPDU 是由哪台送出。接收設備依端口成本加到收到的 Root Path Cost。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

Root ID 列發送者所認為的根，Sender ID 說明 BPDU 是由哪台送出。接收設備依端口成本加到收到的 Root Path Cost。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

看兩份 BPDU，區分「誰送出」和「誰當選」。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

Root ID 列發送者所認為的根，Sender ID 說明 BPDU 是由哪台送出。接收設備依端口成本加到收到的 Root Path Cost。

#### 相關 Topic ID

先修 OLD-040。前後相聯 OLD-040, OLD-042。

---

## OLD-042
### RP根端口與DP指定端口選舉

階段 CCNA Foundation

#### 學習目標

按路徑與共享鏈路選 Root/Designated Port。

#### 入門說明

非 Root Bridge 取到 Root 的最佳 Root Port，同一 Segment 的 Designated 由最佳 BPDU 決定。解題先選 Root，再寫成本。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

非 Root Bridge 取到 Root 的最佳 Root Port，同一 Segment 的 Designated 由最佳 BPDU 決定。解題先選 Root，再寫成本。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

三台 Switch 使用相同 Link speed，填各端口角色並用 show 查證。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

非 Root Bridge 取到 Root 的最佳 Root Port，同一 Segment 的 Designated 由最佳 BPDU 決定。解題先選 Root，再寫成本。

#### 相關 Topic ID

先修 OLD-041。前後相聯 OLD-041, OLD-043。

---

## OLD-043
### 剩餘端口的作用

階段 CCNA Foundation

#### 學習目標

解讀 Alternate Port 的負責範圍。

#### 入門說明

RSTP 的 Alternate 是通往 Root 的備用路徑；Backup 是同一共享 Segment 上自身 Designated Port 的冗餘情況。兩者都不應被一概稱為永久封鎖。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

RSTP 的 Alternate 是通往 Root 的備用路徑；Backup 是同一共享 Segment 上自身 Designated Port 的冗餘情況。兩者都不應被一概稱為永久封鎖。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

拔掉現用路徑前先預測哪個 Alternate 接手。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

RSTP 的 Alternate 是通往 Root 的備用路徑；Backup 是同一共享 Segment 上自身 Designated Port 的冗餘情況。兩者都不應被一概稱為永久封鎖。

#### 相關 Topic ID

先修 OLD-042。前後相聯 OLD-042, OLD-044。

---

## OLD-044
### STP選舉規則進階

階段 CCNA Foundation

#### 學習目標

依 STP tie-break 做一致判讀。

#### 入門說明

先比 Root ID、Root Path Cost、發送端 Bridge ID、發送端 Port ID；必要時才比本地 Port ID。各測試都基於同一 VLAN 與模式。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

先比 Root ID、Root Path Cost、發送端 Bridge ID、發送端 Port ID；必要時才比本地 Port ID。各測試都基於同一 VLAN 與模式。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

兩 uplink 同成本但上游 BID 不同，指出哪個優先。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

先比 Root ID、Root Path Cost、發送端 Bridge ID、發送端 Port ID；必要時才比本地 Port ID。各測試都基於同一 VLAN 與模式。

#### 相關 Topic ID

先修 OLD-043。前後相聯 OLD-043, OLD-045。

---

## OLD-045
### STP中的角色和狀態

階段 CCNA Foundation

#### 學習目標

分清 Port Role 與 Port State。

#### 入門說明

Role 是在拓撲中的用途，State 決定學習／轉送。RSTP 常見 Discarding、Learning、Forwarding；傳統 STP 有 Blocking 和 Listening 等名稱。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

Role 是在拓撲中的用途，State 決定學習／轉送。RSTP 常見 Discarding、Learning、Forwarding；傳統 STP 有 Blocking 和 Listening 等名稱。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

Root Bridge、Root Port、Designated/Alternate Port、Root Path Cost、BPDU、PortFast、BPDU Guard、Root Guard、Loop Guard、Rapid PVST+、MST。

#### 實務案例

企業部署指定 Distribution Switch 為 Root。接入埠用明確的邊緣政策，避免臨時裝置送出 BPDU 影響預期拓撲。

#### Cisco CLI／對應操作

支援平台設定 spanning-tree mode rapid-pvst、spanning-tree vlan 42 priority 24576。對確認連終端的接入埠設定 spanning-tree portfast 和 spanning-tree bpduguard enable。

#### 驗證

show spanning-tree vlan 42、show spanning-tree interface GigabitEthernet1/0/1 detail、show interfaces status err-disabled。

#### 故障排查

先核對 Root ID 與本機 Bridge ID，依 Root Path Cost 找角色。若埠被 guard 擋下，要查來源與實體設計後才復原。

#### 常見錯誤

以最低 MAC 一律判斷 Root；把 Root Guard 當 BPDU Guard；啟用 PortFast 就認為不再使用 STP。

#### 實驗及文字推演

從 show spanning-tree vlan 42 分別抄出一個 role 及一個 state。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

Role 是在拓撲中的用途，State 決定學習／轉送。RSTP 常見 Discarding、Learning、Forwarding；傳統 STP 有 Blocking 和 Listening 等名稱。

#### 相關 Topic ID

先修 OLD-044。前後相聯 OLD-044, OLD-046。

考綱對照 CCNA v1.1 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / CCNA v2.0 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d。
