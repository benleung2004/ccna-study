# ENARSI 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-051
### Advanced OSPF LSAs and area types

階段 ENARSI

#### 學習目標

辨認 LSA 類型和 Area 對路由可見性的限制。

#### 入門說明

OSPFv2 Type 1/2 描述區域內 Router/Network，Type 3 通告跨區 Prefix，Type 4 標出 ASBR 路徑，Type 5 為外部，NSSA 的 Type 7 可由合資格 ABR 轉 Type 5。Stub 類區域不接收一般 Type 5。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

OSPFv2 Type 1/2 描述區域內 Router/Network，Type 3 通告跨區 Prefix，Type 4 標出 ASBR 路徑，Type 5 為外部，NSSA 的 Type 7 可由合資格 ABR 轉 Type 5。Stub 類區域不接收一般 Type 5。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

ABR/ASBR、stub、totally stub、NSSA、Type 7 翻譯、Virtual Link。

#### 實務案例

某 stub 分區收不到外部路由是設計結果，先查 default route 和 Area 類型。

#### Cisco CLI／對應操作

Lab Area 10 的所有 Router 對齊 area 10 stub 或 area 10 nssa；totally stub 的 no-summary 設在 ABR。兩種區域擇一。

#### 驗證

show ip ospf、show ip ospf database、show ip route ospf。

#### 故障排查

確認 Area 配置一致、來源 router 角色、預期 LSA Type 及 ABR 摘要。

#### 常見錯誤

只改單側 stub 造成鄰居中斷；把 Type 3 說成 Internet 路由。

#### 實驗及文字推演

LAB-ADV-001，改變 Area 類型比較 External LSA 與 Default。

[LAB-ADV-001](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-001)

#### 複習摘要

Area 的邊界決定甚麼 LSA 和路由進入。

#### 相關 Topic ID

先修 NEW-024, NEW-025。前後相聯 NEW-024, NEW-025, NEW-052。

考綱對照 ENARSI v1.1 1.10, 1.10.a, 1.10.b, 1.10.c, 1.10.c (i), 1.10.c (iii), 1.10.d。

---

## NEW-052
### OSPF adjacency troubleshooting

階段 ENARSI

#### 學習目標

按 OSPF FSM 定位故障，區分鄰接與路由。

#### 入門說明

DOWN/INIT 可為單向 Hello 問題；2-WAY 在某些 Broadcast 鄰居關係正常；EXSTART/EXCHANGE 卡住常查 MTU、重複 Router ID、資料傳遞；FULL 後才查 LSDB/RIB。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

DOWN/INIT 可為單向 Hello 問題；2-WAY 在某些 Broadcast 鄰居關係正常；EXSTART/EXCHANGE 卡住常查 MTU、重複 Router ID、資料傳遞；FULL 後才查 LSDB/RIB。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

Router ID、auth、Hello/Dead、Network Types、MTU、passive、packet capture。

#### 實務案例

同網段 IP ping 正常，實際 IP Protocol 89 或 multicast 還可能被政策阻擋。

#### Cisco CLI／對應操作

用 show ip ospf interface 和 neighbor 先留基線。比對 Area、Timers 與驗證設定，按支援配置修正。

#### 驗證

show ip ospf neighbor detail、show ip ospf interface、show ip ospf database。

#### 故障排查

從反常 FSM 狀態找兩端輸出，驗證真實鏈路/MTU/Auth。FULL 卻無路由看 LSA/Policy。

#### 常見錯誤

把所有 2-WAY 當錯；以 mtu-ignore 掩蓋資料面 MTU；用相同 Router ID。

#### 實驗及文字推演

LAB-ADV-001 對一個 Area 或 Timer 故障逐步取證再復原。

[LAB-ADV-001](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-001)

#### 複習摘要

先找停在哪個狀態，再查該階段的必要條件。

#### 相關 Topic ID

先修 NEW-051, NEW-036。前後相聯 NEW-051, NEW-036, NEW-072。

考綱對照 ENARSI v1.1 1.10, 1.10.a, 1.10.b, 1.10.c, 1.10.c (i), 1.10.c (iii), 1.10.d。

---

## NEW-053
### EIGRP topology and troubleshooting

階段 ENARSI

#### 學習目標

用 EIGRP topology table 分辨可行備援與 SIA。

#### 入門說明

DUAL 查 RD 是否小於本地 FD。無 feasible successor 時可發 Query，未接到適當 Reply 的長時間 Active 可能轉 Stuck-in-Active。Stub 減少分部查詢範圍。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

DUAL 查 RD 是否小於本地 FD。無 feasible successor 時可發 Query，未接到適當 Reply 的長時間 Active 可能轉 Stuck-in-Active。Stub 減少分部查詢範圍。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

Classic/Named、IPv4/IPv6 AF、K-values、SIA、Variance、stub、Feasibility Condition。

#### 實務案例

測試環境一條鏈路不穩，鄰居仍可達但 Query 過多。檢查拓撲可行候補、分部是否需設計為 stub。

#### Cisco CLI／對應操作

取 show ip eigrp topology all-links 和 show ip eigrp neighbors；Named IPv6/VRF 的正確 AF 命令按版本。

#### 驗證

核對 Successor、FD/RD、Q count、時間和實際安裝路由。

#### 故障排查

先解除 L3、認證和 AF 不匹配，再查 Active 路由的 Query/Reply。

#### 常見錯誤

variance 可加入任意路徑的假設錯誤；仍須可行性與度量條件。

#### 實驗及文字推演

紙上推演兩個 next hop 的 FD/RD、stub 與故障選擇，保留路由前後結果。

#### 複習摘要

可行性控制迴圈，Active 狀態反映 Query 流程。

#### 相關 Topic ID

先修 NEW-026, NEW-036。前後相聯 NEW-026, NEW-036, NEW-072。

考綱對照 ENARSI v1.1 1.9, 1.9.a, 1.9.b, 1.9.c, 1.9.d, 1.9.e, 1.9.f。

---

## NEW-054
### BGP attributes and best path

階段 ENARSI

#### 學習目標

判別 BGP session、候選路由、best path 和 RIB。

#### 入門說明

Established 只證明會話；AF 未啟用或 inbound policy 可使 Prefix 不進 BGP table。有效但非 best 或因其他來源進 RIB，也不會按預期轉送。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

Established 只證明會話；AF 未啟用或 inbound policy 可使 Prefix 不進 BGP table。有效但非 best 或因其他來源進 RIB，也不會按預期轉送。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

Valid/Best、RIB-failure、Weight、LocalPref、AS_PATH、MED、route refresh、四位元組 AS。

#### 實務案例

兩獨立 Edge 收相同 Prefix，改 LocalPref 後只需查該 AS 內行為，並始終核對 next hop。

#### Cisco CLI／對應操作

router bgp 的 AF 子模式使用 neighbor ... route-map ... in/out。先驗設定再按版本採 soft inbound refresh。

#### 驗證

show bgp ipv4 unicast <prefix>、show bgp summary、show ip route <prefix>。

#### 故障排查

由 BGP 邻居、AF、Adj-RIB-in 能見資料、Policy、best path、RIB、FIB 推進。

#### 常見錯誤

看見 * 或 > 就判全網收斂；未驗下一跳和回程。

#### 實驗及文字推演

LAB-ADV-002 增減 Prefix filter 或切錯 AS，對照前後。

[LAB-ADV-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-002)

#### 複習摘要

控制面正確與資料平面通過要各自驗證。

#### 相關 Topic ID

先修 NEW-028, NEW-036。前後相聯 NEW-028, NEW-036, NEW-055, NEW-072。

考綱對照 ENARSI v1.1 1.11, 1.11.a, 1.11.b, 1.11.c, 1.11.d, 1.11.e。

---

## NEW-055
### BGP route reflectors and communities

階段 ENARSI

#### 學習目標

解釋 Route Reflector 與 Communities 的作用。

#### 入門說明

iBGP 學得的路徑一般不轉告其他 iBGP peers。RR 依 Client/Non-client 規則反射，使用 Originator ID 與 Cluster List 控制迴圈。Community 傳遞策略分類。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

iBGP 學得的路徑一般不轉告其他 iBGP peers。RR 依 Client/Non-client 規則反射，使用 Originator ID 與 Cluster List 控制迴圈。Community 傳遞策略分類。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

RR Client、Cluster ID、Originator ID、Community、send-community、NO_EXPORT。

#### 實務案例

增多分部導致 iBGP full mesh 難維護，用簡單 RR 設計把 session 數控制下來。

#### Cisco CLI／對應操作

支援 IOS XE 的 AF 下 neighbor <ip> route-reflector-client；協商使用相應 send-community 類型。

#### 驗證

show bgp ipv4 unicast <prefix>、show bgp neighbors <ip> advertised-routes。

#### 故障排查

確認 Client 標記、AF、next hop、Originator/Cluster、community 和下游政策。

#### 常見錯誤

誤認 RR 必定改寫 next hop；只 set community 未確認傳送。

#### 實驗及文字推演

畫 1 RR + 2 clients + 1 non-client，逐方向推演收到哪些路由。

#### 複習摘要

RR 擴展傳播拓撲，Community 讓路由政策可分類。

#### 相關 Topic ID

先修 NEW-054。前後相聯 NEW-054。

考綱對照 ENARSI v1.1 1.11, 1.11.a, 1.11.b, 1.11.c, 1.11.d, 1.11.e。

---

## NEW-056
### Route maps prefix lists distribute lists

階段 ENARSI

#### 學習目標

判讀 Prefix-list、Route-map 和 Distribute-list。

#### 入門說明

Prefix-list 比 IP prefix/length，ge/le 限長度。Route-map 依序挑第一個匹配序號，可用 set 改屬性。Distribute-list 在不同協定方向控制的對象不同。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

Prefix-list 比 IP prefix/length，ge/le 限長度。Route-map 依序挑第一個匹配序號，可用 set 改屬性。Distribute-list 在不同協定方向控制的對象不同。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

Sequence、implicit deny、ge/le、match、set、distribute-in/out、prefix policy。

#### 實務案例

只允許 198.51.100.0/24 的 /26 子網跨遷移邊界，別誤放行 /24 整段。

#### Cisco CLI／對應操作

ip prefix-list ONLY26 seq 10 permit 198.51.100.0/24 ge 26 le 26；route-map LAB-POLICY permit 10；match ip address prefix-list ONLY26。

#### 驗證

show ip prefix-list、show route-map、協定收／發 routing entries。

#### 故障排查

把每條實際前綴代入，逐字檢查 scope、length、方向和未匹配動作。

#### 常見錯誤

忽略終端 deny；在未讀平台說明時套用 route-map 到不同用途。

#### 實驗及文字推演

LAB-ADV-003；比較 .0/24、.64/26、.64/27 哪些命中。

[LAB-ADV-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-003)

#### 複習摘要

匹配的網段與長度必須同時符合。

#### 相關 Topic ID

先修 NEW-029, OLD-082。前後相聯 NEW-029, OLD-082, NEW-057, NEW-058。

考綱對照 ENARSI v1.1 1.2, 1.11, 1.11.a, 1.11.b, 1.11.c, 1.11.d, 1.11.e。

---

## NEW-057
### Route redistribution loops and tags

階段 ENARSI

#### 學習目標

用 tag 以及明確白名單抑制重分佈回流。

#### 入門說明

邊界 A 把路由由協定 X 引入 Y，邊界 B 有機會將同一網段重新進 X。來源 tag 在目標協定支援時可用來識別，再以反向 policy 拒絕。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

邊界 A 把路由由協定 X 引入 Y，邊界 B 有機會將同一網段重新進 X。來源 tag 在目標協定支援時可用來識別，再以反向 policy 拒絕。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

Set/match tag、Route feedback、loop prevention、source RIB、seed metric。

#### 實務案例

改網時雙邊界同時引入動態路由，需分別列原生前綴清單及回流規則。

#### Cisco CLI／對應操作

route-map X-TO-Y permit 10、match ip address prefix-list X-NATIVE、set tag 101；反向拒絕序號 match tag 101，再明確 permit 白名單。

#### 驗證

show route-map、show ip route <prefix>、show ip ospf database external。

#### 故障排查

讀 origin/entry type、Tag、Next Hop，對照另一側還傳回多少同一 Prefix。

#### 常見錯誤

不設第二個 permit 造成全部拒絕；多協定鏈上錯認 tag 一定保留。

#### 實驗及文字推演

LAB-ADV-003 單向實作加雙邊界文字反推。

[LAB-ADV-003](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-003)

#### 複習摘要

限制原始入口和反向回流，驗證每一步。

#### 相關 Topic ID

先修 NEW-056。前後相聯 NEW-056, NEW-072。

考綱對照 ENARSI v1.1 1.3, 1.4。

---

## NEW-058
### Policy-based routing

階段 ENARSI

#### 學習目標

用 PBR 依流量條件決定 Next Hop，而非單一目的路由。

#### 入門說明

PBR 在適用入口匹配指定流量，按設定安排 next hop。沒有匹配或指定 next hop 不成立時，要依具體配置查是否用正常路由。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

PBR 在適用入口匹配指定流量，按設定安排 next hop。沒有匹配或指定 next hop 不成立時，要依具體配置查是否用正常路由。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

ip policy route-map、ACL classifying traffic、set ip next-hop、set ip default next-hop、CEF。

#### 實務案例

備份流量與一般業務同一目的但希望走不同出口，先從來源/目的及回程評估影響。

#### Cisco CLI／對應操作

route-map LAB-PBR permit 10、match ip address LAB-MATCH、set ip next-hop 192.0.2.6；在 client-facing interface 用 ip policy route-map LAB-PBR。

#### 驗證

show ip policy、show route-map、具正確來源的 traceroute 和對端紀錄。

#### 故障排查

核對入口 policy、ACL 命中、next hop reachability 和預期 fallback。

#### 常見錯誤

把 PBR ACL 的 deny 當成丟包；用 Router 本機流量測介面 PBR。

#### 實驗及文字推演

文字練習：兩來源相同目的，只遷備份流量，設計正反樣本。

#### 複習摘要

PBR 要證明分類、下一跳、來源和回程。

#### 相關 Topic ID

先修 OLD-075, NEW-056。前後相聯 OLD-075, NEW-056。

考綱對照 ENCOR v1.2 3.2, 3.2.d / ENARSI v1.1 1.6。

---

## NEW-059
### IPv6 routing troubleshooting

階段 ENARSI

#### 學習目標

以 IPv6 RIB、NDP 和 OSPFv3 找路由不通原因。

#### 入門說明

本地 NDP 解下一跳。路由可能顯示 Link-local next hop，因此同時需要出口。OSPFv3／BGP AF 決定哪些 Prefix 被交換。

#### 技術為何存在

IPv6 擴充位址空間，使用更清楚的 Scope 和群組控制訊息，以明確區分同一鏈路和跨路由服務。

#### 運作原理

本地 NDP 解下一跳。路由可能顯示 Link-local next hop，因此同時需要出口。OSPFv3／BGP AF 決定哪些 Prefix 被交換。

出站前先以 Prefix 和 Router Advertisement 判斷目的是否 on-link。NDP 建立下一跳 MAC，Router 查自己的 IPv6 FIB。Router 不替 IPv6 來源分片，透過 ICMPv6 Packet Too Big 讓來源處理。

#### 重要概念

IPv6 RIB、Link-local scope、Packet Too Big、OSPFv3、AF、next hop。

#### 實務案例

雙棧分部只有 IPv6 出站成功但回覆無法抵達，查另一側同一 VRF 的 IPv6 route。

#### Cisco CLI／對應操作

show ipv6 route <destination>、show ipv6 neighbors、show ospfv3 neighbor；用指定 IPv6 來源/出口的 ping。

#### 驗證

確認 Link-local、有效 next hop、安裝來源、回程與 MTU。

#### 故障排查

按 LAN、RIB、intermediate FIB、AF、ACL 和回程排查，時鐘一致。

#### 常見錯誤

用無 scope 的 Link-local 測試判斷跨接口；誤把 IPv6 global 路由與 IPv4 結果重疊。

#### 實驗及文字推演

畫雙棧 Lab 的兩個反向方向，列出各有兩份對應路由證據。

#### 複習摘要

以 IPv6 自己的鄰居、Prefix、AF 和回程證實。

#### 相關 Topic ID

先修 NEW-003, NEW-025, NEW-036。前後相聯 NEW-003, NEW-025, NEW-036, NEW-060。

考綱對照 CCNA v2.0 3.2, 3.2.a, 3.2.b, 3.2.c, 3.2.d / ENARSI v1.1 1.10, 1.10.a, 1.10.b, 1.10.c, 1.10.c (i), 1.10.c (iii), 1.10.d。

---

## NEW-060
### VRF-Lite advanced routing

階段 ENARSI

#### 學習目標

查 VRF-Lite 重疊前綴與受控互通。

#### 入門說明

VRF 中路由獨立，需要互通時以明確 leak 或交換邊界策略，具體語法由平台與功能決定，雙向路徑及政策皆需驗證。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

VRF 中路由獨立，需要互通時以明確 leak 或交換邊界策略，具體語法由平台與功能決定，雙向路徑及政策皆需驗證。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

VRF table、overlap、route leaking、VRF AF、VRF-specific ping。

#### 實務案例

共用監控站要訪問兩租戶時需分離安全域與地址重疊方案，不能只加 global static。

#### Cisco CLI／對應操作

定義 vrf definition，接口 vrf forwarding；實作 leak 先查 [IOS XE 文件](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m-configure-route-leaking-and-redistribution.html)。

#### 驗證

show vrf、show ip route vrf RED、ping vrf RED <IP>。

#### 故障排查

查 ingress 表、source、next hop、互通策略及回程、避免意外跨租戶。

#### 常見錯誤

使用同一重疊 IP 作跨 VRF 毫無轉換的目標；用錯 Routing Context。

#### 實驗及文字推演

LAB-ADV-004；分別挑同 IP 的租戶實例並比對各自表。

[LAB-ADV-004](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-004)

#### 複習摘要

Route leak 是受控的表間互通，不可替代安全政策。

#### 相關 Topic ID

先修 NEW-018, NEW-059。前後相聯 NEW-018, NEW-059, NEW-094, NEW-072。

考綱對照 ENARSI v1.1 1.7。

---

## NEW-061
### MPLS fundamentals and L3VPN

階段 ENARSI

#### 學習目標

畫 MPLS 核心與 L3VPN 資料路徑。

#### 入門說明

Provider Core 用 ingress push、transit swap、egress 或 PHP pop 流程傳送 Label。LDP 是分發 transport label 的方式之一。PE 以 VPN label 選出服務，MP-BGP 交換 VPN 路由。

#### 技術為何存在

VPN 將隔離或加密通訊放在共用底層上，便於連接站點或租戶。

#### 運作原理

Provider Core 用 ingress push、transit swap、egress 或 PHP pop 流程傳送 Label。LDP 是分發 transport label 的方式之一。PE 以 VPN label 選出服務，MP-BGP 交換 VPN 路由。

Underlay 提供 Tunnel endpoint 可達性。Overlay 透過封裝承載內部路由。使用 IPsec 時，IKE 的身份和演算法協商成功後，ESP SA 的加解密資料及 counters 才是數據平面的證據。

#### 重要概念

LSR、LSP、LFIB、LDP、PE/P/CE、VPN label、RD、RT。

#### 實務案例

兩客戶同用一個私網 Prefix，RD 令 VPN 路由可區別，RT 按 import/export policy 分發。

#### Cisco CLI／對應操作

文字 Lab 以 IOS XE/P 平台的 show mpls forwarding-table、show mpls ldp neighbor 和 show bgp vpnv4 unicast 讀輸出。勿把普通 Packet Tracer 當完整 MPLS 平台。

#### 驗證

核對 Transport LSP、VPN Prefix、expected label 與 PE VRF。

#### 故障排查

先查 IGP 及 LDP，再查 MP-BGP、RT import、CE/PE 和回程。

#### 常見錯誤

把 RD 當策略，或把 VPN label 等同 transport label。

#### 實驗及文字推演

畫 CE1→PE1→P→PE2→CE2 每段標籤動作，並指出 penultimate 的候選位置。

#### 複習摘要

底層 Label 到 PE，服務 Label 交到租戶；RD 與 RT 分工。

#### 相關 Topic ID

先修 NEW-018, NEW-027。前後相聯 NEW-018, NEW-027。

考綱對照 ENARSI v1.1 2.1, 2.2。

---

## NEW-063
### GRE / IPsec VPN troubleshooting

階段 ENARSI

#### 學習目標

以 IKE 與 IPsec counters 解釋加密失敗。

#### 入門說明

GRE 能承載多協定但不負責加密。IPsec 以 IKEv2 SA 建控制協商，再以 child SA/ESP 承載數據。隧道 Up 只是一項狀態。

#### 技術為何存在

VPN 將隔離或加密通訊放在共用底層上，便於連接站點或租戶。

#### 運作原理

GRE 能承載多協定但不負責加密。IPsec 以 IKEv2 SA 建控制協商，再以 child SA/ESP 承載數據。隧道 Up 只是一項狀態。

Underlay 提供 Tunnel endpoint 可達性。Overlay 透過封裝承載內部路由。使用 IPsec 時，IKE 的身份和演算法協商成功後，ESP SA 的加解密資料及 counters 才是數據平面的證據。

#### 重要概念

IKE Proposal、PSK／證書、ESP、Tunnel mode、traffic selector、counter、MTU。

#### 實務案例

站點 A 只見 encaps 增，B decaps 無變化，查封包路徑、Security Policy、Peer 地址、NAT-T。

#### Cisco CLI／對應操作

依安全 IOS XE 版本以 VTI 設 tunnel mode ipsec ipv4 及 tunnel protection ipsec profile，或依已選的 GRE over IPsec 文件。

#### 驗證

show crypto ikev2 sa、show crypto ipsec sa、show interfaces Tunnel0。

#### 故障排查

查外層可達、身份、proposal、selector、encrypted counters及回程路由。

#### 常見錯誤

清 SA 前未保留原錯誤；跨兩端用不匹配 transform；誤把 IKE up 當 encrypted data 有通。

#### 實驗及文字推演

LAB-ADV-005 用支援平台讀回，無設備時按基線與故障輸出定位。

[LAB-ADV-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-005)

#### 複習摘要

IKE、Child SA、Routing 與封包 counters 逐層關聯。

#### 相關 Topic ID

先修 NEW-019, NEW-082。前後相聯 NEW-019, NEW-082, NEW-062。

考綱對照 ENCOR v1.2 2.2, 2.2.a, 2.2.b / ENARSI v1.1 2.3, 2.3.a, 2.3.b, 2.3.c, 2.3.d, 2.3.e。

---

## NEW-062
### DMVPN phases and NHRP

階段 ENARSI

#### 學習目標

驗證單 Hub DMVPN、mGRE、NHRP 與 IPsec 的協作。

#### 入門說明

Hub 提供 NHRP Next Hop Server，Spoke 註冊其 overlay 與 NBMA。mGRE 可支援動態對端。Phase 2／3 的 spoke-to-spoke 轉送不同，Phase 3 常以 NHRP redirect/shortcut 協助。

#### 技術為何存在

VPN 將隔離或加密通訊放在共用底層上，便於連接站點或租戶。

#### 運作原理

Hub 提供 NHRP Next Hop Server，Spoke 註冊其 overlay 與 NBMA。mGRE 可支援動態對端。Phase 2／3 的 spoke-to-spoke 轉送不同，Phase 3 常以 NHRP redirect/shortcut 協助。

Underlay 提供 Tunnel endpoint 可達性。Overlay 透過封裝承載內部路由。使用 IPsec 時，IKE 的身份和演算法協商成功後，ESP SA 的加解密資料及 counters 才是數據平面的證據。

#### 重要概念

Hub/Spoke、NBMA、NHS、mGRE、NHRP map、redirect、shortcut、IPsec。

#### 實務案例

分部可到 Hub 但不能直達另一 Spoke，查 NHRP Resolution、routing next hop 及 IPsec。

#### Cisco CLI／對應操作

在支援平台，Hub 設 tunnel mode gre multipoint；Spoke 依 phase 設 ip nhrp nhs <hub tunnel IP> 等資料。控制樣本參照正版 Cisco 平台指南。

#### 驗證

show dmvpn、show ip nhrp、show crypto ipsec sa、show ip route <spoke prefix>。

#### 故障排查

查 NBMA 可達、NHRP 登記與 resolve、隧道保護、路由 AF；看協定是否允許期待的 spoke path。

#### 常見錯誤

Hub tunnel address 與公開 NBMA 混用；把 phase 1 的 hub 中轉當故障。

#### 實驗及文字推演

文字 Lab：S1 首次發 S2，按 Phase 3 的時間線說明可能的路由、Redirect 和 Shortcut 路徑。

#### 複習摘要

DMVPN 的動態對端靠 NHRP，資料保護靠 IPsec。

#### 相關 Topic ID

先修 NEW-019, NEW-063。前後相聯 NEW-019, NEW-063, NEW-074。

考綱對照 ENARSI v1.1 2.3, 2.3.a, 2.3.b, 2.3.c, 2.3.d, 2.3.e。

---

## NEW-064
### AAA and device access troubleshooting

階段 ENARSI

#### 學習目標

以 IOS AAA 排查 TACACS+/RADIUS 和 Local。

#### 入門說明

方法列表按順序嘗試，伺服器不可用與拒絕身份的狀態不同。Authentication 正常尚須查 command authorization 和 accounting。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

方法列表按順序嘗試，伺服器不可用與拒絕身份的狀態不同。Authentication 正常尚須查 command authorization 和 accounting。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

method list、group、source VRF/interface、shared secret、timeout/reject、Console 安全回退。

#### 實務案例

集中服務中斷後只有預設本機管理員可登入。先確認設計的 Console 回復路徑和 VTY 套哪個列表。

#### Cisco CLI／對應操作

查 show running-config 的 aaa/line 部分、show aaa servers；平台支援時才執行受控 test aaa group 命令。

#### 驗證

查看 Server Logs、回應類型、VTY 來源與具名的使用者角色。

#### 故障排查

先測可達及安全渠道，再查看共享秘密、身份、權限和 accounting。

#### 常見錯誤

測試以正式帳號反覆撞鎖；誤用 local fallback 來繞過拒絕。

#### 實驗及文字推演

LAB-ADV-007，針對 reject/timeout/authorization 三個樣本。

[LAB-ADV-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-007)

#### 複習摘要

AAA 要知道失敗點是身份、權限還是服務本身。

#### 相關 Topic ID

先修 NEW-039, NEW-040。前後相聯 NEW-039, NEW-040。

考綱對照 ENARSI v1.1 3.1, 4.1, 4.1.a, 4.1.b, 4.1.c。

---

## NEW-065
### Control plane policing

階段 ENARSI

#### 學習目標

診斷 CoPP 的保護範圍與過度限制。

#### 入門說明

CoPP 用匹配及 policer 保護送本機控制平面的流量。SSH、SNMP、OSPF、EIGRP、BGP 等可能屬不同 class。部分硬件的預設 policer 獨立於自訂 policy。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

CoPP 用匹配及 policer 保護送本機控制平面的流量。SSH、SNMP、OSPF、EIGRP、BGP 等可能屬不同 class。部分硬件的預設 policer 獨立於自訂 policy。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

CPU punt、Policer、class counters、control-plane、NMS、Routing Control。

#### 實務案例

變更後管理還可用但 OSPF 不穩。查控制面 policer、Hello 遺失及 CPU 同時段。

#### Cisco CLI／對應操作

先用 show policy-map control-plane、show processes cpu sorted 讀取。配置變更按照平台固定 Class 與硬件指引。

#### 驗證

對照 offered、conformed/drop、CPU、鄰接次數及實體 Link counters。

#### 故障排查

分短時流量暴增、配置門檻錯、鄰接本身參數問題，讓證據互相佐證。

#### 常見錯誤

放寬所有 policer 作為測試；把轉發流量當作每包 punt。

#### 實驗及文字推演

LAB-ADV-007 以已合成的 hit counters 寫修正建議及風險。

[LAB-ADV-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-007)

#### 複習摘要

CoPP 設計要讓合法控制流量可用且 CPU 有保護。

#### 相關 Topic ID

先修 NEW-041。前後相聯 NEW-041, NEW-074。

考綱對照 ENCOR v1.2 5.2, 5.2.a, 5.2.b / ENARSI v1.1 3.3。
