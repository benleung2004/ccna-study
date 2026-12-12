# ENCOR 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-043
### Infrastructure security troubleshooting

階段 ENCOR

#### 學習目標

區分接入、轉送、控制面和管理面的安全故障。

#### 入門說明

安全功能在不同處理階段執行。症狀如 HTTPS timeout 可能來自未授權、ACL、控制面限速或服務本身。

#### 技術為何存在

安全功能在不同處理階段執行。症狀如 HTTPS timeout 可能來自未授權、ACL、控制面限速或服務本身。

#### 運作原理

安全功能在不同處理階段執行。症狀如 HTTPS timeout 可能來自未授權、ACL、控制面限速或服務本身。

#### 重要概念

ACL counters、AAA logs、CoPP、DAI、Port Security、治理。

#### 實務案例

限定來源的 SSH 一般表現只影響管理方式而非普通轉送，需查實際 ingress 和 VTY。

#### Cisco CLI／對應操作

先用 show ip access-lists、show logging、show aaa servers 取基線；避免以移除防護作一般測試。

#### 驗證

對照允許與拒絕樣本的命中、時序和登入狀態。

#### 故障排查

查角色、policy attachment、direction 和狀態；對錯誤規則用單一經核准變更。

#### 常見錯誤

一次更改多項防護或用暫時全開的方式定位。

#### 實驗及文字推演

LAB-ADV-007；三個匿名樣本依安全層級分類並驗證。

[LAB-ADV-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-007)

#### 複習摘要

先找政策套用點，再問通過或拒絕的證據。

#### 相關 Topic ID

先修 NEW-041, NEW-042。前後相聯 NEW-041, NEW-042。

---

## NEW-044
### Python fundamentals

階段 ENCOR

#### 學習目標

用 Python 讀出設備清單並檢查結果。

#### 入門說明

list 有序，dict 以 key 查值，if 決定流程，for 迭代，function 封裝處理。json.loads 把 JSON 轉 Python 結構，驗證型別後才使用。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

list 有序，dict 以 key 查值，if 決定流程，for 迭代，function 封裝處理。json.loads 把 JSON 轉 Python 結構，驗證型別後才使用。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

list/dict、function、exceptions、module、json、HTTP client 回應。

#### 實務案例

讀交換器清單只列 admin up 但 oper down 的介面，輸出可追蹤裝置與介面。

#### Cisco CLI／對應操作

以 python3 執行離線程式，用 with open(...) as handle、json.load(handle)。

#### 驗證

核對輸入長度、欄位、空清單、缺鍵及預期命中。

#### 故障排查

先重現 parser／schema error，再核對 filter 使用的字串或 boolean。

#### 常見錯誤

把 'false' 當 False；例外時靜默；未檢查結果寫回正式環境。

#### 實驗及文字推演

LAB-ADV-008；同一資料加一行空欄，核對程式會連記錯誤。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

從資料型別、輸入證據到可驗證輸出。

#### 相關 Topic ID

先修 OLD-087。前後相聯 OLD-087, NEW-049。

考綱對照 ENCOR v1.2 6.1。

---

## NEW-045
### JSON YAML XML

階段 ENCOR

#### 學習目標

比較 JSON、YAML、XML 的資料模型。

#### 入門說明

JSON object/array 幾乎直映 dict/list；YAML 需防縮排和隱式型別造成解讀差異；XML 對元素、屬性、命名空間具明確規則。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

JSON object/array 幾乎直映 dict/list；YAML 需防縮排和隱式型別造成解讀差異；XML 對元素、屬性、命名空間具明確規則。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

schema、namespace、array、object、boolean、nullable、serialization。

#### 實務案例

同一 VLAN inventory 可作 JSON API payload 或 YAML input，不變的是 schema 的欄位要求。

#### Cisco CLI／對應操作

python3 -m json.tool input.json 檢查通用 JSON；XML/YAML 使用適用的 parser 和資料 schema。

#### 驗證

以 parser、欄位驗證、sample count 和 public schema 校驗。

#### 故障排查

抓語法、型別、schema、semantic mismatch；例如 tags 的 array 被序列化為字串。

#### 常見錯誤

JSON 尾逗號／單引號，或 YAML 自動將期待字串解讀成另一型別。

#### 實驗及文字推演

把三台設備的清單各寫成 JSON、YAML、XML，確認語意不變。

#### 複習摘要

格式可交換，資料型別與規格才決定含義。

#### 相關 Topic ID

先修 OLD-087。前後相聯 OLD-087, NEW-046, NEW-048。

考綱對照 CCNA v1.1 6.7 / ENCOR v1.2 6.2。

---

## NEW-046
### REST APIs and HTTP

階段 ENCOR

#### 學習目標

判讀 REST API 的 Method、URI、狀態和結果。

#### 入門說明

REST 常用 HTTP resource。GET 應是讀取；PUT 典型為替換；PATCH 更新部分；202 通常是已接受，工作尚須跟進；HTTP status 與 payload 共同判斷。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

REST 常用 HTTP resource。GET 應是讀取；PUT 典型為替換；PATCH 更新部分；202 通常是已接受，工作尚須跟進；HTTP status 與 payload 共同判斷。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

URI、headers、JSON、pagination、task ID、idempotency、ETag。

#### 實務案例

控制器回 202 後先查 task endpoint，再讀設備 operational state。

#### Cisco CLI／對應操作

curl --fail-with-body -sS -H 'Accept: application/json' https://example.test/inventory 只示範格式。

#### 驗證

比較 status、response body、頁數、權限及設備讀回。

#### 故障排查

先排 DNS/TLS，再看 401/403、URL 版本、JSON schema、rate limit。

#### 常見錯誤

以成功 HTTP 當配置落地；在日誌留下 Token；將 sandbox 主機當正式主機。

#### 實驗及文字推演

LAB-ADV-008，比對四種模擬回應。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

Method 決定動作，response 和 state 決定結果。

#### 相關 Topic ID

先修 OLD-086, NEW-045。前後相聯 OLD-086, NEW-045, NEW-047, NEW-049。

考綱對照 CCNA v1.1 6.5。

---

## NEW-048
### YANG data models

階段 ENCOR

#### 學習目標

透過 YANG tree 理解接口欄位及約束。

#### 入門說明

YANG module 定義容器、list 和 key、leaf、型別與約束；config/state 可同模組分路徑。協定以此模型傳資料，不直接由模型送封包。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

YANG module 定義容器、list 和 key、leaf、型別與約束；config/state 可同模組分路徑。協定以此模型傳資料，不直接由模型送封包。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

Container、list、key、leaf、augment、namespace、revision、config false。

#### 實務案例

接口模型在版本更新後新增 leaf，腳本仍應按支援場景讀取並保留容錯。

#### Cisco CLI／對應操作

讀平台模型，如 [IETF interfaces](https://www.rfc-editor.org/rfc/rfc8343)，比較 ietf-interfaces 與 Cisco native module。

#### 驗證

檢查 revision、schema 能讀到的 keys、狀態欄與 expected config。

#### 故障排查

區分 API 認證正常但 schema path 錯、key 漏及 list 名誤。

#### 常見錯誤

把 YANG 當 JSON；只靠範例猜全部欄位名稱。

#### 實驗及文字推演

在模型中標出 interface list 的 key，以及一個 config=false 欄位。

#### 複習摘要

模型定結構與限制，API 負責存取。

#### 相關 Topic ID

先修 NEW-045。前後相聯 NEW-045, NEW-047。

考綱對照 ENCOR v1.2 6.3。

---

## NEW-047
### NETCONF and RESTCONF

階段 ENCOR

#### 學習目標

比較 NETCONF RPC 與 RESTCONF 資源。

#### 入門說明

NETCONF 通常在 SSH 830 用 XML RPC、hello capabilities 和 datastore 操作。RESTCONF 以 HTTPS 方法管理 YANG-defined 資源，可用 XML 或 JSON，交易語意按實作。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

NETCONF 通常在 SSH 830 用 XML RPC、hello capabilities 和 datastore 操作。RESTCONF 以 HTTPS 方法管理 YANG-defined 資源，可用 XML 或 JSON，交易語意按實作。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

NETCONF、RESTCONF、YANG、RPC、running/candidate、capabilities、edit-config。

#### 實務案例

只讀收集兩台 Router 的 interfaces state，先查支援的 YANG revision、list key 和 namespace。

#### Cisco CLI／對應操作

IOS XE 支援時採 netconf-yang 或 restconf，僅在隔離 Lab 用安全 HTTPS/SSH 和測試 AAA。

#### 驗證

show netconf-yang sessions（支援時）、NETCONF hello、RESTCONF status 與資料內容。

#### 故障排查

先核對服務啟動、身份權限、transport、capabilities/model path。

#### 常見錯誤

把 RESTCONF 等同全部 REST API；以為所有 NETCONF server 有 candidate datastore。

#### 實驗及文字推演

閱讀一份 NETCONF get 與 RESTCONF GET 同介面示例，指出資源、key、config/state。

#### 複習摘要

協定不同，資料模型可以共用。

#### 相關 Topic ID

先修 NEW-046, NEW-048。前後相聯 NEW-046, NEW-048。

考綱對照 ENCOR v1.2 4.6。

---

## NEW-049
### Ansible / automation concepts

階段 ENCOR

#### 學習目標

比較 agent 與 agentless 的操作和依賴。

#### 入門說明

Agent 可在被管端長駐收取策略，Agentless 由控制節點使用 SSH/API 等進入。可重複的工程流程要管理 inventory、desired state、diff、驗證和異常。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

Agent 可在被管端長駐收取策略，Agentless 由控制節點使用 SSH/API 等進入。可重複的工程流程要管理 inventory、desired state、diff、驗證和異常。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

Agent、agentless、Ansible、inventory、idempotence、preview、IaC。

#### 實務案例

對兩台 Lab switch 讀同一命令，比較裝置名稱及 operational outputs。

#### Cisco CLI／對應操作

用 cisco.ios.ios_command 和範例 inventory 只讀收集；--check 並非所有 module/action 都可替代真實測試。

#### 驗證

查 syntax、recap、stdout per host 和實際狀態。

#### 故障排查

逐台確定 scope、連線參數、模組支援和錯誤理由。

#### 常見錯誤

從「changed=0」推論所有配置皆正確；共用 root 或管理密碼。

#### 實驗及文字推演

LAB-ADV-008；在 mock inventory 列出無回應設備和差異。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

比較部署成本與可觀測性，保持變更可核對。

#### 相關 Topic ID

先修 NEW-044, NEW-046。前後相聯 NEW-044, NEW-046, NEW-073。

考綱對照 CCNA v1.1 6.6 / ENCOR v1.2 6.7。

---

## NEW-087
### Catalyst Center 設定與 Assurance

階段 ENCOR

#### 學習目標

以 Assurance 證據定位共同故障域。

#### 入門說明

Assurance 將裝置、用戶端、拓撲和 Telemetry 關聯，讓管理員縮小影響範圍。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

Assurance 收集遙測和事件，以拓撲和時間關聯。用 client 或 device 健康檢視形成假設，再從底層設備讀回核實。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

基線、Client 360、Device health、Assurance、事件關聯。

#### 實務案例

分部有多個無線用戶端同時斷線時，可先看共同 AP、Switch uplink、Authentication 和 DHCP 服務。

#### Cisco CLI／對應操作

以測試環境的 Web UI 進行。查底層交換器時使用 show interfaces counters errors 等只讀命令。

#### 驗證

按時段、site、裝置和用戶端查看健康資料，再對照設備實況。

#### 故障排查

先固定故障時間與對象，再以對照群組區分單端點、站點、服務或共同連線。

#### 常見錯誤

一個健康分數不能定位根因。AI 建議須以介面、Routing Table 或日誌驗證。

#### 實驗及文字推演

文字 Lab：某時段同一 AP 的 20 個用戶端全掉線，另一 AP 正常。列出兩個假設及可排除每個假設的證據。

#### 複習摘要

Assurance 收集遙測和事件，以拓撲和時間關聯。用 client 或 device 健康檢視形成假設，再從底層設備讀回核實。

#### 相關 Topic ID

先修 NEW-036, OLD-088。前後相聯 NEW-036, OLD-088, NEW-050, NEW-096。

考綱對照 ENCOR v1.2 4.5。

---

## NEW-050
### Cisco controller APIs and AI operations concepts

階段 ENCOR

#### 學習目標

驗證控制器 API 與 AI 工作結果。

#### 入門說明

控制器將設備 inventory、意圖和 telemetry 提供給 API。AI 可綜合並提出建議，但若缺時間、來源或設備 ID，需取原始證據再判斷。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

控制器將設備 inventory、意圖和 telemetry 提供給 API。AI 可綜合並提出建議，但若缺時間、來源或設備 ID，需取原始證據再判斷。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Catalyst Center、SD-WAN Manager、Intent API、task、read-only、grounding。

#### 實務案例

生成助手說 uplink 不穩，核對對應裝置、接口、時區、CRC 增量、Syslog 與故障時間。

#### Cisco CLI／對應操作

從 Cisco [Catalyst Center API](https://developer.cisco.com/docs/catalyst-center/) 查版本和只讀 endpoint。用隔離資料模擬 Auth 與 response。

#### 驗證

核對 HTTP/schema、inventory scope、原始輸出、狀態查詢。

#### 故障排查

以相同時窗抽查樣本，反證 AI 可能的另一個原因。

#### 常見錯誤

把 AI 文字主張當可寫入工單的證據；傳送正式站點資訊。

#### 實驗及文字推演

對一段模擬 CPU high 建議補兩份獨立證據及回復方法。

#### 複習摘要

API 提供資料，AI 形成假設，誰能改 config 按實際授權。

#### 相關 Topic ID

先修 NEW-046, NEW-087。前後相聯 NEW-046, NEW-087。

---

## NEW-084
### QoS 設定判讀與 LLQ

階段 ENCOR

#### 學習目標

從 QoS 設定判讀分類、排程及整形的分工。

#### 入門說明

QoS 在搶同一出口時提供可預測的排程。LLQ 優先處理選定流量，shaping 先把超額 burst 排隊再按速率放行。

#### 技術為何存在

QoS 用於在擁塞時按服務目標選擇優先處理，並讓合約速率或政策可量測。

#### 運作原理

可把 class-map 匹配後的流量交 MQC policy-map。父層 Shaping 反映鏈路合約，子層 LLQ 反映延遲需求，觀察每個 class 的遺失。

先在信任邊界確認標記，再讓所選出口策略分類。Queue 動作在擁塞時影響順序。整形可能增加延遲但緩和 burst，而 policing 對超額流量可直接丟棄或重標。

#### 重要概念

MQC、DSCP、LLQ、priority、queue drops、shaping／policing。

#### 實務案例

電話需要低遲延，WAN 合約速率可能低於實體介面速率。可先在父策略整形，再由子策略採用 priority queue（視平台）。

#### Cisco CLI／對應操作

以 class-map 配對 DSCP，policy-map 設 priority 或 shape average，從介面輸出方向套用 service-policy。先按測試平台核對語法。

#### 驗證

show policy-map interface，核對分類命中、queue drops、設定的速率和策略方向。

#### 故障排查

聲音抖動時比較 queue drops 和 jitter。EF 無命中時先查 ingress 標記、policy 套用方向與 class 順序。

#### 常見錯誤

Marking 不等於排程。Shaping 可能加大延遲，policing 可直接處理超額流量，配置前需辨別用途。

#### 實驗及文字推演

文字 Lab：上聯 1 Gbps、合約 100 Mbps，說明父層 shaping 和子層 voice priority 分別解決哪個問題。

#### 複習摘要

可把 class-map 匹配後的流量交 MQC policy-map。父層 Shaping 反映鏈路合約，子層 LLQ 反映延遲需求，觀察每個 class 的遺失。

#### 相關 Topic ID

先修 NEW-008。前後相聯 NEW-008。

考綱對照 CCNA v1.1 4.7 / ENCOR v1.2 1.4。

---

## NEW-085
### LISP 與 VXLAN

階段 ENCOR

#### 學習目標

說明 LISP mapping 與 VXLAN 封裝。

#### 入門說明

LISP 將端點識別 EID 與路由位置 RLOC 分離。VXLAN 用 VNI 標記 overlay，把內層 frame 放進 UDP/IP 封裝交由 underlay 傳送。

#### 技術為何存在

實體拓撲、租戶隔離與控制政策可分層設計，讓不同服務在共用傳輸建設上獨立管理。

#### 運作原理

使用 LISP 的 Fabric 可向 mapping system 取得 EID 所在 RLOC。VXLAN 的 UDP overlay 可跨 IP fabric，VTEP 加除 VXLAN 標頭並根據 VNI 分隔租戶。

先提供可達、可量測的 underlay。Overlay endpoint 依租戶或服務資訊決定目的 VTEP/Tunnel，經 underlay 轉送外層封包。控制平面如何學習對端和政策，依 Fabric 架構而變。

#### 重要概念

EID、RLOC、VNI、VTEP、NVE、UDP 封裝、MTU。

#### 實務案例

資料中心的兩台宿主機可以位在不同 L3 網段，但參與同一 VXLAN VNI。若 VTEP 彼此不可達，overlay 會失效。

#### Cisco CLI／對應操作

平台具備 VXLAN 時，依平台建立 VTEP/NVE、VNI 與 VLAN 對應。LISP 的配置依角色與 Fabric 架構而異。

#### 驗證

NX-OS 練習環境使用 show nve peers、show nve vni，並檢查 VTEP underlay 路由。

#### 故障排查

先測 VTEP 之間的路由及 MTU，再查 VNI、對端狀態及端點學習。

#### 常見錯誤

Underlay 的 IP 路徑與 overlay 的租戶 ID 要分開閱讀。VXLAN 封裝增加 MTU 開銷。

#### 實驗及文字推演

文字 Lab：畫出 VLAN→VNI→VTEP→Underlay→VTEP 的路徑。標出外層與內層目的位址。

#### 複習摘要

使用 LISP 的 Fabric 可向 mapping system 取得 EID 所在 RLOC。VXLAN 的 UDP overlay 可跨 IP fabric，VTEP 加除 VXLAN 標頭並根據 VNI 分隔租戶。

#### 相關 Topic ID

先修 NEW-017, NEW-021。前後相聯 NEW-017, NEW-021。

考綱對照 ENCOR v1.2 1.3, 1.3.a, 1.3.b, 2.3, 2.3.a, 2.3.b。

---

## NEW-086
### PTP 與 NTP 設定判讀

階段 ENCOR

#### 學習目標

比較 NTP 與 PTP 的時鐘同步。

#### 入門說明

NTP 估計 offset 和 delay，選可用的參考源。PTP 結合精準時間戳與特定 clock 角色，支援需要較緊時間要求的環境，精度受網路與硬件規格。

#### 技術為何存在

Assurance 用多種證據重建從端點到服務的故障時間線，讓操作人員可以重作及反證猜測。

#### 運作原理

NTP 估計 offset 和 delay，選可用的參考源。PTP 結合精準時間戳與特定 clock 角色，支援需要較緊時間要求的環境，精度受網路與硬件規格。

先建立正常基線及時間同步。設備提供 event log、counter、echo probe 和流量紀錄，服務平台按 interface、client、site、時間關聯。每種來源有採樣或時段限制。

#### 重要概念

Stratum、offset、jitter、Grandmaster、Boundary Clock、Transparent Clock、clock role。

#### 實務案例

要在多台設備對照故障事件，只需時間需求容許的同一來源。對需要精密對時的服務另核查 PTP 硬件能力。

#### Cisco CLI／對應操作

ntp server 192.0.2.9；PTP profile、域和角色按機型及產業 profile 配置。

#### 驗證

show ntp associations、show ntp status、平台支援的 show ptp clock。

#### 故障排查

先查來源可達、角色、時間和 profile，再驗 offset 是否穩定。

#### 常見錯誤

把低 stratum 當唯一品質證明；盲在全部介面啟用 PTP。

#### 實驗及文字推演

讀兩個 peer 的 offset/jitter，指出為何同時需要查看已選 source。

#### 複習摘要

NTP/PTP 按精度要求與設備支援選擇，以觀測確認。

#### 相關 Topic ID

先修 OLD-080。前後相聯 OLD-080。

考綱對照 ENCOR v1.2 3.3, 3.3.a。

---

## NEW-088
### REST API 安全

階段 ENCOR

#### 學習目標

避免 API credential 錯用並分辨驗證和授權。

#### 入門說明

TLS 建立加密通道並驗證對方，Token/憑證識別 client，RBAC 限制可做之事，稽核和期限協助追查及撤銷。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

TLS 建立加密通道並驗證對方，Token/憑證識別 client，RBAC 限制可做之事，稽核和期限協助追查及撤銷。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

TLS cert、Bearer、token lifetime、RBAC、mTLS、401/403、secret manager。

#### 實務案例

外部應用只需讀 inventory，使用專用唯讀服務角色及到期流程。

#### Cisco CLI／對應操作

使用核對 server identity 的 HTTPS。所有示例指向合成端點，API token 使用變數與治理工具管理。

#### 驗證

核對 HTTP status、cert chain、Scope、audience、expiry 與審計。

#### 故障排查

401 查身份／Token，403 查角色／授權。先驗證機型和 API 有無該保護。

#### 常見錯誤

curl -k 作一般方式；提交真 credential；把管理 API 對外開放來解決可達性。

#### 實驗及文字推演

用 401/403/200 樣本寫出下一個查核和可見資料。

#### 複習摘要

TLS 保護通道，身份和權限另行驗證。

#### 相關 Topic ID

先修 NEW-046。前後相聯 NEW-046。

考綱對照 ENCOR v1.2 5.3。

---

## NEW-089
### 安全設計、TrustSec 與 MACsec

階段 ENCOR

#### 學習目標

區分安全設計中的身份標籤與鏈路加密。

#### 入門說明

TrustSec 以 SGT 等方式表達群組政策。MACsec 保護支援的以太網鏈路，依 MKA 等完成 key agreement。NGFW/Endpoint 防護作用範圍不同。

#### 技術為何存在

TrustSec 以 SGT 等方式表達群組政策。MACsec 保護支援的以太網鏈路，依 MKA 等完成 key agreement。NGFW/Endpoint 防護作用範圍不同。

#### 運作原理

TrustSec 以 SGT 等方式表達群組政策。MACsec 保護支援的以太網鏈路，依 MKA 等完成 key agreement。NGFW/Endpoint 防護作用範圍不同。

#### 重要概念

SGT、SGACL、MACsec、MKA、THREAT 防護、Segment、Endpoint。

#### 實務案例

同一 Switch 上不同身份的用戶需要不同政策，跨兩座機房光纖另有鏈路保密要求。

#### Cisco CLI／對應操作

在支援實驗平台選安全配置，核對 die/ASIC、License、interface Role。讀 show cts role-based permissions 和 show mka sessions（若支援）。

#### 驗證

查標籤和對應政策、MKA/Secure Association 狀態及預期正常流量。

#### 故障排查

分角色識別、政策分佈、Link encryption、回程與兼容設備。

#### 常見錯誤

將 SGT 當 VLAN 或加密、將 MACsec 當端對端 ISP 資料防護。

#### 實驗及文字推演

畫出防火牆、終端策略、Group Policy 與 Link 加密的作用邊界。

#### 複習摘要

Identity segmentation 和 Link confidentiality 分開部署及驗證。

#### 相關 Topic ID

先修 NEW-081, NEW-039。前後相聯 NEW-081, NEW-039。

考綱對照 ENCOR v1.2 5.4, 5.4.a, 5.4.b, 5.4.c, 5.4.d。

---

## NEW-090
### EEM Applet

階段 ENCOR

#### 學習目標

建立事件觸發的只記錄 EEM applet。

#### 入門說明

EEM 將設備事件與一組 action 結合。Syslog 觸發適合事件記錄，需限制範圍避免重覆匹配產生迴圈。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

EEM 將設備事件與一組 action 結合。Syslog 觸發適合事件記錄，需限制範圍避免重覆匹配產生迴圈。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

Applet、event detector、action sequence、pattern、rate、API 容錯。

#### 實務案例

Lab uplink 波動時 EEM 發一筆標記事件，方便統對時間。

#### Cisco CLI／對應操作

event manager applet LAB-LINK；event syslog pattern "LINEPROTO.*down"；action 1.0 syslog msg "LAB link event"。隔離環境使用。

#### 驗證

show event manager policy registered、show event manager history events、show logging。

#### 故障排查

未觸發時先讀原 Syslog 模式、case、事件時間；避免擴大到所有訊息。

#### 常見錯誤

觸發與輸出文字相同造成迴圈；直接自行修復正式配置而欠缺授權。

#### 實驗及文字推演

LAB-ADV-008 只記錄一個接口事件，查 register/history 並移除。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

事件匹配要窄，行為可讀回及移除。

#### 相關 Topic ID

先修 OLD-005, NEW-036。前後相聯 OLD-005, NEW-036, NEW-073。

考綱對照 ENCOR v1.2 6.6。
