# ENARSI 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-066
### IPv6 security and ACL troubleshooting

階段 ENARSI

#### 學習目標

排查 IPv4/time-based ACL 與 IPv6 ACL 的不同。

#### 入門說明

IPv4 ACL 可含 wildcard 與 time-range。IPv6 ACL 用 prefix，需保護 NDP 和必要 ICMPv6，不同平台的隱含規則有差異。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

IPv4 ACL 可含 wildcard 與 time-range。IPv6 ACL 用 prefix，需保護 NDP 和必要 ICMPv6，不同平台的隱含規則有差異。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

IPv6 traffic-filter、time-range、NDP、implicit deny、方向、時鐘。

#### 實務案例

某站點管理服務只在工作時間失敗，查時區與 time-range，並確定 inbound ACL 未誤擋基礎控制流量。

#### Cisco CLI／對應操作

ipv6 access-list LAB-V6；permit tcp 2001:db8:10::/64 host 2001:db8:20::10 eq 443；介面 ipv6 traffic-filter LAB-V6 in。Lab 套用前明確處理必要 ICMPv6，保存復原用 Console。

#### 驗證

show ipv6 access-list、show ipv6 interface、show clock。

#### 故障排查

查族別、prefix、方向、有效時窗與 NDP/PMTUD，做允許拒絕對照。

#### 常見錯誤

把 IPv4 wildcard 套進 IPv6；直接一律丟棄 ICMPv6；忽略時鐘未同步。

#### 實驗及文字推演

由兩個時段與 IPv4/IPv6 樣例寫出應命中的規則及結果。

#### 複習摘要

讀政策、讀方向、讀時鐘和控制流量。

#### 相關 Topic ID

先修 OLD-082, NEW-001。前後相聯 OLD-082, NEW-001。

考綱對照 ENARSI v1.1 3.2, 3.2.a, 3.2.b。

---

## NEW-067
### DHCP / NAT advanced troubleshooting

階段 ENARSI

#### 學習目標

用可觀察證據排 DHCPv4/v6 及 NAT。

#### 入門說明

DHCPv4 Relay 以轉送資訊找 Pool、IPv6 Relay 有 link address/interface-id 等資料。NAT 依流量匹配建轉換，兩項對使用者的症狀能不同。

#### 技術為何存在

基礎服務提供取址、名稱、時間或管理證據，各自可靠才能減少跨層誤診。

#### 運作原理

DHCPv4 Relay 以轉送資訊找 Pool、IPv6 Relay 有 link address/interface-id 等資料。NAT 依流量匹配建轉換，兩項對使用者的症狀能不同。

端點需要合適 IP 與 Gateway。服務可能在遠端，需要轉送、ACL 及回程都成立。資料回來後依服務格式處理，例如 DNS 資源記錄有 TTL，DHCP 有租約。

#### 重要概念

Relay、GIADDR、Option 82、DHCPv6 relay、PAT、Binding、Pool exhaustion。

#### 實務案例

同 VLAN 新機收不到 DHCP 但舊機可通時查是否 Pool 耗盡、Relay 路徑或非預期 DHCP 安全過濾。

#### Cisco CLI／對應操作

show ip dhcp binding、show ipv6 dhcp binding、show ip dhcp pool、show ip nat translations。Relay 需配置於實際 client-facing interface。

#### 驗證

證明 client 已有正確位址，再查首跳和轉換，保留查核時的 source/destination。

#### 故障排查

按 DORA、Relay 互通、Pending lease、Routing、NAT ACL、transl 狀態排序。

#### 常見錯誤

把 Active lease 的成功當新租約正常；沒有 IP 就先改 NAT。

#### 實驗及文字推演

LAB-FND-010、LAB-FND-011 分別注入一項故障，指出兩份輸出的差異。

[LAB-FND-010](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-010) / [LAB-FND-011](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-011)

#### 複習摘要

先正確取址，再驗轉送與 NAT。

#### 相關 Topic ID

先修 OLD-078, OLD-079, NEW-002。前後相聯 OLD-078, OLD-079, NEW-002。

考綱對照 CCNA v1.1 4.6 / CCNA v2.0 1.7 / ENARSI v1.1 4.4。

---

## NEW-068
### IP SLA / object tracking

階段 ENARSI

#### 學習目標

以 Delay/Jitter/Tracking 驗證效能與備援。

#### 入門說明

IP SLA 指標依 probe 類型，Jitter 是延遲變異。部分 probe 需 responder。Tracking 可用探測 reachability 或 state 並可加延遲以抑制 flapping。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

IP SLA 指標依 probe 類型，Jitter 是延遲變異。部分 probe 需 responder。Tracking 可用探測 reachability 或 state 並可加延遲以抑制 flapping。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

RTT、Jitter、loss、frequency、timeout、threshold、track delay、responder。

#### 實務案例

電話間歇性斷句時，同時量測丟包、jitter 及出口負荷，對照用戶端報時。

#### Cisco CLI／對應操作

以支援平台 ip sla 10 的 icmp-echo 模式做 reachability。UDP jitter 與 responder 另依機型 IOS XE 文件啟用。

#### 驗證

show ip sla statistics、show track、show ip route 與聲音流量測量時間線。

#### 故障排查

先確認 probe 實走預定路徑與時段，查 responder、NTP 同步和對照路由。

#### 常見錯誤

timeout 與頻率設得太接近；從 ICMP echo 推定真實話音 jitter。

#### 實驗及文字推演

LAB-ADV-006。對兩組 delay 樣本分辨平均值、變異和 loss。

[LAB-ADV-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-006)

#### 複習摘要

先確定測量的是哪種流量及指標，再讓 track 影響轉送。

#### 相關 Topic ID

先修 NEW-035。前後相聯 NEW-035。

考綱對照 ENARSI v1.1 4.5。

---

## NEW-069
### SNMP / logging / NetFlow troubleshooting

階段 ENARSI

#### 學習目標

分別診斷 SNMPv3、Syslog、FNF/IPFIX。

#### 入門說明

SNMPv3 User/Group/Engine ID/安全層級必須吻合；Syslog 依時間及 Severity 發事件；NetFlow v9/IPFIX 收集器需收到相應 template 並解讀 record。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

SNMPv3 User/Group/Engine ID/安全層級必須吻合；Syslog 依時間及 Severity 發事件；NetFlow v9/IPFIX 收集器需收到相應 template 並解讀 record。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

SNMP USM、authPriv、engineID、facility、timestamp、v9/IPFIX templates、FNF cache。

#### 實務案例

NMS 有告警但 collector 無 flow 時查設備是否產生 cache、發模板及目的 UDP 網路。

#### Cisco CLI／對應操作

show snmp user、show snmp engineID、show logging、show flow monitor <name> cache、show flow exporter statistics。

#### 驗證

用設備與收集器的相同時間窗對照 counters、session／template。

#### 故障排查

按 device→transport→collector→解碼／查詢的方向取證。

#### 常見錯誤

依賴設備日誌有一段便假設遠端收到；混淆 SNMP polling 和 trap。

#### 實驗及文字推演

LAB-ADV-006：比對模板失效與 Flow Monitor 未套到介面的預期證據。

[LAB-ADV-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-006)

#### 複習摘要

收集端缺資料可能出於來源、傳輸或解碼。

#### 相關 Topic ID

先修 NEW-033, NEW-038。前後相聯 NEW-033, NEW-038, NEW-074。

考綱對照 ENARSI v1.1 4.2, 4.3, 4.6。

---

## NEW-070
### Multicast PIM concepts and troubleshooting

階段 ENARSI

#### 學習目標

從 IGMP、PIM、RPF 找組播黑洞。

#### 入門說明

IGMP 建本地接收關係，PIM 依 unicast RPF 形成上下游樹。ASM 的 shared tree 依 RP，回到源的 source tree 以源為根；SSM 無需 RP 映射。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

IGMP 建本地接收關係，PIM 依 unicast RPF 形成上下游樹。ASM 的 shared tree 依 RP，回到源的 source tree 以源為根；SSM 無需 RP 映射。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

IIF/OIL、RPF neighbor、IGMP version、RP、SPT、SSM。

#### 實務案例

Receiver 已加入 Group 但流仍丟失，正確 route to source 和實際 ingress 不同時 RPF 可拒絕。

#### Cisco CLI／對應操作

show ip igmp groups、show ip pim neighbor、show ip pim rp mapping、show ip rpf <source>、show ip mroute。

#### 驗證

比較實際入埠、RPF IIF、OIL 及 S/G，驗 downstream membership。

#### 故障排查

由 Receiver 向上走一層一層查 Join，再對照 source traffic 和 RPF。

#### 常見錯誤

先改 RP 而題為 SSM；以源到 Receiver 的 unicast 單向 ping 判定 RPF。

#### 實驗及文字推演

紙上設定源經 Router A 到達而路由經 Router B，指出 RPF 被拒的證據。

#### 複習摘要

Check receiver membership、tree state、入口 RPF 和出口。

#### 相關 Topic ID

先修 NEW-031。前後相聯 NEW-031。

考綱對照 ENCOR v1.2 3.3, 3.3.d。

---

## NEW-092
### BFD 故障偵測

階段 ENARSI

#### 學習目標

分辨 BFD 的偵測與 routing plane 收斂。

#### 入門說明

BFD 為協定客戶提供較快速的路徑失效偵測。定時探測的 multiplier 與週期影響宣告 Down 的時間，Router 依使用的路由協定採後續動作。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

BFD 為協定客戶提供較快速的路徑失效偵測。定時探測的 multiplier 與週期影響宣告 Down 的時間，Router 依使用的路由協定採後續動作。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

BFD session、Async、Tx/Rx interval、multiplier、client protocol、timing。

#### 實務案例

單向傳輸故障不一定令實體埠 Down。BFD 可從探測回傳判斷 path，而 OSPF 再重新收斂。

#### Cisco CLI／對應操作

命令按機型，先讀 show bfd neighbors details、show ip ospf neighbor。實驗平台支援時按官方設定 BFD interval 和 protocol association。

#### 驗證

對照 BFD Down 的時戳與 OSPF/BGP Session、RIB/FIB 和 ping 恢復。

#### 故障排查

區分見不到 BFD、見到但沒有 client、client 採行卻無備路，對照 CPU/丟包。

#### 常見錯誤

將 BFD 當 routing protocol；在模擬器亂調毫秒級計時而不驗實際支持。

#### 實驗及文字推演

紙上 trace：BFD 設協商後 100 ms、multiplier 3，估計偵測級別並說明後續收斂另計。

#### 複習摘要

BFD 告知失效，路由協定與 FIB 決定恢復。

#### 相關 Topic ID

先修 OLD-073, NEW-024。前後相聯 OLD-073, NEW-024。

考綱對照 ENARSI v1.1 1.8。

---

## NEW-093
### 路由管理距離與摘要除錯

階段 ENARSI

#### 學習目標

分開比較同 Prefix 的 AD 和已裝入 RIB 的路由長度。

#### 入門說明

Cisco AD 比較同一 Prefix 的不同來源。轉送已安裝路由時採 longest prefix match。摘要把多個子前綴合併為較短前綴。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

同 Prefix 的路由來源根據 AD 比較。FIB 依最長匹配查到更具體目的。向上游通告 Summary 須維護明細可達性。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

RIB、FIB、AD、Metric、浮動路由、summary、遞迴 next hop。

#### 實務案例

兩個機櫃各有 /26。上游只收到 /24 摘要時會送去宣告摘要的 Router，宣告點若缺實際路由，對應區段可能被丟棄。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.6 200 是一條給定 AD 的靜態路由，須先讓 next hop 在 Lab 可達。

#### 驗證

show ip route 198.51.100.70、show ip route static，再比對過濾前後的路由證據。

#### 故障排查

先見證查出的 Prefix，再查 RIB 裝入來源、AD、遞迴 next hop 與摘要明細。

#### 常見錯誤

勿把 [AD/Metric] 的兩個欄位反轉，也勿用 AD 解釋不同長度 Prefix 的轉送選擇。

#### 實驗及文字推演

LAB-ENARSI-001。比較 /24 與 /26，移除 /24 的原來源後記錄浮動靜態是否接手。

[LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

同 Prefix 的路由來源根據 AD 比較。FIB 依最長匹配查到更具體目的。向上游通告 Summary 須維護明細可達性。

#### 相關 Topic ID

先修 OLD-074, NEW-012, NEW-029。前後相聯 OLD-074, NEW-012, NEW-029。

考綱對照 ENARSI v1.1 1.1, 1.5。

---

## NEW-094
### uRPF 與不對稱路由

階段 ENARSI

#### 學習目標

按回程路由分辨 strict／loose uRPF。

#### 入門說明

Strict 通常要求到來源的最佳路徑屬封包 ingress；Loose 一般要求來源可達。特定 IOS XE 還有 default route/例外行為，需讀機型文件。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

Strict 通常要求到來源的最佳路徑屬封包 ingress；Loose 一般要求來源可達。特定 IOS XE 還有 default route/例外行為，需讀機型文件。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

Reverse path、strict rx、loose any、asymmetry、FIB、interface.

#### 實務案例

雙上聯中來自正當分部的流量可能由 B 進來，而到來源的最佳路線走 A。Strict 可能出現合法流量被拒。

#### Cisco CLI／對應操作

只在 Lab 並確認支援情況用 ip verify unicast source reachable-via rx 或 any。

#### 驗證

show ip interface <ingress>、show ip cef <source>、介面及 uRPF drop 計數。

#### 故障排查

源／目的、實際 ingress、最佳反向 egress、ECMP/default 規則逐一核對。

#### 常見錯誤

直接停用防護來診斷；把 strict 當全球所有路徑都應對稱。

#### 實驗及文字推演

紙上為對稱及不對稱兩個樣本預測 strict/loose 結果，指出用哪個輸出反證。

#### 複習摘要

檢查來源的反向 FIB，根據既定非對稱設計評估。

#### 相關 Topic ID

先修 OLD-075, NEW-060。前後相聯 OLD-075, NEW-060。

考綱對照 ENARSI v1.1 3.2, 3.2.c。

---

## NEW-095
### IPv6 First Hop Security

階段 ENARSI

#### 學習目標

認出 IPv6 邊緣保護的角色和檢查點。

#### 入門說明

RA Guard 控制哪些埠可轉送 RA。DHCPv6 Guard 控制伺服器方向訊息。ND inspection 和 binding 將位址、MAC 或埠關聯。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

受管接入埠以 protocol guard 保護第一跳控制訊息。合理配合信任角色、Binding Table、ND inspection、Source Guard。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

RA Guard、DHCPv6 Guard、NDP、binding、source guard。

#### 實務案例

資料中心接入埠收到非預期 RA，可能令主機選錯 Default Router。先確定送出端在哪個埠，再限制不應宣告 Router 的邊緣埠。

#### Cisco CLI／對應操作

在支援平台建立 ipv6 nd raguard policy，再於正確介面用 ipv6 nd raguard attach-policy 套用。角色與語法以機型文件為準。

#### 驗證

查看平台上的 RA Guard policy、計數與 IPv6 鄰居資料，從端點核對 default router 及 Prefix。

#### 故障排查

以合法 Router 的埠與可疑 edge 埠做對照，核實 ACL、VLAN 與 FHS policy 是否對應。

#### 常見錯誤

不要將 uplink 的 Router 角色和一般端點角色混淆。RA 和 DHCPv6 是不同訊息。

#### 實驗及文字推演

文字 Lab：某 VLAN 新端點學到意外 gateway。列出端點、edge 埠與合法 Router 三處應查的證據。

#### 複習摘要

受管接入埠以 protocol guard 保護第一跳控制訊息。合理配合信任角色、Binding Table、ND inspection、Source Guard。

#### 相關 Topic ID

先修 NEW-001, NEW-002, NEW-011。前後相聯 NEW-001, NEW-002, NEW-011。

考綱對照 ENARSI v1.1 3.4。

---

## NEW-096
### Catalyst Center Assurance 故障排查

階段 ENARSI

#### 學習目標

用 Catalyst Center 在 device、client 和 network health 間縮小問題。

#### 入門說明

Assurance 依事件、傳輸資料、裝置資訊和拓撲產生視圖。Issue 時間、受影響对象及 raw evidence 可以支持或推翻初步分類。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

Assurance 依事件、傳輸資料、裝置資訊和拓撲產生視圖。Issue 時間、受影響对象及 raw evidence 可以支持或推翻初步分類。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Device 360、Client 360、Connectivity、Health Score、Issue、baseline、時間窗。

#### 實務案例

無線用戶全部斷線但有線無影響，按 site/AP 順序排列，查同時段 switch uplink 和 RADIUS/DHCP。

#### Cisco CLI／對應操作

在授權的 Catalyst Center 查看 Assurance 及受影響 client；使用 show interfaces counters 或相關 CLI 讀取已知設備。

#### 驗證

核對 issue 覆蓋時間、受影響 client/site、相應接入或服務證據。

#### 故障排查

先比較正常群組，再由平台跳到設備 read-only commands，評估是否能重現。

#### 常見錯誤

把 Health Score 誤判作根因；暗改設備驗證 AI 建議。

#### 實驗及文字推演

LAB-ADV-006 延伸文字案例，以「兩層證據加一項反證」寫出交接。

[LAB-ADV-006](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-006)

#### 複習摘要

平台提供線索與時間線，底層輸出驗證因果。

#### 相關 Topic ID

先修 NEW-087。前後相聯 NEW-087, NEW-074。

考綱對照 ENARSI v1.1 4.7。
