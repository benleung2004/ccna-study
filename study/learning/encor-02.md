# ENCOR 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-028
### BGP path selection

階段 ENCOR

#### 學習目標

按 IOS XE BGP Path Selection 比較候選。

#### 入門說明

BGP 先判可用 next hop，再按平台 Best Path 排序，常見早期比較 Weight、Local Preference、局部起源、AS_PATH、Origin、MED 等。MED 一般限在可比較的鄰居來源條件下才比較。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

BGP 先判可用 next hop，再按平台 Best Path 排序，常見早期比較 Weight、Local Preference、局部起源、AS_PATH、Origin、MED 等。MED 一般限在可比較的鄰居來源條件下才比較。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

Weight、本地 BGP Policy、Local Preference、AS_PATH、Origin、MED、eBGP/iBGP。

#### 實務案例

兩 ISP 接 Internet，對出口偏好用 Local Preference；入口影響可能使用對端支援的策略，不能給出保證。

#### Cisco CLI／對應操作

安全 Lab 中用 neighbor ... route-map NAME in，再用 route-map NAME permit 10 和 set local-preference 200。

#### 驗證

show bgp ipv4 unicast <prefix>、show ip route、比較 Best path 標示與下一跳。

#### 故障排查

先排除無效候選，逐比較欄位，不直接只看 AS_PATH。

#### 常見錯誤

把 local pref 向別 AS 廣播；沒有 next-hop reachability 仍以 Weight 優先。

#### 實驗及文字推演

LAB-ADV-002 擴充兩條宣告，人工標示比較先後。

[LAB-ADV-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-002)

#### 複習摘要

先判有效然後才比較 BGP 屬性與系統 RIB 選擇。

#### 相關 Topic ID

先修 NEW-027。前後相聯 NEW-027, NEW-054。

考綱對照 ENCOR v1.2 3.2, 3.2.c。

---

## NEW-029
### Route redistribution and filtering

階段 ENCOR

#### 學習目標

只重分佈批准的 Prefix，加 tag 和必要 seed metric。

#### 入門說明

重分佈看來源 RIB，有效路由被轉成目標協定的類型及 Metric。跨邊界再回灌可能使較不理想的 route 被選用。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

重分佈看來源 RIB，有效路由被轉成目標協定的類型及 Metric。跨邊界再回灌可能使較不理想的 route 被選用。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

ASBR、Seed Metric、subnets、OSPF E1/E2、route-map、tag。

#### 實務案例

搬遷區域時只允許指定測試網段從舊 EIGRP 進新 OSPF，監控外部 LSDB。

#### Cisco CLI／對應操作

router ospf 10；redistribute eigrp 100 subnets route-map EIGRP-TO-OSPF。只在 route-map 先設精確 Prefix 條件。

#### 驗證

show ip protocols、show ip ospf database external、show ip route、show route-map。

#### 故障排查

先查被重分佈前綴的來源和 Prefix 長度，目標查 Type、Tag、安裝和回程。

#### 常見錯誤

使用無篩選的雙向重分佈；忽略來源協定走錯路後即將該路再分佈。

#### 實驗及文字推演

LAB-ADV-003，觀察白名單與非白名單。

[LAB-ADV-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-003)

#### 複習摘要

有意引入、可辨來源、避免回流。

#### 相關 Topic ID

先修 NEW-024, NEW-026。前後相聯 NEW-024, NEW-026, NEW-056, NEW-093。

考綱對照 ENARSI v1.1 1.3, 1.4。

---

## NEW-030
### HSRP / VRRP / GLBP

階段 ENCOR

#### 學習目標

比較 HSRP、VRRP 和 GLBP。

#### 入門說明

HSRP/VRRP 提供虛擬閘道的主備；GLBP 設計可讓多個 Forwarder 使用不同虛擬 MAC 分擔用戶。追蹤影響優先度，Preempt 控制高優先是否取回角色。

#### 技術為何存在

FHRP 減少端點需手動更改 Default Gateway 的情況，維持單一可用的虛擬閘道。

#### 運作原理

HSRP/VRRP 提供虛擬閘道的主備；GLBP 設計可讓多個 Forwarder 使用不同虛擬 MAC 分擔用戶。追蹤影響優先度，Preempt 控制高優先是否取回角色。

候選裝置交換同 group 的狀態，主用負責虛擬 IP/MAC。適用的追蹤項目可調整優先度。切換須同時滿足 VLAN、上游、鄰居快取與回程。

#### 重要概念

Active/Standby、Master/Backup、AVG/AVF、Virtual IP/MAC、Priority、Tracking。

#### 實務案例

輪替維護時驗證實體 SVI 已復原未必等同虛擬 Gateway 角色復原。

#### Cisco CLI／對應操作

用平台支援的 standby 42 ip 192.0.2.1、standby 42 priority 110 及 standby 42 preempt。VRRP/GLBP 語法按機型。

#### 驗證

show standby brief、show vrrp brief、show glbp brief（支援時）及 Client ARP。

#### 故障排查

比對同 VLAN/version/group/virtual IP，驗 single Active 與可達上游。

#### 常見錯誤

兩台共用相同實體 IP；未設 track 以為主上聯一定故障切換。

#### 實驗及文字推演

推演主路徑中斷而 LAN 仍 Up 時哪個備援條件應觸發。

#### 複習摘要

區分 Gateway 備援、上聯健康與流量分配。

#### 相關 Topic ID

先修 NEW-006。前後相聯 NEW-006, NEW-071。

考綱對照 CCNA v2.0 3.4 / ENCOR v1.2 1.1, 1.1.a, 1.1.b, 3.3, 3.3.c。

---

## NEW-031
### Multicast fundamentals

階段 ENCOR

#### 學習目標

讀 IGMP membership、PIM tree 和 RPF。

#### 入門說明

IGMP 問本地 Receiver 想接的 Group，PIM 在 Router 間建樹。SM ASM 常用 RP 路徑，SSM 依 (S,G)，接收端通常需 IGMPv3 source-specific membership。RPF 查來源或共享樹相關根的正確 ingress。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

IGMP 問本地 Receiver 想接的 Group，PIM 在 Router 間建樹。SM ASM 常用 RP 路徑，SSM 依 (S,G)，接收端通常需 IGMPv3 source-specific membership。RPF 查來源或共享樹相關根的正確 ingress。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

IGMPv2/v3、(*,G)、(S,G)、PIM SM、RP、RPF、SSM。

#### 實務案例

兩個機櫃中只有一個收到串流，先看下游 membership，再驗 RPF、Join 及樹出口。

#### Cisco CLI／對應操作

僅在支援平台用 ip multicast-routing 及各參與接口 ip pim sparse-mode；RP/SSM 按設計。

#### 驗證

show ip igmp groups、show ip mroute、show ip rpf <source>。

#### 故障排查

查 Receiver VLAN 及 membership，再沿 PIM tree 核對 IIF/OIL/RPF，驗上游源送流。

#### 常見錯誤

以 unicast ping 正常推定 multicast 正常；對 SSM 查不存在的 RP 依賴。

#### 實驗及文字推演

輸入 S=198.51.100.10、G=232.42.1.1，紙上畫 Receiver 加入後的 (S,G) 流程。

#### 複習摘要

Receiver membership、組播樹、RPF 是三條關鍵證據。

#### 相關 Topic ID

先修 OLD-059, OLD-067。前後相聯 OLD-059, OLD-067, NEW-070。

考綱對照 ENCOR v1.2 3.3, 3.3.d。

---

## NEW-032
### NAT and advanced IP services

階段 ENCOR

#### 學習目標

區別 NAT 類型、管線和應用限制。

#### 入門說明

靜態映射固定，動態 Pool 按需，PAT 以地址與流量識別共享地址；應用 payload 若嵌入 IP 或需端到端識別，需依應用設計。規則匹配和 NAT 前後路由依平台。

#### 技術為何存在

DHCP 分派 IP、遮罩、Gateway 和 DNS。NAT 改寫地址或連接埠。NTP 對齊事件時間，方便把不同設備的故障證據串起來。

#### 運作原理

靜態映射固定，動態 Pool 按需，PAT 以地址與流量識別共享地址；應用 payload 若嵌入 IP 或需端到端識別，需依應用設計。規則匹配和 NAT 前後路由依平台。

DHCPv4 通常以 Discover、Offer、Request、ACK 分配租約。Relay 將跨網段請求轉給 Server，giaddr 可協助選 Scope。PAT 維護內外地址/port 對照。NTP 以多次交換推算 offset。

#### 重要概念

Inside local/global、outside local/global、overload、匹配 ACL、轉換生命週期。

#### 實務案例

只有一批 client 無對外連線，查 Address Scope、分類、轉換表與 ISP 回程。

#### Cisco CLI／對應操作

ip nat inside/outside；ip nat inside source list LAB-NAT interface GigabitEthernet0/1 overload。Named Standard ACL 定義批准的本地範圍。

#### 驗證

show ip nat translations verbose、show ip nat statistics、show access-lists。

#### 故障排查

先證明本地路由與 NAT ACL 命中，觀察有無匹配轉換及 return traffic。

#### 常見錯誤

把來源 ACL 當封包過濾政策；忘記 NAT session timeout；套錯 inside/outside。

#### 實驗及文字推演

LAB-FND-010，比較有無 PAT 及不同來源。

[LAB-FND-010](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-010)

#### 複習摘要

先看分類與轉換，再看回程、資源及應用。

#### 相關 Topic ID

先修 OLD-079。前後相聯 OLD-079。

考綱對照 CCNA v1.1 4.1 / CCNA v2.0 4.3 / ENCOR v1.2 3.3, 3.3.b。

---

## NEW-033
### Syslog SNMP NetFlow telemetry

階段 ENCOR

#### 學習目標

選擇事件、輪詢、流量或 Telemetry 證據。

#### 入門說明

Syslog 是事件。SNMP 以 OID/MIB 做輪詢及通知。Flexible NetFlow 用 record 指定 key/fields，monitor 聚合，exporter 送收集器。Telemetry 可按模型和頻率推數據。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

Syslog 是事件。SNMP 以 OID/MIB 做輪詢及通知。Flexible NetFlow 用 record 指定 key/fields，monitor 聚合，exporter 送收集器。Telemetry 可按模型和頻率推數據。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Severity、OID、FNF record/monitor/exporter、IPFIX、streaming telemetry。

#### 實務案例

CPU spike 時以 Syslog 對齊時間、SNMP 看趨勢、NetFlow 查 top talkers。

#### Cisco CLI／對應操作

logging host 192.0.2.60；flow record/flow exporter/flow monitor 的欄位及介面方向按機型文件。

#### 驗證

show logging、show snmp、show flow monitor <name> cache、show flow exporter statistics。

#### 故障排查

分別查時間、收集器可達、模板、取樣和應用接口。

#### 常見錯誤

把 flow bytes 當全量封包、忽略模板或方向。

#### 實驗及文字推演

LAB-ADV-006，比較只有 Syslog 的限制與加 FNF 後能知的範圍。

[LAB-ADV-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-006)

#### 複習摘要

按證據用途選收集方式，確認時間和覆蓋率。

#### 相關 Topic ID

先修 NEW-009。前後相聯 NEW-009, NEW-038, NEW-069。

考綱對照 CCNA v2.0 5.4, 5.6 / ENCOR v1.2 4.1, 4.2。

---

## NEW-034
### SPAN / RSPAN / ERSPAN

階段 ENCOR

#### 學習目標

選 Local SPAN、RSPAN 或 ERSPAN 收集流量。

#### 入門說明

SPAN 從來源介面/VLAN 複製流量至本地目的埠。RSPAN 經專用遠端 VLAN 運送。ERSPAN 使用 GRE 封裝送遠端系統。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

SPAN 從來源介面/VLAN 複製流量至本地目的埠。RSPAN 經專用遠端 VLAN 運送。ERSPAN 使用 GRE 封裝送遠端系統。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Source、destination、rx/tx/both、RSPAN VLAN、ERSPAN source/destination、capture drops。

#### 實務案例

伺服器 TCP 故障時對照入口和出口的 SYN，先確定 capture point 能看清兩個方向。

#### Cisco CLI／對應操作

Catalyst 本地範例：monitor session 1 source interface GigabitEthernet1/0/1 both；monitor session 1 destination interface GigabitEthernet1/0/24。

#### 驗證

show monitor session 1，確認來源、方向、目的，Wireshark 或模擬輸出核對樣本。

#### 故障排查

查 session 有效、source 方向、目的不可超訂及時間一致。

#### 常見錯誤

拿同一埠同時當資料埠和 Capture destination；未獲授權就鏡像正式流量。

#### 實驗及文字推演

LAB-ADV-006 紙上選擇兩個監測點與只讀流量範圍。

[LAB-ADV-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-006)

#### 複習摘要

鏡像複本受來源、方向、容量和權限限制。

#### 相關 Topic ID

先修 OLD-027。前後相聯 OLD-027。

考綱對照 ENCOR v1.2 4.3。

---

## NEW-035
### IP SLA and tracking

階段 ENCOR

#### 學習目標

用 IP SLA measure 和 Object Tracking 驗證備援。

#### 入門說明

IP SLA 以主動探測量測連線、延遲等，Tracking 將結果轉成 Up/Down，供 Static Route/FHRP 依狀態改變。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

IP SLA 以主動探測量測連線、延遲等，Tracking 將結果轉成 Up/Down，供 Static Route/FHRP 依狀態改變。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

icmp-echo、source、frequency、schedule、track reachability、hysteresis。

#### 實務案例

上聯 Link up 但遠端黑洞，用可靠的目標探測路徑而非只看 Interface。

#### Cisco CLI／對應操作

ip sla 10；icmp-echo 192.0.2.2 source-interface GigabitEthernet0/0；frequency 5。再用 ip sla schedule 10 life forever start-time now、track 10 ip sla 10 reachability。

#### 驗證

show ip sla statistics、show track 10、show ip route。

#### 故障排查

驗 probe 來源路徑、目標回覆、threshold、schedule 與 route tracking link。

#### 常見錯誤

只測本地接口；probe 借走備路使故障主路誤判正常；定時太短引發不穩。

#### 實驗及文字推演

LAB-ADV-006，停對端探測回覆並對比狀態。

[LAB-ADV-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-006)

#### 複習摘要

SLA 量測，Track 導出狀態，有依賴的功能才改路。

#### 相關 Topic ID

先修 OLD-069。前後相聯 OLD-069, NEW-068。

考綱對照 ENCOR v1.2 4.4。

---

## NEW-036
### Network troubleshooting methodology

階段 ENCOR

#### 學習目標

把故障排查寫成可重現流程。

#### 入門說明

建立範圍和時間，優先用只讀命令查證最小假設。一個變化點只改一項，記前後與恢復。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

建立範圍和時間，優先用只讀命令查證最小假設。一個變化點只改一項，記前後與恢復。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Baseline、scope、hypothesis、change verification、rollback、回程。

#### 實務案例

某租戶新裝置不通現有網絡，找工作中的同類裝置作對照，區別全區與單埠。

#### Cisco CLI／對應操作

show interfaces、show vlan brief、show ip route、show logging；debug 僅隔離 Lab 或已有批准時短時間使用。

#### 驗證

每個假設要有條件和反證，例如 Trunk 缺 VLAN：查 Allowed 和 Forwarding。

#### 故障排查

範圍→時間→差異→最小驗證→單一修正→回復證據。

#### 常見錯誤

先重啟或更改多項設定；記錄僅有「已修復」。

#### 實驗及文字推演

以 30 分鐘讀展示輸出，按照三個假設表交接。

#### 複習摘要

先讀基線，再改一件事，最後同條件驗證。

#### 相關 Topic ID

先修 NEW-077, OLD-067。前後相聯 NEW-077, OLD-067, NEW-037, NEW-038。

考綱對照 CCNA v2.0 2.4 / ENCOR v1.2 4.1。

---

## NEW-037
### Wireless troubleshooting

階段 ENCOR

#### 學習目標

從 RF 到 DHCP/TLS 逐段診斷 Wireless。

#### 入門說明

掃描選擇頻道／BSSID，關聯，認證授權，再取得 IP。Roaming、DNS 和應用可各有問題。

#### 技術為何存在

無線用電波共享媒介，AP 提供接入。WLC 或管理平台把多個 AP 的配置和狀態集中處理，協助一致安全政策與故障定位。

#### 運作原理

掃描選擇頻道／BSSID，關聯，認證授權，再取得 IP。Roaming、DNS 和應用可各有問題。

Client 掃描後關聯並認證，之後才取得 IP 與 DNS。AP 和 WLC 的控制連線通常使用 CAPWAP。FlexConnect 的本地轉送和中央轉送視 WLAN policy 而定。

#### 重要概念

Deauth/reason code、AP join、RADIUS、FlexConnect、Client VLAN、DHCP。

#### 實務案例

同 SSID 有人可用有人不可用，先比 AP/site、Client OS、授權和分派 VLAN。

#### Cisco CLI／對應操作

支援 Catalyst 9800 查 show ap summary 和 show wireless client mac-address <MAC> detail，收集最小識別資料。

#### 驗證

確認關聯、授權、IP/MAC、Policy、RSSI/SNR、最新事件。

#### 故障排查

按四階段分類症狀，必要時使用控制器的 client-specific readout。

#### 常見錯誤

把進不去網站一律當 RF；未證實 security 參數便改彈性頻寬。

#### 實驗及文字推演

從 Associated、Auth success、IP none 推演 VLAN 與 DHCP first check。

#### 複習摘要

把 RF、認證、取址與應用分開。

#### 相關 Topic ID

先修 NEW-080, NEW-036。前後相聯 NEW-080, NEW-036。

---

## NEW-038
### Device monitoring and baselining

階段 ENCOR

#### 學習目標

建立可用的監控基線及事件門檻。

#### 入門說明

計數器須差分才是速率，設備重啟可令 counters 歸零。依時段收集延遲、丟包、CPU、CRC 或採樣總量，對照正常 workload。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

計數器須差分才是速率，設備重啟可令 counters 歸零。依時段收集延遲、丟包、CPU、CRC 或採樣總量，對照正常 workload。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Rate、counter wrap/reset、UTC/NTP、95th percentile、threshold、sampling。

#### 實務案例

對低優先告警可先從 7 天週期比對，然後決定異常增幅及是否持續。

#### Cisco CLI／對應操作

show interfaces counters errors、show processes cpu sorted、show clock detail。受限機型查同類命令。

#### 驗證

確認兩段資料有相同對象、採樣頻率和時間，再預測告警應否觸發。

#### 故障排查

累積錯誤高但不增時查歷史而非判即時故障；counter reset 時截成新區段。

#### 常見錯誤

把 Total Errors 直接當每秒速率；在指標缺值時當作零。

#### 實驗及文字推演

用 60 秒兩份 counters 算 delta/rate，辨認重啟再取新基線。

#### 複習摘要

基線要帶時間、取樣頻率和對象。

#### 相關 Topic ID

先修 NEW-033, NEW-036。前後相聯 NEW-033, NEW-036, NEW-069。

考綱對照 ENCOR v1.2 4.1。

---

## NEW-039
### AAA RADIUS TACACS+

階段 ENCOR

#### 學習目標

分辨 AAA 的認證、授權、記帳，以及 RADIUS/TACACS+ 用途。

#### 入門說明

Authentication 證明誰，Authorization 判可執行動作，Accounting 提供活動記錄。TACACS+ 常在設備管理與指令授權；RADIUS 常見於接入驗證。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

Authentication 證明誰，Authorization 判可執行動作，Accounting 提供活動記錄。TACACS+ 常在設備管理與指令授權；RADIUS 常見於接入驗證。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

AAA method list、server group、fallback、RADIUS UDP 1812/1813、TACACS+ TCP 49、Console。

#### 實務案例

保留 Console 復原後，再接入集中管理帳號；先測伺服器不可達與拒絕的不同結果。

#### Cisco CLI／對應操作

配置 AAA 前先確認平台。典型：aaa new-model，aaa authentication login LAB-VTY group tacacs+ local；將 LAB-VTY 套到 Lab VTY，保留未改的 Console。

#### 驗證

show aaa servers（支援時）、show users、TACACS/RADIUS server logs。

#### 故障排查

查裝置 source IP、連通、Shared secret、方法列表、帳號／角色和拒絕原因。

#### 常見錯誤

把拒絕當作可以 fallback；未確認復原即更改所有 VTY。

#### 實驗及文字推演

LAB-ADV-007 的文字排查，分辨 server reject 和 timeout。

[LAB-ADV-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-007)

#### 複習摘要

身份、授權及記帳可分別查。

#### 相關 Topic ID

先修 OLD-084。前後相聯 OLD-084, NEW-040, NEW-042。

考綱對照 CCNA v1.1 2.8, 5.8 / CCNA v2.0 4.1 / ENCOR v1.2 5.1, 5.1.a, 5.1.b / ENARSI v1.1 3.1。

---

## NEW-040
### Device hardening and management plane

階段 ENCOR

#### 學習目標

建立隔離的管理面及最小權限。

#### 入門說明

管理面涵蓋 SSH、Console、API、SNMP，和路由控制、一般數據面分開設計。以管理 VRF、來源限制、受信任的身份及稽核分層。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

管理面涵蓋 SSH、Console、API、SNMP，和路由控制、一般數據面分開設計。以管理 VRF、來源限制、受信任的身份及稽核分層。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

Management VRF、Access Class、SSHv2、AAA、SNMPv3、安全備份。

#### 實務案例

機櫃 Router 保留獨立管理路徑，資料面故障時仍可取 Console 或 OOB 證據。

#### Cisco CLI／對應操作

已核對 SSH host key 及平台一致後，用 line vty、transport input ssh、access-class 管理 ACL in。

#### 驗證

show ip ssh、show users、show running-config，核對 line vty。

#### 故障排查

區分無 TCP、SSH handshaking、身份拒絕、命令授權。變更先保留 Console。

#### 常見錯誤

誤鎖 Console；以 Telnet 嘗試驗證 SSH；將設備密鑰公開。

#### 實驗及文字推演

LAB-ADV-007。先驗管理網段，試一個允許及拒絕來源。

[LAB-ADV-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-007)

#### 複習摘要

管控入口、身份、權限與稽核都要有證據。

#### 相關 Topic ID

先修 OLD-084, NEW-039。前後相聯 OLD-084, NEW-039, NEW-041, NEW-064。

考綱對照 CCNA v1.1 5.3 / ENCOR v1.2 5.1, 5.1.a, 5.1.b / ENARSI v1.1 4.1, 4.1.a, 4.1.b, 4.1.c。

---

## NEW-041
### ACL and control plane protection

階段 ENCOR

#### 學習目標

不同平面選用 ACL 或 CoPP。

#### 入門說明

介面 ACL 管穿過該入口／出口的資料流量；CoPP 按轉交本機 CPU 的分類限速，保護 routing/control、管理和協定報文。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

介面 ACL 管穿過該入口／出口的資料流量；CoPP 按轉交本機 CPU 的分類限速，保護 routing/control、管理和協定報文。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

Punt、CPU、class-map、policy-map、police、介面方向、控制面。

#### 實務案例

廣播風暴後管理 SSH 變慢，先分介面拥塞與 CPU 壓力，找 CoPP 相關類別的 drop。

#### Cisco CLI／對應操作

Lab 入口 ACL 見 LAB-FND-009。CoPP 配置政策和允許可設的類別依 Catalyst/Router 文件，先做基線讀取。

#### 驗證

show ip access-lists、show policy-map control-plane、show processes cpu sorted。

#### 故障排查

確認被過濾的流量目的、ACL 方向、hits 與 CoPP drop 的時間關係。

#### 常見錯誤

用單一 permit any 調試；將中轉與轉到本機的流量一視同仁。

#### 實驗及文字推演

LAB-ADV-007 從 CPU、ACL 和 CoPP 模擬結果縮小範圍。

[LAB-ADV-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-007)

#### 複習摘要

介面過濾與 CPU 保護是兩個控制點。

#### 相關 Topic ID

先修 OLD-082, NEW-040。前後相聯 OLD-082, NEW-040, NEW-043, NEW-065。

考綱對照 ENCOR v1.2 5.2, 5.2.a, 5.2.b。

---

## NEW-042
### 802.1X and wireless security

階段 ENCOR

#### 學習目標

解釋 802.1X 的 Supplicant、Authenticator 和 RADIUS。

#### 入門說明

端點與 Access Switch/AP 說 EAPOL，Authenticator 常把 EAP 資料經 RADIUS 交 Server。授權可能決定 VLAN、ACL 或 Policy。

#### 技術為何存在

無線用電波共享媒介，AP 提供接入。WLC 或管理平台把多個 AP 的配置和狀態集中處理，協助一致安全政策與故障定位。

#### 運作原理

端點與 Access Switch/AP 說 EAPOL，Authenticator 常把 EAP 資料經 RADIUS 交 Server。授權可能決定 VLAN、ACL 或 Policy。

Client 掃描後關聯並認證，之後才取得 IP 與 DNS。AP 和 WLC 的控制連線通常使用 CAPWAP。FlexConnect 的本地轉送和中央轉送視 WLAN policy 而定。

#### 重要概念

EAP、RADIUS、EAP-TLS、certificate/time、MAB、authentication session。

#### 實務案例

端點更換證書後無網絡，若接入埠已有 Link 仍要核對身份、證書鏈及 NTP。

#### Cisco CLI／對應操作

Cisco IOS XE 新舊 IBNS 語法不同，練習以已批准的 auth policy 和測試帳號。

#### 驗證

show authentication sessions interface <port> details 或 show access-session interface <port> details，視版本。

#### 故障排查

依 Supplicant、EAPOL、RADIUS reachability、認證結果、授權 VLAN、DHCP 的次序。

#### 常見錯誤

把 802.1X 成功等同 IP 正確；把 MAB 直接視為等強度憑證。

#### 實驗及文字推演

從 RADIUS Access-Accept 但 endpoint 無 IP 的紀錄提出驗證步驟。

#### 複習摘要

驗證身份、套用授權、取得連通是三個階段。

#### 相關 Topic ID

先修 NEW-039, NEW-080。前後相聯 NEW-039, NEW-080, NEW-043。
