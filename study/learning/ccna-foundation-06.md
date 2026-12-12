# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## OLD-076
### 【Lab】Packet Tracer做基本OSPF單區域配置

階段 CCNA Foundation

#### 學習目標

跑通單區 OSPF 並留下基線。

#### 入門說明

學習目標是鄰接 FULL 和對端 Loopback 路由同時成立。再用來源特定 ping 做資料平面驗證。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

學習目標是鄰接 FULL 和對端 Loopback 路由同時成立。再用來源特定 ping 做資料平面驗證。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

Router ID、Area 0、Hello/Dead、LSA、LSDB、SPF、cost、DR/BDR、passive interface、FULL。

#### 實務案例

同一網段互 ping 成功但沒有 OSPF 路由時，先取鄰居狀態與兩端 OSPF 介面的 Area/Timers，避免直接重啟協定。

#### Cisco CLI／對應操作

兩個 Lab Router 的共用鏈路使用 router ospf 10、router-id 1.1.1.1（另一端 2.2.2.2）、network 192.0.2.0 0.0.0.3 area 0。介面地址用 /30。

#### 驗證

show ip ospf neighbor、show ip ospf interface、show ip ospf database、show ip route ospf。

#### 故障排查

介面 up/up 及 L3 可達後，再查 area、matching timers、auth、network type。EXSTART/EXCHANGE 重複時查 MTU 和 Router ID。FULL 卻無 Prefix 時查宣告與路由篩選。

#### 常見錯誤

本地 Process ID 不同就判定故障；把所有 2-WAY 當故障；把 router-id 當裝置一定可 ping 的 IP。

#### 實驗及文字推演

完成 LAB-FND-008，保存正常、Area 錯誤、復原三份輸出。

LAB-FND-008；建立鄰接、測到對方 Loopback，再把一端 Area 改錯並以 show 證據復原。

[LAB-FND-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-008)

#### 複習摘要

學習目標是鄰接 FULL 和對端 Loopback 路由同時成立。再用來源特定 ping 做資料平面驗證。

#### 相關 Topic ID

先修 OLD-075。前後相聯 OLD-075, OLD-077, NEW-101。

考綱對照 CCNA v1.1 3.4, 3.4.a, 3.4.b, 3.4.c, 3.4.d / CCNA v2.0 3.3, 3.3.a, 3.3.b, 3.3.c, 3.3.d。

---

## OLD-077
### 【做題】OSPF配置+故障排除題

階段 CCNA Foundation

#### 學習目標

先按鄰居狀態縮小 OSPF 故障。

#### 入門說明

DOWN 查 Hello 或介面匹配，EXSTART 重覆看 MTU、RID 或版本，FULL 卻無路由則核對 LSDB 與 Prefix 宣告。Broadcast 的 2-WAY 可正常。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

DOWN 查 Hello 或介面匹配，EXSTART 重覆看 MTU、RID 或版本，FULL 卻無路由則核對 LSDB 與 Prefix 宣告。Broadcast 的 2-WAY 可正常。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

Router ID、Area 0、Hello/Dead、LSA、LSDB、SPF、cost、DR/BDR、passive interface、FULL。

#### 實務案例

同一網段互 ping 成功但沒有 OSPF 路由時，先取鄰居狀態與兩端 OSPF 介面的 Area/Timers，避免直接重啟協定。

#### Cisco CLI／對應操作

兩個 Lab Router 的共用鏈路使用 router ospf 10、router-id 1.1.1.1（另一端 2.2.2.2）、network 192.0.2.0 0.0.0.3 area 0。介面地址用 /30。

#### 驗證

show ip ospf neighbor、show ip ospf interface、show ip ospf database、show ip route ospf。

#### 故障排查

介面 up/up 及 L3 可達後，再查 area、matching timers、auth、network type。EXSTART/EXCHANGE 重複時查 MTU 和 Router ID。FULL 卻無 Prefix 時查宣告與路由篩選。

#### 常見錯誤

本地 Process ID 不同就判定故障；把所有 2-WAY 當故障；把 router-id 當裝置一定可 ping 的 IP。

#### 實驗及文字推演

針對一個 EXSTART 問題寫兩項證據及最小修正。

LAB-FND-008；建立鄰接、測到對方 Loopback，再把一端 Area 改錯並以 show 證據復原。

[LAB-FND-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-008)

#### 複習摘要

DOWN 查 Hello 或介面匹配，EXSTART 重覆看 MTU、RID 或版本，FULL 卻無路由則核對 LSDB 與 Prefix 宣告。Broadcast 的 2-WAY 可正常。

#### 相關 Topic ID

先修 OLD-076。前後相聯 OLD-076。

考綱對照 CCNA v1.1 3.4, 3.4.a, 3.4.b, 3.4.c, 3.4.d。

---

## OLD-078
### DHCP原理與配置

階段 CCNA Foundation

#### 學習目標

識別 DHCPv4 從 DORA 到 Relay。

#### 入門說明

初次取得一般經 Discover、Offer、Request、ACK。跨 Router 時把 helper 放在 client-facing L3 介面，server 需回到 relay。續租行為可不同。

#### 技術為何存在

DHCP 分派 IP、遮罩、Gateway 和 DNS。NAT 改寫地址或連接埠。NTP 對齊事件時間，方便把不同設備的故障證據串起來。

#### 運作原理

初次取得一般經 Discover、Offer、Request、ACK。跨 Router 時把 helper 放在 client-facing L3 介面，server 需回到 relay。續租行為可不同。

DHCPv4 通常以 Discover、Offer、Request、ACK 分配租約。Relay 將跨網段請求轉給 Server，giaddr 可協助選 Scope。PAT 維護內外地址/port 對照。NTP 以多次交換推算 offset。

#### 重要概念

DHCP Scope、relay、lease、giaddr、inside local/global、PAT overload、NTP peer/stratum。

#### 實務案例

新 VLAN 客戶端無租約：先確認 DHCP Discover 能抵達 Gateway、Relay 目的正確和 Pool 有地址，再查租約回來的路徑。

#### Cisco CLI／對應操作

支援 IOS XE：在 SVI 設 ip helper-address 192.0.2.9；NAT 使用 ip nat inside/outside 及 ip nat inside source list 1 interface GigabitEthernet0/1 overload；NTP 用 ntp server 192.0.2.9。

#### 驗證

show ip dhcp binding、show ip dhcp pool、show ip nat translations、show ip nat statistics、show ntp associations。

#### 故障排查

分開測 DHCP 分派、路由及 NAT。檢查分類 ACL 命中與外部返回路徑，再對時比較兩端日誌。

#### 常見錯誤

把 NAT 當防護策略；設錯 inside/outside；沒有時間同步卻直接比較多設備事件先後。

#### 實驗及文字推演

完成 LAB-FND-011，證明 Pool、Relay、Gateway 的各階段。

LAB-FND-010 及 LAB-FND-011；對比有無 helper、PAT 表有無建立和控制端的回覆。

[LAB-FND-011](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-011) / [LAB-FND-010](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-010)

#### 複習摘要

初次取得一般經 Discover、Offer、Request、ACK。跨 Router 時把 helper 放在 client-facing L3 介面，server 需回到 relay。續租行為可不同。

#### 相關 Topic ID

先修 OLD-068。前後相聯 OLD-068, OLD-079, NEW-002。

考綱對照 CCNA v1.1 4.3, 4.6 / CCNA v2.0 1.7。

---

## OLD-079
### NAT/PAT原理與配置

階段 CCNA Foundation

#### 學習目標

解釋 Static/Dynamic NAT 與 PAT。

#### 入門說明

Static 建固定映射，Dynamic 用 Pool 分配，PAT 共用 global IP 並以 transport port 或相關識別資料分流。學會用 Cisco 的 inside local/global 讀表。

#### 技術為何存在

DHCP 分派 IP、遮罩、Gateway 和 DNS。NAT 改寫地址或連接埠。NTP 對齊事件時間，方便把不同設備的故障證據串起來。

#### 運作原理

Static 建固定映射，Dynamic 用 Pool 分配，PAT 共用 global IP 並以 transport port 或相關識別資料分流。學會用 Cisco 的 inside local/global 讀表。

DHCPv4 通常以 Discover、Offer、Request、ACK 分配租約。Relay 將跨網段請求轉給 Server，giaddr 可協助選 Scope。PAT 維護內外地址/port 對照。NTP 以多次交換推算 offset。

#### 重要概念

DHCP Scope、relay、lease、giaddr、inside local/global、PAT overload、NTP peer/stratum。

#### 實務案例

新 VLAN 客戶端無租約：先確認 DHCP Discover 能抵達 Gateway、Relay 目的正確和 Pool 有地址，再查租約回來的路徑。

#### Cisco CLI／對應操作

支援 IOS XE：在 SVI 設 ip helper-address 192.0.2.9；NAT 使用 ip nat inside/outside 及 ip nat inside source list 1 interface GigabitEthernet0/1 overload；NTP 用 ntp server 192.0.2.9。

#### 驗證

show ip dhcp binding、show ip dhcp pool、show ip nat translations、show ip nat statistics、show ntp associations。

#### 故障排查

分開測 DHCP 分派、路由及 NAT。檢查分類 ACL 命中與外部返回路徑，再對時比較兩端日誌。

#### 常見錯誤

把 NAT 當防護策略；設錯 inside/outside；沒有時間同步卻直接比較多設備事件先後。

#### 實驗及文字推演

完成 LAB-FND-010，列兩部 PC 的 inside local/global。

LAB-FND-010 及 LAB-FND-011；對比有無 helper、PAT 表有無建立和控制端的回覆。

[LAB-FND-010](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-010) / [LAB-FND-011](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-011)

#### 複習摘要

Static 建固定映射，Dynamic 用 Pool 分配，PAT 共用 global IP 並以 transport port 或相關識別資料分流。學會用 Cisco 的 inside local/global 讀表。

#### 相關 Topic ID

先修 OLD-078。前後相聯 OLD-078, OLD-080, NEW-032。

考綱對照 CCNA v1.1 4.1 / CCNA v2.0 4.3 / ENCOR v1.2 3.3, 3.3.b。

---

## OLD-080
### NTP

階段 CCNA Foundation

#### 學習目標

查 NTP 選擇及同步狀態。

#### 入門說明

Stratum 代表離參考源的層級，不能佔據所有品質判斷。Clock 走偏會影響日誌相關、憑證及報警時序。

#### 技術為何存在

DHCP 分派 IP、遮罩、Gateway 和 DNS。NAT 改寫地址或連接埠。NTP 對齊事件時間，方便把不同設備的故障證據串起來。

#### 運作原理

Stratum 代表離參考源的層級，不能佔據所有品質判斷。Clock 走偏會影響日誌相關、憑證及報警時序。

DHCPv4 通常以 Discover、Offer、Request、ACK 分配租約。Relay 將跨網段請求轉給 Server，giaddr 可協助選 Scope。PAT 維護內外地址/port 對照。NTP 以多次交換推算 offset。

#### 重要概念

DHCP Scope、relay、lease、giaddr、inside local/global、PAT overload、NTP peer/stratum。

#### 實務案例

新 VLAN 客戶端無租約：先確認 DHCP Discover 能抵達 Gateway、Relay 目的正確和 Pool 有地址，再查租約回來的路徑。

#### Cisco CLI／對應操作

支援 IOS XE：在 SVI 設 ip helper-address 192.0.2.9；NAT 使用 ip nat inside/outside 及 ip nat inside source list 1 interface GigabitEthernet0/1 overload；NTP 用 ntp server 192.0.2.9。

#### 驗證

show ip dhcp binding、show ip dhcp pool、show ip nat translations、show ip nat statistics、show ntp associations。

#### 故障排查

分開測 DHCP 分派、路由及 NAT。檢查分類 ACL 命中與外部返回路徑，再對時比較兩端日誌。

#### 常見錯誤

把 NAT 當防護策略；設錯 inside/outside；沒有時間同步卻直接比較多設備事件先後。

#### 實驗及文字推演

寫 NTP 可達但未同步時會查的 peer、stratum 與 sanity 證據。

LAB-FND-010 及 LAB-FND-011；對比有無 helper、PAT 表有無建立和控制端的回覆。

[LAB-FND-010](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-010) / [LAB-FND-011](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-011)

#### 複習摘要

Stratum 代表離參考源的層級，不能佔據所有品質判斷。Clock 走偏會影響日誌相關、憑證及報警時序。

#### 相關 Topic ID

先修 OLD-079。前後相聯 OLD-079, OLD-081, NEW-086。

考綱對照 CCNA v1.1 4.2 / ENCOR v1.2 3.3, 3.3.a。

---

## OLD-081
### 【做題】DHCP/NAT配置判斷題

階段 CCNA Foundation

#### 學習目標

分辨「未取 IP」和「有 IP 但 NAT 失敗」。

#### 入門說明

端點沒有有效 lease 時先處理 DHCP 路徑。有合法 IP 和 Gateway 可達才查外部路由與 NAT 轉換表。

#### 技術為何存在

DHCP 分派 IP、遮罩、Gateway 和 DNS。NAT 改寫地址或連接埠。NTP 對齊事件時間，方便把不同設備的故障證據串起來。

#### 運作原理

端點沒有有效 lease 時先處理 DHCP 路徑。有合法 IP 和 Gateway 可達才查外部路由與 NAT 轉換表。

DHCPv4 通常以 Discover、Offer、Request、ACK 分配租約。Relay 將跨網段請求轉給 Server，giaddr 可協助選 Scope。PAT 維護內外地址/port 對照。NTP 以多次交換推算 offset。

#### 重要概念

DHCP Scope、relay、lease、giaddr、inside local/global、PAT overload、NTP peer/stratum。

#### 實務案例

新 VLAN 客戶端無租約：先確認 DHCP Discover 能抵達 Gateway、Relay 目的正確和 Pool 有地址，再查租約回來的路徑。

#### Cisco CLI／對應操作

支援 IOS XE：在 SVI 設 ip helper-address 192.0.2.9；NAT 使用 ip nat inside/outside 及 ip nat inside source list 1 interface GigabitEthernet0/1 overload；NTP 用 ntp server 192.0.2.9。

#### 驗證

show ip dhcp binding、show ip dhcp pool、show ip nat translations、show ip nat statistics、show ntp associations。

#### 故障排查

分開測 DHCP 分派、路由及 NAT。檢查分類 ACL 命中與外部返回路徑，再對時比較兩端日誌。

#### 常見錯誤

把 NAT 當防護策略；設錯 inside/outside；沒有時間同步卻直接比較多設備事件先後。

#### 實驗及文字推演

用兩份模擬輸出，為 DHCP Relay 和 NAT Overload 各指出一個錯誤。

LAB-FND-010 及 LAB-FND-011；對比有無 helper、PAT 表有無建立和控制端的回覆。

[LAB-FND-010](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-010) / [LAB-FND-011](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-011)

#### 複習摘要

端點沒有有效 lease 時先處理 DHCP 路徑。有合法 IP 和 Gateway 可達才查外部路由與 NAT 轉換表。

#### 相關 Topic ID

先修 OLD-080。前後相聯 OLD-080。

---

## OLD-082
### ACL(Standard/Extended)

階段 CCNA Foundation

#### 學習目標

依實際流量寫 Standard／Extended ACL。

#### 入門說明

Standard 依來源 IPv4，Extended 可比目的、Protocol、Port。套用方向以 Router 介面為參考。可先寫紙上流量 tuple 再改配置。

#### 技術為何存在

ACL 實作基本封包過濾，Port Security 約束接入埠可接受的來源 MAC，SSH 保護設備管理通訊。三者各有自己的套用位置。

#### 運作原理

Standard 依來源 IPv4，Extended 可比目的、Protocol、Port。套用方向以 Router 介面為參考。可先寫紙上流量 tuple 再改配置。

ACL 首個符合規則就決定動作，末尾有 implicit deny。Extended ACL 依來源、目的、協定及埠匹配。Switch Port Security 核對可接受的來源 MAC 數或清單。SSH 透過認證和加密建立管理連線。

#### 重要概念

standard/extended ACL、wildcard、in/out、sequence number、VTY、port-security violation、SSH host key。

#### 實務案例

只開放管理子網連到 Router 管理位址的 SSH。先留可用 Console，在 Lab 以允許和拒絕樣本核對 vty 和介面政策。

#### Cisco CLI／對應操作

ip access-list extended LAB-WEB；permit tcp 192.0.2.32 0.0.0.31 host 198.51.100.10 eq 443；由介面 ip access-group LAB-WEB in 套用。設備管理以支援平台的 SSHv2、login local 和 transport input ssh 設定。

#### 驗證

show ip access-lists、show ip interface、show port-security interface GigabitEthernet1/0/1、show ip ssh。

#### 故障排查

從封包的實際方向列出 src/dst/port。核對套用介面、ACL 順序、hit counter。使用 Console 檢查 VTY 認證與 ACL，避免鎖死。

#### 常見錯誤

把目的埠寫在來源匹配後面；忘記 implicit deny；在 uplink 不經設計就套 access Port Security；用弱密鑰紀錄當現行操作標準。

#### 實驗及文字推演

完成 LAB-FND-009，證明允許與拒絕各有 hit。

LAB-FND-009；在獨立 Lab 驗證一個准許/拒絕樣本並核對 counters。

[LAB-FND-009](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-009)

#### 複習摘要

Standard 依來源 IPv4，Extended 可比目的、Protocol、Port。套用方向以 Router 介面為參考。可先寫紙上流量 tuple 再改配置。

#### 相關 Topic ID

先修 OLD-068。前後相聯 OLD-068, OLD-083, NEW-041。

考綱對照 CCNA v1.1 5.6 / CCNA v2.0 4.6 / ENARSI v1.1 3.2, 3.2.a, 3.2.b。

---

## OLD-083
### Port Security

階段 CCNA Foundation

#### 學習目標

限制接入埠的 MAC 並判讀違規。

#### 入門說明

Port Security 可用靜態、動態或 sticky，依模式選 protect/restrict/shutdown。記錄使用限制和維護更換端點流程。

#### 技術為何存在

ACL 實作基本封包過濾，Port Security 約束接入埠可接受的來源 MAC，SSH 保護設備管理通訊。三者各有自己的套用位置。

#### 運作原理

Port Security 可用靜態、動態或 sticky，依模式選 protect/restrict/shutdown。記錄使用限制和維護更換端點流程。

ACL 首個符合規則就決定動作，末尾有 implicit deny。Extended ACL 依來源、目的、協定及埠匹配。Switch Port Security 核對可接受的來源 MAC 數或清單。SSH 透過認證和加密建立管理連線。

#### 重要概念

standard/extended ACL、wildcard、in/out、sequence number、VTY、port-security violation、SSH host key。

#### 實務案例

只開放管理子網連到 Router 管理位址的 SSH。先留可用 Console，在 Lab 以允許和拒絕樣本核對 vty 和介面政策。

#### Cisco CLI／對應操作

ip access-list extended LAB-WEB；permit tcp 192.0.2.32 0.0.0.31 host 198.51.100.10 eq 443；由介面 ip access-group LAB-WEB in 套用。設備管理以支援平台的 SSHv2、login local 和 transport input ssh 設定。

#### 驗證

show ip access-lists、show ip interface、show port-security interface GigabitEthernet1/0/1、show ip ssh。

#### 故障排查

從封包的實際方向列出 src/dst/port。核對套用介面、ACL 順序、hit counter。使用 Console 檢查 VTY 認證與 ACL，避免鎖死。

#### 常見錯誤

把目的埠寫在來源匹配後面；忘記 implicit deny；在 uplink 不經設計就套 access Port Security；用弱密鑰紀錄當現行操作標準。

#### 實驗及文字推演

在支援的 Access port 用 switchport port-security、maximum 1，以 show port-security 比對正常和違規。

LAB-FND-009；在獨立 Lab 驗證一個准許/拒絕樣本並核對 counters。

[LAB-FND-009](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-009)

#### 複習摘要

Port Security 可用靜態、動態或 sticky，依模式選 protect/restrict/shutdown。記錄使用限制和維護更換端點流程。

#### 相關 Topic ID

先修 OLD-082。前後相聯 OLD-082, OLD-084。

考綱對照 CCNA v1.1 5.7 / CCNA v2.0 4.7, 4.7.a, 4.7.b, 4.7.c, 4.7.d, 4.7.e。

---

## OLD-084
### SSH設定+裝置強化

階段 CCNA Foundation

#### 學習目標

驗證 SSH 管理及基本強化。

#### 入門說明

SSH 加密管理；VTY 配置本地或 AAA 認證及允許存取策略。依 Cisco 最新 IOS XE 版本和組織政策查支援金鑰長度與演算法，勿沿用舊最低值。

#### 技術為何存在

ACL 實作基本封包過濾，Port Security 約束接入埠可接受的來源 MAC，SSH 保護設備管理通訊。三者各有自己的套用位置。

#### 運作原理

SSH 加密管理；VTY 配置本地或 AAA 認證及允許存取策略。依 Cisco 最新 IOS XE 版本和組織政策查支援金鑰長度與演算法，勿沿用舊最低值。

ACL 首個符合規則就決定動作，末尾有 implicit deny。Extended ACL 依來源、目的、協定及埠匹配。Switch Port Security 核對可接受的來源 MAC 數或清單。SSH 透過認證和加密建立管理連線。

#### 重要概念

standard/extended ACL、wildcard、in/out、sequence number、VTY、port-security violation、SSH host key。

#### 實務案例

只開放管理子網連到 Router 管理位址的 SSH。先留可用 Console，在 Lab 以允許和拒絕樣本核對 vty 和介面政策。

#### Cisco CLI／對應操作

ip access-list extended LAB-WEB；permit tcp 192.0.2.32 0.0.0.31 host 198.51.100.10 eq 443；由介面 ip access-group LAB-WEB in 套用。設備管理以支援平台的 SSHv2、login local 和 transport input ssh 設定。

#### 驗證

show ip access-lists、show ip interface、show port-security interface GigabitEthernet1/0/1、show ip ssh。

#### 故障排查

從封包的實際方向列出 src/dst/port。核對套用介面、ACL 順序、hit counter。使用 Console 檢查 VTY 認證與 ACL，避免鎖死。

#### 常見錯誤

把目的埠寫在來源匹配後面；忘記 implicit deny；在 uplink 不經設計就套 access Port Security；用弱密鑰紀錄當現行操作標準。

#### 實驗及文字推演

用 Console 保留回復途徑，測一個獲授權 SSH 與一個不符來源的 Lab 樣本。

LAB-FND-009；在獨立 Lab 驗證一個准許/拒絕樣本並核對 counters。

[LAB-FND-009](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-009)

#### 複習摘要

SSH 加密管理；VTY 配置本地或 AAA 認證及允許存取策略。依 Cisco 最新 IOS XE 版本和組織政策查支援金鑰長度與演算法，勿沿用舊最低值。

#### 相關 Topic ID

先修 OLD-083。前後相聯 OLD-083, OLD-085, NEW-010。

考綱對照 CCNA v1.1 2.8, 4.8, 5.3 / CCNA v2.0 4.1。

---

## OLD-085
### 【做題】ACL撰寫+Port Security配置題

階段 CCNA Foundation

#### 學習目標

練習先判別 ACL 與 Port Security 生效層。

#### 入門說明

Port Security 在接入埠限制來源 MAC。ACL 常在 L3 過濾特定 IP 流量。埠 err-disabled 時先查違規原因，別先修改 L3 ACL。

#### 技術為何存在

ACL 實作基本封包過濾，Port Security 約束接入埠可接受的來源 MAC，SSH 保護設備管理通訊。三者各有自己的套用位置。

#### 運作原理

Port Security 在接入埠限制來源 MAC。ACL 常在 L3 過濾特定 IP 流量。埠 err-disabled 時先查違規原因，別先修改 L3 ACL。

ACL 首個符合規則就決定動作，末尾有 implicit deny。Extended ACL 依來源、目的、協定及埠匹配。Switch Port Security 核對可接受的來源 MAC 數或清單。SSH 透過認證和加密建立管理連線。

#### 重要概念

standard/extended ACL、wildcard、in/out、sequence number、VTY、port-security violation、SSH host key。

#### 實務案例

只開放管理子網連到 Router 管理位址的 SSH。先留可用 Console，在 Lab 以允許和拒絕樣本核對 vty 和介面政策。

#### Cisco CLI／對應操作

ip access-list extended LAB-WEB；permit tcp 192.0.2.32 0.0.0.31 host 198.51.100.10 eq 443；由介面 ip access-group LAB-WEB in 套用。設備管理以支援平台的 SSHv2、login local 和 transport input ssh 設定。

#### 驗證

show ip access-lists、show ip interface、show port-security interface GigabitEthernet1/0/1、show ip ssh。

#### 故障排查

從封包的實際方向列出 src/dst/port。核對套用介面、ACL 順序、hit counter。使用 Console 檢查 VTY 認證與 ACL，避免鎖死。

#### 常見錯誤

把目的埠寫在來源匹配後面；忘記 implicit deny；在 uplink 不經設計就套 access Port Security；用弱密鑰紀錄當現行操作標準。

#### 實驗及文字推演

給一個 TCP 拒絕和一個 MAC 超額情境，各寫一組查證指令。

LAB-FND-009；在獨立 Lab 驗證一個准許/拒絕樣本並核對 counters。

[LAB-FND-009](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-009)

#### 複習摘要

Port Security 在接入埠限制來源 MAC。ACL 常在 L3 過濾特定 IP 流量。埠 err-disabled 時先查違規原因，別先修改 L3 ACL。

#### 相關 Topic ID

先修 OLD-084。前後相聯 OLD-084。

---

## OLD-086
### REST API基本概念

階段 CCNA Foundation

#### 學習目標

安排行為明確的 HTTP 請求。

#### 入門說明

REST 常搭配 HTTP，GET 讀取，POST 常建立或觸發，PUT 典型完整替換，PATCH 部分更新；實際含義查 API 文件。200/202/204 表不同階段。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

REST 常搭配 HTTP，GET 讀取，POST 常建立或觸發，PUT 典型完整替換，PATCH 部分更新；實際含義查 API 文件。200/202/204 表不同階段。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

REST、CRUD、HTTP、JSON object/array/boolean、YANG、northbound/southbound、idempotency、desired state。

#### 實務案例

以只讀 inventory 查交換器名和介面狀態。遇到 200 加空清單，確認篩選和分頁。遇到 401 查身份，403 查授權。

#### Cisco CLI／對應操作

curl --fail-with-body -sS https://example.test/inventory 是命令格式示例。實際操作可用本地 JSON 或官方 sandbox；生產 token 不放命令歷史與資料庫。

#### 驗證

核對 HTTP 回應碼、schema、必填欄與筆數；用 show running-config 或設備 operational state 做對照。

#### 故障排查

分開 DNS/TLS、auth、endpoint/method、payload、controller 到設備的工作狀態，最後查是否已套用。

#### 常見錯誤

把 HTTP 200 當已部署；把 JSON key 單引號／尾逗號當標準；把 API secret 寫入 GitHub。

#### 實驗及文字推演

從虛構 401、403、202 和空 200 判斷下一個查證。

LAB-ADV-008；以本機 JSON 校驗 parser，找出 type error、空結果和重複操作的差別。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

REST 常搭配 HTTP，GET 讀取，POST 常建立或觸發，PUT 典型完整替換，PATCH 部分更新；實際含義查 API 文件。200/202/204 表不同階段。

#### 相關 Topic ID

先修 OLD-005。前後相聯 OLD-005, OLD-087, OLD-090。

考綱對照 CCNA v1.1 6.5。

---

## OLD-087
### JSON/XML資料格式

階段 CCNA Foundation

#### 學習目標

診斷 JSON 或 XML 結構。

#### 入門說明

JSON object 的 key 用雙引號，array 有次序，boolean 為 true/false，不接受尾逗號。XML 以標記與 namespace 結構化。YAML 的縮排和型態亦要查 schema。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

JSON object 的 key 用雙引號，array 有次序，boolean 為 true/false，不接受尾逗號。XML 以標記與 namespace 結構化。YAML 的縮排和型態亦要查 schema。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

REST、CRUD、HTTP、JSON object/array/boolean、YANG、northbound/southbound、idempotency、desired state。

#### 實務案例

以只讀 inventory 查交換器名和介面狀態。遇到 200 加空清單，確認篩選和分頁。遇到 401 查身份，403 查授權。

#### Cisco CLI／對應操作

curl --fail-with-body -sS https://example.test/inventory 是命令格式示例。實際操作可用本地 JSON 或官方 sandbox；生產 token 不放命令歷史與資料庫。

#### 驗證

核對 HTTP 回應碼、schema、必填欄與筆數；用 show running-config 或設備 operational state 做對照。

#### 故障排查

分開 DNS/TLS、auth、endpoint/method、payload、controller 到設備的工作狀態，最後查是否已套用。

#### 常見錯誤

把 HTTP 200 當已部署；把 JSON key 單引號／尾逗號當標準；把 API secret 寫入 GitHub。

#### 實驗及文字推演

讓本機 JSON parser 檢查缺雙引號、尾逗號與型態錯誤。

LAB-ADV-008；以本機 JSON 校驗 parser，找出 type error、空結果和重複操作的差別。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

JSON object 的 key 用雙引號，array 有次序，boolean 為 true/false，不接受尾逗號。XML 以標記與 namespace 結構化。YAML 的縮排和型態亦要查 schema。

#### 相關 Topic ID

先修 OLD-086。前後相聯 OLD-086, OLD-088, OLD-090。

考綱對照 CCNA v1.1 6.7。

---

## OLD-088
### Meraki/Cisco DNA Center雲端管理概念

階段 CCNA Foundation

#### 學習目標

說明 Controller、雲端管理和 API 方向。

#### 入門說明

Northbound 常供應用使用，Southbound 管向設備。Catalyst Center 與 Meraki 產品的管理與平台位置依部署方式而異。控制與資料面亦須分開觀察。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

Northbound 常供應用使用，Southbound 管向設備。Catalyst Center 與 Meraki 產品的管理與平台位置依部署方式而異。控制與資料面亦須分開觀察。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

REST、CRUD、HTTP、JSON object/array/boolean、YANG、northbound/southbound、idempotency、desired state。

#### 實務案例

以只讀 inventory 查交換器名和介面狀態。遇到 200 加空清單，確認篩選和分頁。遇到 401 查身份，403 查授權。

#### Cisco CLI／對應操作

curl --fail-with-body -sS https://example.test/inventory 是命令格式示例。實際操作可用本地 JSON 或官方 sandbox；生產 token 不放命令歷史與資料庫。

#### 驗證

核對 HTTP 回應碼、schema、必填欄與筆數；用 show running-config 或設備 operational state 做對照。

#### 故障排查

分開 DNS/TLS、auth、endpoint/method、payload、controller 到設備的工作狀態，最後查是否已套用。

#### 常見錯誤

把 HTTP 200 當已部署；把 JSON key 單引號／尾逗號當標準；把 API secret 寫入 GitHub。

#### 實驗及文字推演

畫外部應用、控制器、AP/交換器，標兩個方向及各自故障證據。

LAB-ADV-008；以本機 JSON 校驗 parser，找出 type error、空結果和重複操作的差別。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

Northbound 常供應用使用，Southbound 管向設備。Catalyst Center 與 Meraki 產品的管理與平台位置依部署方式而異。控制與資料面亦須分開觀察。

#### 相關 Topic ID

先修 OLD-087。前後相聯 OLD-087, NEW-083, NEW-087。

考綱對照 CCNA v1.1 2.8。

---

## OLD-089
### 基礎Wireless(WLC/APs)

階段 CCNA Foundation

#### 學習目標

分辨 AP 起步、WLC 與 client 接入的角色。

#### 入門說明

Autonomous AP 自行配置。集中式 AP 通常經 CAPWAP 管理，轉送模式及 SSID 安全策略由架構和配置決定。

#### 技術為何存在

無線用電波共享媒介，AP 提供接入。WLC 或管理平台把多個 AP 的配置和狀態集中處理，協助一致安全政策與故障定位。

#### 運作原理

Autonomous AP 自行配置。集中式 AP 通常經 CAPWAP 管理，轉送模式及 SSID 安全策略由架構和配置決定。

Client 掃描後關聯並認證，之後才取得 IP 與 DNS。AP 和 WLC 的控制連線通常使用 CAPWAP。FlexConnect 的本地轉送和中央轉送視 WLAN policy 而定。

#### 重要概念

SSID、BSSID、RF channel、RSSI/SNR、interference、WPA2/WPA3、PSK/SAE、802.1X、CAPWAP。

#### 實務案例

若同個 AP 的多個 Client 同時掉線而鄰近 AP 正常，先查該 AP 的供電／上聯／控制器狀態。若只有一人有問題，查 client 與身份驗證。

#### Cisco CLI／對應操作

Catalyst 9800 的 WLAN、policy profile、policy tag 依版本和操作界面設定。沒有該平台時，用文字輸出判讀對應關係。

#### 驗證

show ap summary、show wireless client summary、show wireless client mac-address <MAC> detail（Catalyst 9800 支援時）。

#### 故障排查

按 RF 掃描、關聯、認證、IP 分配、DNS、服務分層。比對正常 AP 與故障 AP 的 channel、SNR 和 policy。

#### 常見錯誤

把低 RSSI 當唯一原因；把 SSID 連上當 DHCP 成功；把 2.4 GHz 頻道清單視為所有地區都相同。

#### 實驗及文字推演

追蹤 Client BSSID、AP join、WLAN policy 的順序。

文字 Lab：模擬 Client 已 Associated 但無 IP，列出 AP policy、access VLAN 和 DHCP 檢查證據。

#### 複習摘要

Autonomous AP 自行配置。集中式 AP 通常經 CAPWAP 管理，轉送模式及 SSID 安全策略由架構和配置決定。

#### 相關 Topic ID

先修 OLD-025。前後相聯 OLD-025, NEW-007, NEW-080。

考綱對照 CCNA v1.1 2.6, 2.7, 2.9。

---

## OLD-090
### 【做題】JSON格式判斷+API概念題

階段 CCNA Foundation

#### 學習目標

用兩道原創小練習檢查 JSON 與 API。

#### 入門說明

API 文檔定義用途與資料。JSON 格式通過 parsing 仍可缺必需欄位，HTTP 成功也可能要跟讀 task 結果。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

API 文檔定義用途與資料。JSON 格式通過 parsing 仍可缺必需欄位，HTTP 成功也可能要跟讀 task 結果。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

REST、CRUD、HTTP、JSON object/array/boolean、YANG、northbound/southbound、idempotency、desired state。

#### 實務案例

以只讀 inventory 查交換器名和介面狀態。遇到 200 加空清單，確認篩選和分頁。遇到 401 查身份，403 查授權。

#### Cisco CLI／對應操作

curl --fail-with-body -sS https://example.test/inventory 是命令格式示例。實際操作可用本地 JSON 或官方 sandbox；生產 token 不放命令歷史與資料庫。

#### 驗證

核對 HTTP 回應碼、schema、必填欄與筆數；用 show running-config 或設備 operational state 做對照。

#### 故障排查

分開 DNS/TLS、auth、endpoint/method、payload、controller 到設備的工作狀態，最後查是否已套用。

#### 常見錯誤

把 HTTP 200 當已部署；把 JSON key 單引號／尾逗號當標準；把 API secret 寫入 GitHub。

#### 實驗及文字推演

校驗一份帶尾逗號的 inventory，寫一個 GET 後需驗證的欄位。

LAB-ADV-008；以本機 JSON 校驗 parser，找出 type error、空結果和重複操作的差別。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

API 文檔定義用途與資料。JSON 格式通過 parsing 仍可缺必需欄位，HTTP 成功也可能要跟讀 task 結果。

#### 相關 Topic ID

先修 OLD-086, OLD-087。前後相聯 OLD-086, OLD-087。
