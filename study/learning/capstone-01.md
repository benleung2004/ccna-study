# CAPSTONE 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-071
### Campus network build from scratch

階段 Capstone

#### 學習目標

把 Campus、VLAN、STP、L3 Router、FHRP 組成可驗收小網。

#### 入門說明

先定 VLAN/IP 計劃、冗餘與安全邊界；依接入、Trunk、STP、SVI、路由、策略分階段建立。每次停用一段驗證預期替代路徑。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

先定 VLAN/IP 計劃、冗餘與安全邊界；依接入、Trunk、STP、SVI、路由、策略分階段建立。每次停用一段驗證預期替代路徑。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

Design、VLAN、LACP、STP、OSPF、Default Gateway、ACL、rollback。

#### 實務案例

兩部接入與兩部閘道提供管理、員工分段，先驗隔離和服務再驗故障。

#### Cisco CLI／對應操作

重用 LAB-FND-003、005、006 與 LAB-ENCOR-001，按每段的準確接口號組合；FHRP 機型要支援。

#### 驗證

以驗收矩陣記 uplink、STP、Gateway、Routing Table、ACL、用戶 ping、故障時間。

#### 故障排查

按基礎轉送順序排障，一個故障一個證據。

#### 常見錯誤

一次套所有命令；沒有版本、拓撲與回程紀錄；只驗 ping。

#### 實驗及文字推演

以紙上 2 Access、2 Distribution；超過記憶體可把驗證拆成兩次小拓撲。

#### 複習摘要

從可驗收的最小路徑開始，再加依賴。

#### 相關 Topic ID

先修 NEW-014, NEW-023, NEW-024, NEW-030, NEW-041。前後相聯 NEW-014, NEW-023, NEW-024, NEW-030, NEW-041, NEW-073。

---

## NEW-072
### Multi-protocol routing failure scenario

階段 Capstone

#### 學習目標

在多協定故障中分辨鄰接、回流、路由與 VRF。

#### 入門說明

按收包 VRF → 目的 Prefix → 安裝來源 → next hop → 遠端路徑順序排查。每次重分佈須確認 tag、Metric、policy 和回程。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

按收包 VRF → 目的 Prefix → 安裝來源 → next hop → 遠端路徑順序排查。每次重分佈須確認 tag、Metric、policy 和回程。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

OSPF、EIGRP、BGP、VRF、route map、tag、longest match、測試來源。

#### 實務案例

分部只能到共用 DNS、不能到私網服務，先確定兩個目標在哪張表與哪個邊界被過濾。

#### Cisco CLI／對應操作

綜合 show vrf、show ip route vrf、show bgp、show ip ospf neighbor、show route-map。

#### 驗證

繪製 Prefix 來源及裝入路由後的 next hop，標示故障點。

#### 故障排查

逐跳比對安裝來源與帶／不帶 VRF 的查詢結果，避免用管理網 ping 代替服務驗證。

#### 常見錯誤

把錯 VRF 問題以 redist 修復；無審查就雙向放行所有路由。

#### 實驗及文字推演

組合 LAB-ADV-002、003、004 的文字輸出，留下 hypothesis、Evidence、change verify。

[LAB-ADV-002](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-002)

#### 複習摘要

先找查表上下文和證據，再改最小範圍。

#### 相關 Topic ID

先修 NEW-052, NEW-053, NEW-054, NEW-057, NEW-060。前後相聯 NEW-052, NEW-053, NEW-054, NEW-057, NEW-060, NEW-074。

---

## NEW-073
### Full ENCOR mock assessment

階段 Capstone

#### 學習目標

進行 ENCOR 實作自評並記錄知識缺口。

#### 入門說明

把測試拆成架構、虛擬化、基礎設施、Assurance、安全、Automation，用輸出判讀及設定驗收評分。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

把測試拆成架構、虛擬化、基礎設施、Assurance、安全、Automation，用輸出判讀及設定驗收評分。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

考綱、目標比重、partial credit、evidence、repeatable labs。

#### 實務案例

用模擬校園：既有 VLAN 通，新加入 SVI 不通；給 L2/L3 證據及 Automation 提供的 JSON 配置差異。

#### Cisco CLI／對應操作

讀 LAB-FND-003、LAB-ENCOR-001、LAB-ADV-006、LAB-ADV-008 的 CLI。

#### 驗證

每項需交「預期、實際、差異、下次驗證」。

#### 故障排查

先補缺失證據，遇不支援平台註明所查文件和文字替代。

#### 常見錯誤

背固定選項；無證據把自己標為 Mastered。

#### 實驗及文字推演

60 分鐘：20 分架構與 Routing、15 分 Assurance、15 分安全與 Automation、10 分回顧。

#### 複習摘要

把錯誤對應 Topic ID，寫下一個可證實的練習。

#### 相關 Topic ID

先修 NEW-071, NEW-049, NEW-087, NEW-090。前後相聯 NEW-071, NEW-049, NEW-087, NEW-090。

---

## NEW-074
### Full ENARSI mock assessment

階段 Capstone

#### 學習目標

進行 ENARSI 路由、VPN、Security 與 Services 交叉排障。

#### 入門說明

先把題目區分為控制平面建立、資料平面轉送、策略及量測。將所有證據按入口、VRF、路由、隧道、回程排列。

#### 技術為何存在

策略讓 Router 只接受需求內的 Prefix，並按日常與故障情況選擇可解釋的邊界。

#### 運作原理

先把題目區分為控制平面建立、資料平面轉送、策略及量測。將所有證據按入口、VRF、路由、隧道、回程排列。

Prefix-list 檢查網路及匹配長度，route-map 按 sequence 比對並套動作。不同套用場合的 deny、match 或 not matched 行為須查該功能。重分佈把路由轉成另一協定的新表示。

#### 重要概念

ENARSI 藍圖、受控更改、prefix proof、Tunnel counters、syslog/SLA。

#### 實務案例

分部私網偶爾無法跨 VPN。先查看 IKE/ESP 與 OSPF/BGP 狀態，找同一時間的時序。

#### Cisco CLI／對應操作

選 show crypto ikev2 sa/show crypto ipsec sa、show ip route vrf、show track、show logging。

#### 驗證

交基線、故障樣本、證據、單一修正、復原計劃。

#### 故障排查

確認迴圈、缺路由、VRF 錯誤、selector 及 underlay 等互相競爭的假設。

#### 常見錯誤

從故障症狀直接猜配置；一次同時清鄰居和加配置。

#### 實驗及文字推演

60 分鐘使用 LAB-ADV-001 至 007 的情境各挑一個，按證據先後答題。

[LAB-ADV-001](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-001)

#### 複習摘要

用證據取代猜測，測試與既有學習狀態分開。

#### 相關 Topic ID

先修 NEW-072, NEW-062, NEW-065, NEW-069, NEW-096。前後相聯 NEW-072, NEW-062, NEW-065, NEW-069, NEW-096。
