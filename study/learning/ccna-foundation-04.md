# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## OLD-046
### STP角色和狀態的轉變

階段 CCNA Foundation

#### 學習目標

比較傳統 STP 計時與 RSTP 轉換。

#### 入門說明

傳統 STP 的 Listening/Learning 與 Forward Delay 有關。RSTP 在正常點對點案例可經 proposal/agreement 加速，並非所有故障都固定用秒數收斂。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

傳統 STP 的 Listening/Learning 與 Forward Delay 有關。RSTP 在正常點對點案例可經 proposal/agreement 加速，並非所有故障都固定用秒數收斂。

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

分別解釋拔線事件和只丟失 BPDU 事件的觀察差異。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

傳統 STP 的 Listening/Learning 與 Forward Delay 有關。RSTP 在正常點對點案例可經 proposal/agreement 加速，並非所有故障都固定用秒數收斂。

#### 相關 Topic ID

先修 OLD-045。前後相聯 OLD-045, OLD-047。

---

## OLD-047
### STP的邊緣端口

階段 CCNA Foundation

#### 學習目標

用 PortFast 降低預期終端接入等待。

#### 入門說明

PortFast 屬 Edge 設計，可較快進入轉送。收到 BPDU 時 Edge 狀態及保護行為依配置而異，仍要看 guard 和拓撲。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

PortFast 屬 Edge 設計，可較快進入轉送。收到 BPDU 時 Edge 狀態及保護行為依配置而異，仍要看 guard 和拓撲。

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

指出哪個埠連 PC、哪個連另一台 Switch，說明 PortFast 適用區別。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

PortFast 屬 Edge 設計，可較快進入轉送。收到 BPDU 時 Edge 狀態及保護行為依配置而異，仍要看 guard 和拓撲。

#### 相關 Topic ID

先修 OLD-046。前後相聯 OLD-046, OLD-048。

考綱對照 CCNA v1.1 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / CCNA v2.0 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / ENCOR v1.2 3.1, 3.1.c。

---

## OLD-048
### STP的BPDU防護

階段 CCNA Foundation

#### 學習目標

辨別 BPDU Guard、Root Guard 和 Loop Guard。

#### 入門說明

BPDU Guard 保護 Edge，通常見到 BPDU 後 err-disable。Root Guard 阻止 Superior BPDU 所導致的 Root 位置變化，Loop Guard 防止預期 BPDU 消失後錯誤轉送。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

BPDU Guard 保護 Edge，通常見到 BPDU 後 err-disable。Root Guard 阻止 Superior BPDU 所導致的 Root 位置變化，Loop Guard 防止預期 BPDU 消失後錯誤轉送。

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

對三種故障例子各選 guard，先驗證原因再恢復埠。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

BPDU Guard 保護 Edge，通常見到 BPDU 後 err-disable。Root Guard 阻止 Superior BPDU 所導致的 Root 位置變化，Loop Guard 防止預期 BPDU 消失後錯誤轉送。

#### 相關 Topic ID

先修 OLD-047。前後相聯 OLD-047, OLD-049。

考綱對照 CCNA v1.1 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / CCNA v2.0 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / ENCOR v1.2 3.1, 3.1.c。

---

## OLD-049
### STP各版本與PVST配置

階段 CCNA Foundation

#### 學習目標

比較 PVST+、Rapid PVST+ 與 MST。

#### 入門說明

PVST+ 和 Rapid PVST+ 以 VLAN 為實例，MST 可把多個 VLAN 對應到同一實例，同區域要求名稱、Revision 和 VLAN 對應一致。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

PVST+ 和 Rapid PVST+ 以 VLAN 為實例，MST 可把多個 VLAN 對應到同一實例，同區域要求名稱、Revision 和 VLAN 對應一致。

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

讀一個 VLAN 的 spanning-tree，再說明大規模場景選 MST 的原因。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

PVST+ 和 Rapid PVST+ 以 VLAN 為實例，MST 可把多個 VLAN 對應到同一實例，同區域要求名稱、Revision 和 VLAN 對應一致。

#### 相關 Topic ID

先修 OLD-048。前後相聯 OLD-048, OLD-050, NEW-023。

---

## OLD-050
### 另一種修改根橋的方法

階段 CCNA Foundation

#### 學習目標

用明確 priority 或 root primary 命令控制 Root。

#### 入門說明

root primary 是協助選值的操作。真正選舉由有效 BID 決定，不能只看 running-config 是否曾執行過某命令。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

root primary 是協助選值的操作。真正選舉由有效 BID 決定，不能只看 running-config 是否曾執行過某命令。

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

比較 root primary 前後 effective priority 和 root ID。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

root primary 是協助選值的操作。真正選舉由有效 BID 決定，不能只看 running-config 是否曾執行過某命令。

#### 相關 Topic ID

先修 OLD-049。前後相聯 OLD-049, OLD-051。

---

## OLD-051
### 【Lab】Packet Tracer做STP Root選舉實驗

階段 CCNA Foundation

#### 學習目標

跑一次 Root 選舉及鏈路失效驗收。

#### 入門說明

以不同 priority 控制預期結果。收斂驗證需記錄 Root、各角色、連線故障時間和恢復後的轉送。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

以不同 priority 控制預期結果。收斂驗證需記錄 Root、各角色、連線故障時間和恢復後的轉送。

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

完成 LAB-FND-005，前後各擷取一份同 VLAN 的 STP 輸出。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

以不同 priority 控制預期結果。收斂驗證需記錄 Root、各角色、連線故障時間和恢復後的轉送。

#### 相關 Topic ID

先修 OLD-050。前後相聯 OLD-050, OLD-052。

---

## OLD-052
### 【做題】STP選舉+端口角色判斷題

階段 CCNA Foundation

#### 學習目標

練習判讀 Root Port 和 Alternate。

#### 入門說明

先以 BID 找 Root，再算每條候選到 Root 的累計成本。若輸出內 Root ID 塊列本地 port，該 port 一般是本機 Root Port。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

先以 BID 找 Root，再算每條候選到 Root 的累計成本。若輸出內 Root ID 塊列本地 port，該 port 一般是本機 Root Port。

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

用三台 Switch 同 VLAN 寫出兩條候選路徑和判斷次序。

LAB-FND-005；三交換器成三角形，拔掉 forwarding 鏈路，對照 Alternate Port 及收斂前後。

[LAB-FND-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-005)

#### 複習摘要

先以 BID 找 Root，再算每條候選到 Root 的累計成本。若輸出內 Root ID 塊列本地 port，該 port 一般是本機 Root Port。

#### 相關 Topic ID

先修 OLD-051。前後相聯 OLD-051。

---

## OLD-053
### IP地址簡介

階段 CCNA Foundation

#### 學習目標

辨認 IPv4 地址、Prefix 和 Gateway 的各自用途。

#### 入門說明

IPv4 地址有四個十進制 octet，每個 0–255。Prefix 指出 network bits，Gateway 對離開本地 Prefix 的流量提供下一跳。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

IPv4 地址有四個十進制 octet，每個 0–255。Prefix 指出 network bits，Gateway 對離開本地 Prefix 的流量提供下一跳。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

對 192.0.2.10/27，判斷 .25 和 .40 的交付方式。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

IPv4 地址有四個十進制 octet，每個 0–255。Prefix 指出 network bits，Gateway 對離開本地 Prefix 的流量提供下一跳。

#### 相關 Topic ID

先修 OLD-003。前後相聯 OLD-003, OLD-054。

---

## OLD-054
### 二進制與十進制的轉換

階段 CCNA Foundation

#### 學習目標

用八個位元權值換算 Mask。

#### 入門說明

一個 octet 的權值由 128 到 1。二進制 11100000 等於 224，可用來讀 /27 第四組的 Mask。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

一個 octet 的權值由 128 到 1。二進制 11100000 等於 224，可用來讀 /27 第四組的 Mask。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

將 192、224、240 轉成二進制，解釋連續 1 與 Prefix。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

一個 octet 的權值由 128 到 1。二進制 11100000 等於 224，可用來讀 /27 第四組的 Mask。

#### 相關 Topic ID

先修 OLD-053。前後相聯 OLD-053, OLD-055。

---

## OLD-055
### IP地址與子網掩碼

階段 CCNA Foundation

#### 學習目標

用 AND 算 Network，Wildcards 用於匹配。

#### 入門說明

Netmask 的 1 保留 network bits，0 視為 host bits。ACL 的 wildcard 通常相反。某些匹配支援非連續 wildcard，不能視為有效 CIDR Mask。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

Netmask 的 1 保留 network bits，0 視為 host bits。ACL 的 wildcard 通常相反。某些匹配支援非連續 wildcard，不能視為有效 CIDR Mask。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

寫出 /27 的 mask 255.255.255.224 和 wildcard 0.0.0.31。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

Netmask 的 1 保留 network bits，0 視為 host bits。ACL 的 wildcard 通常相反。某些匹配支援非連續 wildcard，不能視為有效 CIDR Mask。

#### 相關 Topic ID

先修 OLD-054。前後相聯 OLD-054, OLD-056。

考綱對照 CCNA v1.1 1.6, 1.7 / CCNA v2.0 1.3。

---

## OLD-056
### 計算網路地址廣播地址與可用IP地址

階段 CCNA Foundation

#### 學習目標

由 Host/Prefix 算 Network/Broadcast 和可用主機。

#### 入門說明

/28 的 block size 是 16，198.51.100.86 落於 .80–.95。常規 LAN 的第一個及最後一個為 network 與 broadcast。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

/28 的 block size 是 16，198.51.100.86 落於 .80–.95。常規 LAN 的第一個及最後一個為 network 與 broadcast。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

寫出 .80、.95、.81–.94，併計可用 14 個。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

/28 的 block size 是 16，198.51.100.86 落於 .80–.95。常規 LAN 的第一個及最後一個為 network 與 broadcast。

#### 相關 Topic ID

先修 OLD-055。前後相聯 OLD-055, OLD-057, OLD-063。

考綱對照 CCNA v1.1 1.6, 1.7 / CCNA v2.0 1.3。

---

## OLD-057
### IP地址的5種分類

階段 CCNA Foundation

#### 學習目標

將 Classful 歷史、CIDR 和 RFC 1918 分開。

#### 入門說明

近代路由依明確 Prefix。私有範圍為 10/8、172.16/12、192.168/16；172.32.0.0 不屬該 /12。Class D 是歷史組播分類。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

近代路由依明確 Prefix。私有範圍為 10/8、172.16/12、192.168/16；172.32.0.0 不屬該 /12。Class D 是歷史組播分類。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

挑出 172.20、172.40、192.168 中適合私有網的地址。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

近代路由依明確 Prefix。私有範圍為 10/8、172.16/12、192.168/16；172.32.0.0 不屬該 /12。Class D 是歷史組播分類。

#### 相關 Topic ID

先修 OLD-056。前後相聯 OLD-056, OLD-058。

考綱對照 CCNA v1.1 1.6, 1.7。

---

## OLD-058
### 子網劃分背景

階段 CCNA Foundation

#### 學習目標

說明子網劃分如何縮小故障域及分配位址。

#### 入門說明

更長 Prefix 有更多子網、每個容量更少。須估算 Gateway、終端和擴展，按需要決定 FLSM 或 VLSM。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

更長 Prefix 有更多子網、每個容量更少。須估算 Gateway、終端和擴展，按需要決定 FLSM 或 VLSM。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

以 /24 分出部門、監控、訪客三群，解釋選不同前綴的理由。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

更長 Prefix 有更多子網、每個容量更少。須估算 Gateway、終端和擴展，按需要決定 FLSM 或 VLSM。

#### 相關 Topic ID

先修 OLD-057。前後相聯 OLD-057, OLD-059。

---

## OLD-059
### 組播的應用場景

階段 CCNA Foundation

#### 學習目標

區分 Unicast、Broadcast 與 Multicast 接收對象。

#### 入門說明

IPv4 multicast 依群組轉送，策略與 IGMP/PIM 等有關；沒有 snooping 的 L2 實作可能在 VLAN flood。組播不是可靠傳輸或路由可達的保證。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

IPv4 multicast 依群組轉送，策略與 IGMP/PIM 等有關；沒有 snooping 的 L2 實作可能在 VLAN flood。組播不是可靠傳輸或路由可達的保證。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

畫出一個影音來源和兩個加入群組的接收者。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

IPv4 multicast 依群組轉送，策略與 IGMP/PIM 等有關；沒有 snooping 的 L2 實作可能在 VLAN flood。組播不是可靠傳輸或路由可達的保證。

#### 相關 Topic ID

先修 OLD-058。前後相聯 OLD-058, OLD-060, NEW-031。

---

## OLD-060
### 子網劃分演示

階段 CCNA Foundation

#### 學習目標

將 /24 等分四個 /26。

#### 入門說明

block size 64，四個 network .0、.64、.128、.192。每塊的最後一個地址是對該 /26 的廣播。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

block size 64，四個 network .0、.64、.128、.192。每塊的最後一個地址是對該 /26 的廣播。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

二進制、CIDR、連續 Netmask、Wildcard、RFC 1918、Broadcast、VLSM、Summary。

#### 實務案例

由 /24 給三個站點 60、24、10 台主機，先給 /26，再給 /27 和 /28，有利避免重疊並保留空間。

#### Cisco CLI／對應操作

interface GigabitEthernet0/0、ip address 192.0.2.65 255.255.255.192、no shutdown。更多變更前先畫 Prefix 分配表。

#### 驗證

show ip interface brief、show ip interface GigabitEthernet0/0、show ip route connected。端點比對 IP、Mask 和 Gateway。

#### 故障排查

算兩端 network boundaries，找重複位址、掩碼不一致與 Gateway 落在子網外；核對回程有相同範圍。

#### 常見錯誤

當 classful 概念取代 CIDR；混淆 mask 和 wildcard；把 .0 或 .255 一律視為不可用；以 /24 假設任何第四個 octet 都是 host bits。

#### 實驗及文字推演

列出四個 /26 的 Gateway 候選及最後可用主機，避免重疊。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

block size 64，四個 network .0、.64、.128、.192。每塊的最後一個地址是對該 /26 的廣播。

#### 相關 Topic ID

先修 OLD-059。前後相聯 OLD-059, OLD-061。

考綱對照 CCNA v1.1 1.6, 1.7。
