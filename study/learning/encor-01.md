# ENCOR 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-013
### Enterprise campus architecture

階段 ENCOR

#### 學習目標

按規模與故障域選 Campus 架構。

#### 入門說明

Access 接端點，Distribution 是聚合與策略／路由邊界，Core 主要提供快速骨幹。兩層可在同一層合併功能。Fabric 可以把角色拆成 Edge、Border、Control Plane。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

Access 接端點，Distribution 是聚合與策略／路由邊界，Core 主要提供快速骨幹。兩層可在同一層合併功能。Fabric 可以把角色拆成 Edge、Border、Control Plane。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

Collapsed core、三層架構、IP ECMP、Capacity Planning、東西向、超額訂用。

#### 實務案例

一棟樓兩個機房可選 Collapsed Core；跨園區高流量時比較 Dedicated Core，記跨域流量、連線冗餘與容錯容量。

#### Cisco CLI／對應操作

使用 show cdp neighbors、show interfaces status、show ip route 核對現況，架構圖本身不用 CLI 設定。

#### 驗證

量化 95th percentile、N−1 上聯容量及 L2/L3 界線。

#### 故障排查

遇到壅塞先比一條鏈路失效前後介面使用率，避免只換高規格設備。

#### 常見錯誤

將三層名稱等同購買三台設備；只看平時平均速率。

#### 實驗及文字推演

用兩個 access block、兩個 distribution 和骨幹比較 N−1 狀態。

#### 複習摘要

用服務量、容量及故障域選結構。

#### 相關 Topic ID

先修 OLD-019, NEW-079。前後相聯 OLD-019, NEW-079, NEW-014, NEW-016。

考綱對照 ENCOR v1.2 1.1, 1.1.a, 1.1.b。

---

## NEW-014
### High availability and resiliency

階段 ENCOR

#### 學習目標

區分系統、鏈路、Gateway 與控制器的高可用。

#### 入門說明

HA 可在多層實作。SSO 保留支援協定的狀態並在主備間切換，FHRP 提供預設閘道備援，鏈路冗餘及路由收斂處理下一跳。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

HA 可在多層實作。SSO 保留支援協定的狀態並在主備間切換，FHRP 提供預設閘道備援，鏈路冗餘及路由收斂處理下一跳。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

SSO、NSF、FHRP、ECMP、MTTR、N−1、共同故障域、回復時間。

#### 實務案例

雙 Router 共用同個電力或 uplink，電力故障仍會同時失去兩條路。

#### Cisco CLI／對應操作

依平台查 show redundancy states、show standby brief 和 show ip route。SSO/NSF 要按實際雙 Supervisor 支援配置。

#### 驗證

先記穩定 state 與流量，再模擬單故障測丟包時間與回程，查看相關 log。

#### 故障排查

mark 故障的時間、狀態變化及資料平面真正恢復時間。

#### 常見錯誤

只做物理冗餘，忽略共享服務；誤以為所有協定切換都是無中斷。

#### 實驗及文字推演

文字演練：一台 Switch reboot、上聯斷線、DHCP 服務失效，分別設計責任與查核。

#### 複習摘要

冗餘要保護實際服務路徑及共享依賴。

#### 相關 Topic ID

先修 NEW-013, NEW-006。前後相聯 NEW-013, NEW-006, NEW-071。

考綱對照 ENCOR v1.2 1.1, 1.1.a, 1.1.b。

---

## NEW-015
### Wireless deployment and roaming

階段 ENCOR

#### 學習目標

分辨中央、分支接入與 client roaming。

#### 入門說明

Client 常依 RSSI、重傳和 roaming policy 自行選 AP。802.11k/v 提供資訊及建議，802.11r 縮短支援情況下的轉移認證。L2/L3 roaming 和資料錨點依系統。

#### 技術為何存在

無線用電波共享媒介，AP 提供接入。WLC 或管理平台把多個 AP 的配置和狀態集中處理，協助一致安全政策與故障定位。

#### 運作原理

Client 常依 RSSI、重傳和 roaming policy 自行選 AP。802.11k/v 提供資訊及建議，802.11r 縮短支援情況下的轉移認證。L2/L3 roaming 和資料錨點依系統。

Client 掃描後關聯並認證，之後才取得 IP 與 DNS。AP 和 WLC 的控制連線通常使用 CAPWAP。FlexConnect 的本地轉送和中央轉送視 WLAN policy 而定。

#### 重要概念

Mobility、roam、BSSID、Fast Transition、FlexConnect、RRM。

#### 實務案例

語音通話在走廊掉線時，比較前後 AP 的 BSSID、認證與 IP 位址，而非只查強度。

#### Cisco CLI／對應操作

對 Catalyst 9800 應按版本配置相容 WLAN 和 policy；show wireless client mac-address <MAC> detail。

#### 驗證

查 roam 時間、驗證延遲、client/AP 日誌及 SNR。

#### 故障排查

連續取樣疊合 AP 覆蓋、頻道、認證和網絡條件。

#### 常見錯誤

假設 AP 永遠主導 roaming；在不相容 client 群組一律開快速切換。

#### 實驗及文字推演

文字案例：從 AP1 到 AP2 BSSID 改了但 VLAN IP 未改，列出須觀察的三項語音證據。

#### 複習摘要

Roam 是 client、RF、政策和移動資料路徑共同的結果。

#### 相關 Topic ID

先修 OLD-089, NEW-007。前後相聯 OLD-089, NEW-007。

---

## NEW-016
### SD-WAN architecture

階段 ENCOR

#### 學習目標

畫出 Catalyst SD-WAN 的元件、資料與控制。

#### 入門說明

Manager 負責管理；Controller 交換 OMP 等控制資訊；Validator 協助安全地加入 fabric；WAN Edge 建 data-plane tunnels。各角色舊命名 vManage/vSmart/vBond 仍見於文件。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

Manager 負責管理；Controller 交換 OMP 等控制資訊；Validator 協助安全地加入 fabric；WAN Edge 建 data-plane tunnels。各角色舊命名 vManage/vSmart/vBond 仍見於文件。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

OMP、TLOC、BFD、transport VPN、service VPN、control policy、data policy。

#### 實務案例

兩個分部用 Internet 和 MPLS，在符合 jitter 策略的傳輸上送話音流量。

#### Cisco CLI／對應操作

Cisco IOS XE SD-WAN 操作可查 show sdwan control connections、show sdwan omp peers、show sdwan bfd sessions。由 Manager 經審核變更 template/policy。

#### 驗證

核對 WAN transport、控制會話、預期 OMP prefix/TLOC、BFD 及 client traffic。

#### 故障排查

先查認證與 Transport 可達，再看 OMP 和資料 tunnel，最後比對 Policy。

#### 常見錯誤

把 Manager 當逐封包轉送點；以控制 up 推定 overlay service 正常。

#### 實驗及文字推演

給一份模擬 Control up/BFD down 的分部情境，列出最先需要的三個欄位。

#### 複習摘要

部署、上線、路由控制和封包轉送分角色驗證。

#### 相關 Topic ID

先修 NEW-013, OLD-067。前後相聯 NEW-013, OLD-067。

考綱對照 ENCOR v1.2 1.2, 1.2.a, 1.2.b。

---

## NEW-017
### SD-Access fabric architecture

階段 ENCOR

#### 學習目標

描述 Cisco SD-Access 控制、資料及策略平面。

#### 入門說明

Fabric Edge 接用戶端，Control Plane 參與 EID/RLOC mapping，Border 銜接外部領域。VXLAN 承載資料，TrustSec/SGT 支援群組策略。傳統非 Fabric 網段需清楚的邊界互通。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

Fabric Edge 接用戶端，Control Plane 參與 EID/RLOC mapping，Border 銜接外部領域。VXLAN 承載資料，TrustSec/SGT 支援群組策略。傳統非 Fabric 網段需清楚的邊界互通。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

LISP、VXLAN、SGT、Fabric Edge、Border、Control Plane、Transit。

#### 實務案例

現有老舊樓宇需接 Fabric，記 underlay 路由及上層 VRF/SGT 政策如何併接。

#### Cisco CLI／對應操作

以 Catalyst Center 工作流安排 Fabric 角色、邊界和 IP pools；裝置讀回按平台查看 show lisp session 與 show ip route。

#### 驗證

驗 endpoint 註冊、Border 前綴、VN/SGT 對應和 policy。

#### 故障排查

依 admission、mapping、封裝、Border reachability、授權及回程定位。

#### 常見錯誤

把 VXLAN 等同使用者授權；遷移時不規劃 Border 與 Legacy 的生命週期。

#### 實驗及文字推演

用文字標記從 client 到外站 HTTP 請求的控制資料與封包路徑。

#### 複習摘要

映射、封裝和群組授權是三個獨立行為。

#### 相關 Topic ID

先修 NEW-013, OLD-027。前後相聯 NEW-013, OLD-027, NEW-085。

考綱對照 CCNA v1.1 6.3, 6.3.a, 6.3.b / ENCOR v1.2 1.3, 1.3.a, 1.3.b。

---

## NEW-018
### VRF / VRF-Lite

階段 ENCOR

#### 學習目標

用 VRF-Lite 隔離同一 Router 上的路由表。

#### 入門說明

每個 VRF 有獨立 RIB/FIB，入埠屬於哪個 VRF 決定 packet 查哪張表。不同租戶可用相同前綴。VRF-Lite 不需要 MPLS core。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

每個 VRF 有獨立 RIB/FIB，入埠屬於哪個 VRF 決定 packet 查哪張表。不同租戶可用相同前綴。VRF-Lite 不需要 MPLS core。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

VRF、Global table、address-family、接口 VRF、overlapping prefixes。

#### 實務案例

監控網及租戶網同用 192.0.2.0/24，應區分路由與訪問管理政策。

#### Cisco CLI／對應操作

vrf definition RED 內啟用 address-family ipv4；接口 vrf forwarding RED，之後再配置 ip address。

#### 驗證

show vrf、show ip route vrf RED、ping vrf RED <IP>。

#### 故障排查

先檢 ingress 的 VRF，再比對等地址在兩張表的路由和 next-hop。

#### 常見錯誤

先配置 IP 再套 vrf forwarding 導致 IP 被移除；用 global ping 判定租戶失效。

#### 實驗及文字推演

LAB-ADV-004。兩個 VRF 用同一 Prefix，證明只在各自表查找。

[LAB-ADV-004](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-004)

#### 複習摘要

VRF 由入埠或服務上下文選表。

#### 相關 Topic ID

先修 OLD-067。前後相聯 OLD-067, NEW-019, NEW-060。

考綱對照 CCNA v1.1 1.12 / ENCOR v1.2 2.2, 2.2.a, 2.2.b。

---

## NEW-019
### GRE tunneling

階段 ENCOR

#### 學習目標

區別 GRE 的 tunnel endpoints 及內部 IP。

#### 入門說明

GRE 將原封包包在外層 IP/GRE 標頭。Tunnel Source/Destination 用 Underlay，Tunnel 介面 IP 屬 overlay。一致的目的和路由必須可達。

#### 技術為何存在

VPN 將隔離或加密通訊放在共用底層上，便於連接站點或租戶。

#### 運作原理

GRE 將原封包包在外層 IP/GRE 標頭。Tunnel Source/Destination 用 Underlay，Tunnel 介面 IP 屬 overlay。一致的目的和路由必須可達。

Underlay 提供 Tunnel endpoint 可達性。Overlay 透過封裝承載內部路由。使用 IPsec 時，IKE 的身份和演算法協商成功後，ESP SA 的加解密資料及 counters 才是數據平面的證據。

#### 重要概念

封裝開銷、point-to-point GRE、Overlay IP、遞迴路由、IPsec。

#### 實務案例

兩區透過 GRE 交換測試 routing traffic，underlay 不必直接知道所有私網。

#### Cisco CLI／對應操作

interface Tunnel0；ip address 203.0.113.1 255.255.255.252；tunnel source GigabitEthernet0/0；tunnel destination 192.0.2.2。

#### 驗證

show interfaces Tunnel0、show ip route <underlay-peer>、從 tunnel IPv4 ping overlay peer。

#### 故障排查

查遠端地址是否指向實體出口，勿讓 Tunnel Destination 的路由透過 Tunnel 自身遞迴。

#### 常見錯誤

把 GRE 當安全加密；內外 IP 概念混淆；缺回程或 MTU 證據。

#### 實驗及文字推演

LAB-ADV-005 中比較未加密 GRE 和 IPsec VTI 的證據。

[LAB-ADV-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-005)

#### 複習摘要

Tunnel 的控制與資料依賴 Underlay 以及獨立的內部路由。

#### 相關 Topic ID

先修 OLD-066, NEW-018。前後相聯 OLD-066, NEW-018, NEW-063, NEW-062。

考綱對照 ENCOR v1.2 2.2, 2.2.a, 2.2.b。

---

## NEW-020
### Virtual machines and network devices

階段 ENCOR

#### 學習目標

分辨 VM、容器、Hypervisor 與 vSwitch。

#### 入門說明

Type 1 Hypervisor 直接管理硬體資源，Type 2 於 Host OS 上。VM 有 guest OS；容器通常共享核心。Virtual Switch 可做 VLAN 和 MAC 轉送。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

Type 1 Hypervisor 直接管理硬體資源，Type 2 於 Host OS 上。VM 有 guest OS；容器通常共享核心。Virtual Switch 可做 VLAN 和 MAC 轉送。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

Hypervisor、vNIC、vSwitch、port group、VLAN tagging、bridged/NAT。

#### 實務案例

Mac 開 Lab VM 後 ping 不通，先查 vNIC 模式、VLAN 與實體 uplink 是否允許；Host 可通不保證 Guest 可通。

#### Cisco CLI／對應操作

設備端 show interfaces switchport、show mac address-table，Hypervisor 依版本查看 vNIC/port group。

#### 驗證

比對 Guest IP、vSwitch 設計及上聯要的 VLAN 標記。

#### 故障排查

先本機接入，再查虛擬交換器、NIC、Switch 口與 L3。

#### 常見錯誤

把容器視作 VM；假設 x86 IOS 映像可用 Apple Silicon 原生跑。

#### 實驗及文字推演

畫 Host 上兩台 VM 到交換器的 frame tag 與 IP 轉送。

#### 複習摘要

將 Guest、vSwitch、實體 Uplink 的故障域分開。

#### 相關 Topic ID

先修 NEW-078。前後相聯 NEW-078。

考綱對照 CCNA v1.1 1.12 / CCNA v2.0 1.2 / ENCOR v1.2 2.1, 2.1.a, 2.1.b, 2.1.c。

---

## NEW-021
### Overlay and underlay concepts

階段 ENCOR

#### 學習目標

畫出 overlay 與 underlay 的封包欄位。

#### 入門說明

Underlay 負責基礎 IP reachability 和 ECMP；Overlay 將租戶資料封裝，控制平面決定各租戶目標的 tunnel endpoint。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

Underlay 負責基礎 IP reachability 和 ECMP；Overlay 將租戶資料封裝，控制平面決定各租戶目標的 tunnel endpoint。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

Inner/outer headers、MTU、state of overlay、VRF、VXLAN、GRE。

#### 實務案例

每個 Underlay 路徑都能 ping 小封包但 Overlay 大封包失效時查 MTU 與隧道開銷。

#### Cisco CLI／對應操作

用 show ip route 對照 Underlay next-hop；以不同 vNIC／tunnel endpoints 檢查 Edge 第一次查表。

#### 驗證

分別驗證外層 IP、隧道狀態、內層 MAC 或 IP 和回程。

#### 故障排查

按底層可達、封裝參數、租戶路由、策略與 scope 縮小範圍。

#### 常見錯誤

將兩層 IP/掩碼混在同一路由表，忽略 Underlay 可能變路徑。

#### 實驗及文字推演

用兩個 Overlay Tenant 畫相同內部地址如何送到不同 VNI。

#### 複習摘要

Underlay 運送外層，Overlay 連接內部服務。

#### 相關 Topic ID

先修 NEW-013。前後相聯 NEW-013, NEW-085。

考綱對照 CCNA v1.1 6.3, 6.3.a, 6.3.b。

---

## NEW-022
### Advanced VLAN trunking and EtherChannel

階段 ENCOR

#### 學習目標

分析 Trunk 或 Port-channel 的故障狀態。

#### 入門說明

靜態 Trunk 與 DTP 動態協商依對端策略。LACP/PAgP 或靜態通道需成員屬性相容，公共 Trunk 對齊。

#### 技術為何存在

EtherChannel 把多條實體 Link 組成一個邏輯 Port-channel。LACP 確認對端及成員。CDP/LLDP 提供鄰居裝置與埠識別。

#### 運作原理

靜態 Trunk 與 DTP 動態協商依對端策略。LACP/PAgP 或靜態通道需成員屬性相容，公共 Trunk 對齊。

LACP active 主動協商，passive 回應；兩側均 passive 不會發起協商。Port-channel 從可用成員以雜湊挑選路徑，單個 flow 通常不會累加多條鏈路的速度。CDP/LLDP 通告只在相鄰設備間有意義。

#### 重要概念

DTP auto/desirable、nonegotiate、L2/L3 EtherChannel、suspended、Native/Allowed。

#### 實務案例

維護加一灣 VLAN 後只部分成員正常，應確認 port-channel 邏輯設定及各成員符合條件。

#### Cisco CLI／對應操作

show interfaces trunk、show interfaces switchport、show etherchannel summary、show lacp neighbor。配置使用支援平台的 channel-group 及 port-channel。

#### 驗證

逐 VLAN 驗 in-use topology、LACP partner、suspended 個別口與連線上實際 flow。

#### 故障排查

先見物理 Link/配置，查兩端 mode，再看聚合、Allowed、STP 及資料。

#### 常見錯誤

混搭 Layer 2/3 口；僅修改成員中的一口；初裝就允許所有 VLAN。

#### 實驗及文字推演

LAB-FND-006，含成員與兩端 Trunk Policy 對照。

[LAB-FND-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-006)

#### 複習摘要

先查 bundle，後查 trunk 每 VLAN 是否可轉送。

#### 相關 Topic ID

先修 OLD-027, OLD-035。前後相聯 OLD-027, OLD-035。

考綱對照 CCNA v1.1 2.4 / CCNA v2.0 2.1, 2.1.a, 2.1.b, 2.1.c, 2.1.d, 2.2, 2.2.a, 2.2.b, 2.2.c, 2.2.d, 2.2.e / ENCOR v1.2 3.1, 3.1.a, 3.1.b。

---

## NEW-023
### RSTP / MST / STP tuning

階段 ENCOR

#### 學習目標

對照 Rapid PVST+ 和 MST 的根與收斂。

#### 入門說明

RSTP 角色與 States 分開。MST 讓共享區域映射多 VLAN 至實例。跨區域由 CIST 協調；區域參數不一致會形成邊界。

#### 技術為何存在

冗餘 Layer 2 路徑避免單線故障，STP 防止同時出現邏輯迴圈，使廣播與未知單播不會無限繞送。

#### 運作原理

RSTP 角色與 States 分開。MST 讓共享區域映射多 VLAN 至實例。跨區域由 CIST 協調；區域參數不一致會形成邊界。

交換器交換 BPDU。以最低 Bridge ID 選 Root，先比 priority 及 system ID，再比 MAC。各非 Root Bridge 選往 Root 的最佳 Root Port，每個 segment 選 Designated Port。RSTP 在適當連線中用更快的角色協商。

#### 重要概念

MST region name/revision/VLAN map、CIST、Rapid PVST+、Root/Loop/BPDU Guard。

#### 實務案例

併購交換器有冗餘且錯誤成為根，先確認區域及現行 Root。

#### Cisco CLI／對應操作

支援 IOS XE 用 spanning-tree mst configuration，接著 name、revision、instance 1 vlan 42。變更 mode 需 Lab 或已批准維護窗口。

#### 驗證

show spanning-tree mst configuration、show spanning-tree mst、show spanning-tree inconsistentports。

#### 故障排查

確認 region/instance、root/角色、BPDU 來源、guard 與通道狀態。

#### 常見錯誤

把所有 VLAN 預期根綁定同一設備；忽略 MST 映射版本不一致。

#### 實驗及文字推演

由兩個 VLAN 的 Rapid PVST+ 模擬切到單 MST instance，寫出基線與重驗項。

#### 複習摘要

MST 的映射改變實例範圍，Root 選舉仍需驗證。

#### 相關 Topic ID

先修 OLD-049。前後相聯 OLD-049, NEW-071。

考綱對照 CCNA v1.1 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / CCNA v2.0 2.5, 2.5.a, 2.5.b, 2.5.c, 2.5.d / ENCOR v1.2 3.1, 3.1.c。

---

## NEW-024
### OSPFv2 multi-area

階段 ENCOR

#### 學習目標

建立正常 Area 0/10 並驗證 ABR 與 O IA。

#### 入門說明

ABR 連多個 Area，通常透過骨幹交換 Inter-area reachability。支援的 summary/filter 在 ABR 邊界作決策。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

ABR 連多個 Area，通常透過骨幹交換 Inter-area reachability。支援的 summary/filter 在 ABR 邊界作決策。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

ABR、ASBR、Area 0、Type 3、O IA、area range、鄰接。

#### 實務案例

兩棟樓有獨立 Area，中間 Campus backbone 承載跨區路由。

#### Cisco CLI／對應操作

使用 router ospf 10、各本地介面的 network/wildcard area；ABR 的正常 Area 可配置 area 10 range <prefix> <mask>。

#### 驗證

show ip ospf neighbor、show ip ospf database summary、show ip route ospf。

#### 故障排查

確認兩邊 Area 接上骨幹、ABR 有明細再核對 Summary 和 filters。

#### 常見錯誤

在內部非 ABR 下 area range 背後期待跨 Area 生效；將 O IA 判成外部路由。

#### 實驗及文字推演

LAB-ENCOR-001，含正常與故障證據。

[LAB-ENCOR-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

維護 Area 連續性，從 ABR 和相應 LSDB 驗證。

#### 相關 Topic ID

先修 OLD-076。前後相聯 OLD-076, NEW-025, NEW-029。

考綱對照 ENCOR v1.2 3.2, 3.2.a, 3.2.b。

---

## NEW-025
### OSPFv3 fundamentals

階段 ENCOR

#### 學習目標

跨 OSPFv2/v3 對照 Address Family、Router ID 和 LSA。

#### 入門說明

OSPFv3 以 link-local 互通，運作按介面與 Instance/AF。AF 模式可依平台支援 IPv4 和 IPv6。Prefix 與鏈路資訊分配有異於 v2。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

OSPFv3 以 link-local 互通，運作按介面與 Instance/AF。AF 模式可依平台支援 IPv4 和 IPv6。Prefix 與鏈路資訊分配有異於 v2。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

router ospfv3、address-family、Link-LSA、Intra-Area-Prefix-LSA、32-bit RID。

#### 實務案例

設備有 IPv6 Link-local，但某 AF 未啟用，可能看到鄰居或路由狀態與另一 AF 不同。

#### Cisco CLI／對應操作

IPv6 單區參照 NEW-101；在支援 IOS XE 用 router ospfv3 10、address-family ipv6 unicast、router-id 1.1.1.1，介面 ospfv3 10 ipv6 area 0。

#### 驗證

show ospfv3 neighbor、show ospfv3 interface、show ipv6 route ospf。

#### 故障排查

先對照 AF、Area、Instance 和 interface link-local，再查 MTU 和 LSDB。

#### 常見錯誤

以為 Router ID 必須是 IPv6；將舊 ipv6 ospf 語法一律套到新 AF/VRF。

#### 實驗及文字推演

以兩 Router IPv6 實作比較 v2、v3 路由來源和 show 輸出。

#### 複習摘要

v3 保留 Link-State 邏輯，按 Link 和 AF 啟用。

#### 相關 Topic ID

先修 NEW-024, NEW-001。前後相聯 NEW-024, NEW-001, NEW-051, NEW-059。

考綱對照 ENCOR v1.2 3.2, 3.2.b。

---

## NEW-026
### EIGRP concepts and operations

階段 ENCOR

#### 學習目標

說明 EIGRP 與 OSPF 邏輯的差別。

#### 入門說明

EIGRP 交換到目的距離，由 DUAL 保持無迴圈轉送。鄰居的 RD 小於本地可行距離 FD 時，可作 feasible successor。無合適候補可能觸發 Query。OSPF 使用 LSDB 和 SPF。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

EIGRP 交換到目的距離，由 DUAL 保持無迴圈轉送。鄰居的 RD 小於本地可行距離 FD 時，可作 feasible successor。無合適候補可能觸發 Query。OSPF 使用 LSDB 和 SPF。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

Successor、Feasible Successor、FD/RD、K-values、DUAL、stub。

#### 實務案例

分部接入只有單一路徑時，stub 可調整 Query 範圍。Metric 常見基於最小頻寬和累計 delay。

#### Cisco CLI／對應操作

在 Lab Classic IPv4 設 router eigrp 100、network 192.0.2.0 0.0.0.3，兩端 AS 一致。Named Mode 的 AF/VRF 語法按版本。

#### 驗證

show ip eigrp neighbors、show ip eigrp topology、show ip route eigrp。

#### 故障排查

比對 AS、AF、K-values、認證，再查 FD/RD、Query、RIB。

#### 常見錯誤

把 EIGRP 當 Link-state；把 RD 等同完整經鄰居的本地總成本。

#### 實驗及文字推演

紙上給鄰居 RD 15/35 及 FD 30，說明哪個滿足可行性條件。

#### 複習摘要

DUAL 比距離並保證可行性，不是單靠最低看到的數字。

#### 相關 Topic ID

先修 OLD-074, OLD-071。前後相聯 OLD-074, OLD-071, NEW-029, NEW-053。

考綱對照 ENCOR v1.2 3.2, 3.2.a / ENARSI v1.1 1.9, 1.9.a, 1.9.b, 1.9.c, 1.9.d, 1.9.e, 1.9.f。

---

## NEW-027
### eBGP and iBGP fundamentals

階段 ENCOR

#### 學習目標

建立並對照直接相鄰 eBGP 和 iBGP。

#### 入門說明

BGP 透過 TCP 179 交換帶屬性的 Reachability。不同 AS 為 eBGP，同 AS 為 iBGP。iBGP 為防迴圈一般不重新宣告 iBGP 學到的路由給其他 iBGP peer，Route Reflector 是特定方案。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

BGP 透過 TCP 179 交換帶屬性的 Reachability。不同 AS 為 eBGP，同 AS 為 iBGP。iBGP 為防迴圈一般不重新宣告 iBGP 學到的路由給其他 iBGP peer，Route Reflector 是特定方案。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

AS、TCP 179、Neighbor FSM、AF、next hop、network statement、Established。

#### 實務案例

連到兩個服務商時在邊界限制公告，避免不小心傳給外部內部前綴。

#### Cisco CLI／對應操作

router bgp 65001；neighbor 192.0.2.2 remote-as 65002；address-family ipv4 unicast 內 neighbor 192.0.2.2 activate（配置模式適用時）。

#### 驗證

show bgp ipv4 unicast summary、show bgp ipv4 unicast <prefix>、show ip route。

#### 故障排查

先查 IP/TCP、remote AS、source/TTL、AF、update policy 及 Next-hop 的可達性。

#### 常見錯誤

Seeing Established 當已交換全部前綴；用 network 宣告 RIB 沒有 exact route。

#### 實驗及文字推演

LAB-ADV-002 基於兩個 private AS 與 Loopback。

[LAB-ADV-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-002)

#### 複習摘要

BGP 鄰居建立、AF/政策、前綴與資料平面逐層查。

#### 相關 Topic ID

先修 OLD-074。前後相聯 OLD-074, NEW-028, NEW-061。

考綱對照 ENCOR v1.2 3.2, 3.2.c / ENARSI v1.1 1.11, 1.11.a, 1.11.b, 1.11.c, 1.11.d, 1.11.e。
