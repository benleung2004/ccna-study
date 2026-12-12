# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-078
### 網路設備、PoE 與邊緣接入

階段 CCNA Foundation

#### 學習目標

能按資料路徑辨認設備，以及安排 PoE 與 VLAN。

#### 入門說明

端點發送或接收，L2 Switch 轉送本地 frame，L3 Switch/Router 連 Prefix。AP 提供 RF 接入，Firewall 執行政策。PoE 先偵測合規受電端再分配功率，實體供電預算可能限制連線。

#### 技術為何存在

端點發送或接收，L2 Switch 轉送本地 frame，L3 Switch/Router 連 Prefix。AP 提供 RF 接入，Firewall 執行政策。PoE 先偵測合規受電端再分配功率，實體供電預算可能限制連線。

#### 運作原理

端點發送或接收，L2 Switch 轉送本地 frame，L3 Switch/Router 連 Prefix。AP 提供 RF 接入，Firewall 執行政策。PoE 先偵測合規受電端再分配功率，實體供電預算可能限制連線。

#### 重要概念

NGFW、IPS、Endpoint、PoE PSE/PD、Voice VLAN、AP uplink、Port-channel。

#### 實務案例

電話和攝影機接入同一交換器时，分別核對 Power Budget、Access/Voice 設定與設備需要的接入政策。

#### Cisco CLI／對應操作

在支援 Catalyst 以 switchport mode access、switchport access vlan 42 配置資料 VLAN。電話可另設 switchport voice vlan 43。

#### 驗證

show power inline、show interfaces switchport、show mac address-table。

#### 故障排查

先檢 Link/PoE，核對設備類型的 VLAN 和上聯需求，再查 IP 及應用。

#### 常見錯誤

把 AP uplink 一律當 Access；忽略 PoE budget；單看線材亮燈判定設備已有服務。

#### 實驗及文字推演

設計 6 台電話和 4 個 AP 的接入清單，逐項列電力、VLAN、驗證證據。

#### 複習摘要

角色依流量與供電需求辨認，先驗硬件再驗邏輯。

#### 相關 Topic ID

先修 OLD-018, OLD-025。前後相聯 OLD-018, OLD-025, NEW-079, NEW-020。

考綱對照 CCNA v1.1 1.1, 1.1.a, 1.1.b, 1.1.c, 1.1.d, 1.1.e, 1.1.f, 1.1.g, 1.1.h, 2.1, 2.1.a, 2.1.b, 2.1.c / CCNA v2.0 2.2, 2.2.a, 2.2.b, 2.2.c, 2.2.d, 2.2.e。

---

## NEW-079
### SOHO、WAN、Spine-leaf 與雲端服務模式

階段 CCNA Foundation

#### 學習目標

依規模、部署位置與責任邊界選拓撲。

#### 入門說明

Campus 常按 Access、Distribution、Core 劃分，兩層把功能合併。Spine-leaf 便於資料中心 leaf 間通訊。WAN 連接不同站點。

#### 技術為何存在

Layer 2 switch 在 VLAN 內依 MAC 送 frame；Layer 3 switch 加入路由能力。以 VLAN 和分層結構縮小故障影響範圍。

#### 運作原理

Spine/Leaf 讓每個 Leaf 接每個 Spine，使用 L3 ECMP 時要管理擴展與路由證據。WAN 雙上聯須檢查故障域是否獨立。

交換器先記錄來源 MAC 的入口，已知單播依 MAC table 轉送，未知單播及廣播按其 VLAN flood 到適用的其他埠。收到同一埠的已知目的不再送回該埠。動態項目逾時後重新學習。

#### 重要概念

Campus、Branch、SOHO、ECMP、Spine/Leaf、On-premises、IaaS/PaaS/SaaS。

#### 實務案例

分部雙上聯可降低單線故障，前提是兩路的電力、營運商或實體管道路徑有足夠獨立。IaaS 可管理 VM 內的 OS。

#### Cisco CLI／對應操作

此為架構判讀。用 show ip route 和 show interfaces 檢視路徑、備援與 Link 狀態。

#### 驗證

對照實體和邏輯拓撲、路由、電力與電信故障域。

#### 故障排查

一條線失效時確認流量切換，以及回程路由仍可用。

#### 常見錯誤

兩條線共用同一管道仍可能一起中斷。瀏覽器可用的應用服務通常由 SaaS 供應商管理底層 OS。

#### 實驗及文字推演

文字 Lab：畫兩個葉節點及兩個脊節點，再為分部規劃雙上聯，標記每個單點故障。

#### 複習摘要

Spine/Leaf 讓每個 Leaf 接每個 Spine，使用 L3 ECMP 時要管理擴展與路由證據。WAN 雙上聯須檢查故障域是否獨立。

#### 相關 Topic ID

先修 OLD-019, NEW-078。前後相聯 OLD-019, NEW-078, NEW-013。

考綱對照 CCNA v1.1 1.2, 1.2.a, 1.2.b, 1.2.c, 1.2.d, 1.2.e, 1.2.f。

---

## NEW-080
### WLC GUI、WLAN 與用戶端接入

階段 CCNA Foundation

#### 學習目標

對讀 WLC GUI 的 WLAN、Policy 與 AP 綁定。

#### 入門說明

管理員建立 SSID 及安全設定，再用 Policy Profile 綁定 client VLAN 與轉送方式。AP 所在 tag 決定被套用的 WLAN 及 policy。

#### 技術為何存在

無線用電波共享媒介，AP 提供接入。WLC 或管理平台把多個 AP 的配置和狀態集中處理，協助一致安全政策與故障定位。

#### 運作原理

管理員建立 SSID 及安全設定，再用 Policy Profile 綁定 client VLAN 與轉送方式。AP 所在 tag 決定被套用的 WLAN 及 policy。

Client 掃描後關聯並認證，之後才取得 IP 與 DNS。AP 和 WLC 的控制連線通常使用 CAPWAP。FlexConnect 的本地轉送和中央轉送視 WLAN policy 而定。

#### 重要概念

WLAN ID、SSID、Policy Profile、Policy Tag、WPA2-PSK、FlexConnect。

#### 實務案例

同一 SSID 在兩個 AP 可見，有些端點只在分部拿不到 IP。比對 AP policy tag 與本地 VLAN/Trunk。

#### Cisco CLI／對應操作

Catalyst 9800 依版本在 GUI 配置 WLAN、安全及 tag。沒有 controller 時以文字對照物件表。

#### 驗證

show wlan summary、show ap tag summary、show wireless client summary（支援時）。

#### 故障排查

由 AP join、SSID 廣播、關聯、認證延伸到 DHCP 和 DNS。留意本地與集中轉送路徑。

#### 常見錯誤

只建 SSID 不綁 policy；把 PSK 或 client 記錄貼到公開 Repo。

#### 實驗及文字推演

文字練習：兩個 AP 掛不同 tag，列為何相同 WLAN 的 client VLAN 不同及查核欄。

#### 複習摘要

WLAN 定義接入，Policy 決定使用哪個 VLAN 和轉送模式。

#### 相關 Topic ID

先修 OLD-089, NEW-007。前後相聯 OLD-089, NEW-007, NEW-037, NEW-042。

考綱對照 CCNA v1.1 1.11, 1.11.a, 1.11.b, 1.11.c, 1.11.d, 2.6, 2.7, 2.9, 5.10 / CCNA v2.0 1.5, 1.5.a, 1.5.b, 1.5.c, 1.5.d, 1.6。

---

## NEW-081
### 威脅、存取政策與密碼控管

階段 CCNA Foundation

#### 學習目標

辨認風險及按用途設存取控管。

#### 入門說明

威脅是可能造成損害的來源；弱點是可被利用的缺陷；緩解降低機會或影響。權限從身份、所需操作、記錄與撤銷建立。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

威脅是可能造成損害的來源；弱點是可被利用的缺陷；緩解降低機會或影響。權限從身份、所需操作、記錄與撤銷建立。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

least privilege、MFA、role、secret rotation、物理存取、日誌稽核。

#### 實務案例

外判巡檢人員只需唯讀和特定機櫃進入權。用具名帳號、時限與稽核記錄限制責任範圍。

#### Cisco CLI／對應操作

實驗設備用 hostname、SSHv2、username 範例與 login local。密碼使用個別強隨機 secret，實際管理身份由組織政策配置。

#### 驗證

show users、show ip ssh、檢查批准角色及 access logs。

#### 故障排查

查正式身分、權限、政策套用及有效期。密碼／金鑰問題先循復原管道，避免在文件記錄真實 secret。

#### 常見錯誤

共用管理帳號；把可逆的 Type 7 混淆成安全雜湊；缺乏 Console 復原途徑。

#### 實驗及文字推演

把「機櫃尾隨」、「管理密碼沿用」、「日誌缺失」各對應預防、偵測、復原。

#### 複習摘要

以最小權限、可追蹤身分及安全復原組成操作流程。

#### 相關 Topic ID

先修 OLD-084。前後相聯 OLD-084, NEW-089。

考綱對照 CCNA v1.1 5.1, 5.2, 5.4。

---

## NEW-082
### Remote-access 與 Site-to-site IPsec

階段 CCNA Foundation

#### 學習目標

區分 Remote Access 與 Site-to-site IPsec。

#### 入門說明

IPsec 以 IKE 建立金鑰與安全協商，再以 ESP 保護數據。Tunnel mode 通常把原 IP 封包包入外層。Remote Access 的端點之一是使用者設備。

#### 技術為何存在

VPN 將隔離或加密通訊放在共用底層上，便於連接站點或租戶。

#### 運作原理

IPsec 以 IKE 建立金鑰與安全協商，再以 ESP 保護數據。Tunnel mode 通常把原 IP 封包包入外層。Remote Access 的端點之一是使用者設備。

Underlay 提供 Tunnel endpoint 可達性。Overlay 透過封裝承載內部路由。使用 IPsec 時，IKE 的身份和演算法協商成功後，ESP SA 的加解密資料及 counters 才是數據平面的證據。

#### 重要概念

IKEv2、ESP、SA、traffic selector、tunnel/transport、VTI、NAT-T。

#### 實務案例

站點互 ping 公網邊界成功但私網不通，需查兩側保護前綴與 Security Association。

#### Cisco CLI／對應操作

使用版本核實的 IKEv2/IPsec 設定；文字案例先畫清楚 endpoints 和受保護路由。進階實作見 LAB-ADV-005。

#### 驗證

show crypto ikev2 sa、show crypto ipsec sa、show interfaces tunnel 0、路由查核。

#### 故障排查

先測 Underlay，再分開 IKE 狀態、IPsec counters、overlay 路由、來源與回程。

#### 常見錯誤

把 Tunnel up 當所有用戶流量受保護；將真實 PSK 放練習紀錄；把 GRE 當加密。

#### 實驗及文字推演

LAB-ADV-005；紙上為 A/B 擬定 protected subnets 和回程，說明兩種 SA 對故障範圍的意義。

[LAB-ADV-005](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-005)

#### 複習摘要

控制協商、數據加密和路由都是獨立的查核步驟。

#### 相關 Topic ID

先修 OLD-066。前後相聯 OLD-066, NEW-063。

考綱對照 CCNA v1.1 5.5 / CCNA v2.0 4.5。

---

## NEW-083
### Network Management、AI 與人工驗證

階段 CCNA Foundation

#### 學習目標

比較裝置、控制器、雲端、IaC 管理，並查核 AI 建議。

#### 入門說明

人先定義目標與證據，Automation 執行可重複步驟。AI 可整理輸出、提出假設或生成配置草稿。Agentic 方式可能連續規劃及使用工具，因此權限及核對點要明確。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

人先定義目標與證據，Automation 執行可重複步驟。AI 可整理輸出、提出假設或生成配置草稿。Agentic 方式可能連續規劃及使用工具，因此權限及核對點要明確。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

Device-based、controller、cloud-managed、IaC、predictive/ML、generative、agentic、human review。

#### 實務案例

讓 AI 整理虛構設備的 uplink counters，要求每個推論附原欄位和時段，再用人工抽查交叉比對。

#### Cisco CLI／對應操作

選只讀資料，先保存基線，CLI 可採 show interfaces counters errors。Prompt 用虛構／去識別資料，限制外部寫入。

#### 驗證

對照設備真實輸出、權限、篩選、時間、設備名稱和變更預覽。

#### 故障排查

把問題分為輸入缺漏、工具取錯資料、AI 推理錯誤及輸出未生效。

#### 常見錯誤

把 AI 信心語句當證據；無授權就交付真實拓撲或設定；把過時命令直接上線。

#### 實驗及文字推演

用兩段模擬輸出寫出限制明確、要求引證的 Prompt，再自行驗證一個建議。

#### 複習摘要

AI 協助形成假設，證據及核准由操作流程維持。

#### 相關 Topic ID

先修 OLD-086, OLD-088。前後相聯 OLD-086, OLD-088, NEW-100。

考綱對照 CCNA v1.1 6.1, 6.2, 6.3, 6.3.a, 6.3.b, 6.4 / CCNA v2.0 5.1, 5.2, 5.3。

---

## NEW-097
### DNS record 與名稱解析故障

階段 CCNA Foundation

#### 學習目標

從 DNS 類型、回應碼和 TTL 診斷解析。

#### 入門說明

A 回傳 IPv4，AAAA 回傳 IPv6，CNAME 指向別名目標，MX 指定郵件入口，NS 指定權威伺服器，PTR 用於反向查詢。

#### 技術為何存在

基礎服務提供取址、名稱、時間或管理證據，各自可靠才能減少跨層誤診。

#### 運作原理

Recursive Resolver 可快取正負回應。查 A/AAAA、CNAME、MX、NS 和 PTR 時要看 authority、CNAME 最終目標與 TTL。

端點需要合適 IP 與 Gateway。服務可能在遠端，需要轉送、ACL 及回程都成立。資料回來後依服務格式處理，例如 DNS 資源記錄有 TTL，DHCP 有租約。

#### 重要概念

Resolver、Authoritative、DNS RCODE、TTL、A/AAAA、PTR。

#### 實務案例

內部站點使用了 CNAME，但目標的 AAAA 過期。雙棧用戶端可能表現為部分連線失敗。

#### Cisco CLI／對應操作

用 dig www.example.test A、dig www.example.test AAAA、dig -x 192.0.2.9 讀回應。Router 依需要用 show hosts 查本地名稱資訊。

#### 驗證

檢查回應碼、ANSWER、authority 和 TTL，分別詢問指定 recursive DNS 和權威伺服器。

#### 故障排查

先確認名稱正確及解析器可達。區分快取、委派、別名目標不存在、解析正常但應用程式失敗。

#### 常見錯誤

能以 IP 連線不代表 DNS 記錄正確。CNAME 不能取代 NXDOMAIN 或 SERVFAIL 的分層排查。

#### 實驗及文字推演

文字 Lab：A 正常、AAAA 指向舊位址，寫出如何定位 DNS 及驗證應用服務。

#### 複習摘要

Recursive Resolver 可快取正負回應。查 A/AAAA、CNAME、MX、NS 和 PTR 時要看 authority、CNAME 最終目標與 TTL。

#### 相關 Topic ID

先修 NEW-009, NEW-077。前後相聯 NEW-009, NEW-077。

考綱對照 CCNA v2.0 4.4。

---

## NEW-098
### 以 SCP、SFTP 備份設定與映像

階段 CCNA Foundation

#### 學習目標

用 SCP/SFTP 安全備份設定或映像，核對傳輸方向。

#### 入門說明

SCP 和 SFTP 透過 SSH 使用加密通道，仍需要驗證伺服器身分、檔案權限和完整性。設備支援的 client／server 角色依版本改變。

#### 技術為何存在

管理操作需要持續訪問能力、資料完整性及變更恢復能力。

#### 運作原理

SCP 和 SFTP 透過 SSH 使用加密通道，仍需要驗證伺服器身分、檔案權限和完整性。設備支援的 client／server 角色依版本改變。

Console 與 VTY 走不同存取路徑。運行中的配置與重新開機讀的配置分開；備份要驗方向、可讀性、權限和完整性。

#### 重要概念

SSH host key、credentials、copy source destination、checksum、可用 Flash 空間。

#### 實務案例

下載映像前先比對文件的 hash；上傳配置時選私人目的。若平台只支援 SCP，不以 TFTP 繞過安全要求。

#### Cisco CLI／對應操作

支援 IOS XE 常用 copy running-config scp: 或 copy scp: flash:。SFTP 格式以實際版本和檔案系統支援文件為準。

#### 驗證

dir flash:、verify /sha256 flash:<file>（以設備支援為準）、確認遠端副本與來源一致。

#### 故障排查

依次查 DNS/IP、TCP 22、SSH 身份、檔案權限、空間及 hash。

#### 常見錯誤

來源目的寫反；跳過 host key 或 checksum；使用已過時的拷貝範例當通用命令。

#### 實驗及文字推演

紙上寫出「設定備份到遠端」和「映像從遠端到 flash」兩條命令及各自驗證。

#### 複習摘要

安全通道保護傳輸，checksum 核對檔案，權限限制資料存取。

#### 相關 Topic ID

先修 NEW-010, OLD-084。前後相聯 NEW-010, OLD-084。

考綱對照 CCNA v2.0 4.2 / ENARSI v1.1 4.1, 4.1.a, 4.1.b, 4.1.c。

---

## NEW-099
### Storm Control 與 RA Guard

階段 CCNA Foundation

#### 學習目標

將 broadcast storm 與不當 IPv6 Router Advertisement 分開處理。

#### 入門說明

Storm Control 為支援的流量類型設門檻，超出門檻按平台作抑制或指定動作。RA Guard 依埠角色阻止未授權的 IPv6 RA。

#### 技術為何存在

Storm Control 為支援的流量類型設門檻，超出門檻按平台作抑制或指定動作。RA Guard 依埠角色阻止未授權的 IPv6 RA。

#### 運作原理

Storm Control 為支援的流量類型設門檻，超出門檻按平台作抑制或指定動作。RA Guard 依埠角色阻止未授權的 IPv6 RA。

#### 重要概念

Broadcast/Multicast/Unknown unicast、Storm threshold、RA、trust policy。

#### 實務案例

大量 ARP 與 CPU/Link 使用率上升先查是否迴圈；端點 Gateway 突然改成其他 Link-local 則查看 RA 來源。

#### Cisco CLI／對應操作

例：支援 Catalyst 介面配置 storm-control broadcast level 1.00 0.50。RA Guard 以 ipv6 nd raguard policy 與 attach-policy 配置，先查版本支援。

#### 驗證

show storm-control、show ipv6 nd raguard policy（支援時），端點 route 和 counters。

#### 故障排查

用時間與端口找流量來源；查 STP、MAC 變動、合法 RA、政策接入角色；必要時按已批准變更處理。

#### 常見錯誤

門檻無基線；在合法 Router 埠誤設 host-only 策略；將 storm 當 RA 故障。

#### 實驗及文字推演

從兩份文字輸出各選一個控制機制並列出可能誤傷的正常流量。

#### 複習摘要

Storm Control 處理速率，RA Guard 處理廣播內容／角色。

#### 相關 Topic ID

先修 OLD-025, NEW-011, NEW-001。前後相聯 OLD-025, NEW-011, NEW-001。

考綱對照 CCNA v2.0 4.7, 4.7.a, 4.7.b, 4.7.c, 4.7.d, 4.7.e。

---

## NEW-100
### Ansible 讀取網路設備狀態

階段 CCNA Foundation

#### 學習目標

讀懂 Ansible Inventory、Playbook 和每台設備結果。

#### 入門說明

Inventory 定義可操作裝置與群組。Playbook 對每個 host 執行 task。收集狀態使用只讀命令，配置 task 應可預覽、比對及重跑。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

Inventory 定義可操作裝置與群組。Playbook 對每個 host 執行 task。收集狀態使用只讀命令，配置 task 應可預覽、比對及重跑。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

ansible.netcommon.network_cli、cisco.ios.ios_command、inventory groups、register、stdout、failed/unreachable。

#### 實務案例

在隔離的兩台交換器讀 show interfaces status，將輸出按主機整理，先區分無連線與命令不支援。

#### Cisco CLI／對應操作

使用支援 collection 的 cisco.ios.ios_command 配 commands: [show version]。Mac 可先讀範例；真正執行需合法裝置及 SSH 登入。

#### 驗證

ansible-playbook --syntax-check play.yml（安裝依賴後），看 recap 及逐 host 的 stdout。

#### 故障排查

查 inventory 連線、認證、network_os、collection 與結果是否來自目標主機。

#### 常見錯誤

把 secrets 存 Inventory；將 failed 等同設備 down；以 production inventory 做首次試跑。

#### 實驗及文字推演

LAB-ADV-008；用兩份模擬 recap 解釋一台 unreachable、一台 ok 代表甚麼。

[LAB-ADV-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-professional.md#lab-adv-008)

#### 複習摘要

Inventory 決定範圍，指令讀狀態，結果須核對到正確 host。

#### 相關 Topic ID

先修 NEW-083, OLD-005。前後相聯 NEW-083, OLD-005。

考綱對照 CCNA v2.0 5.5。

---

## NEW-101
### 單區域 OSPFv3 實作

階段 CCNA Foundation

#### 學習目標

建立兩台 IOS XE 的單區 OSPFv3，查 IPv6 鄰接與 RIB。

#### 入門說明

OSPFv3 以 Hello、LSDB 和 SPF 交換路由資訊。IPv6 鄰接以 link-local 通訊，Router ID 仍是 32 位元識別碼。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

OSPFv3 在該鏈路以 IPv6 Link-local 交換 Hello/LSA，32-bit Router ID 仍須唯一。演練核對 Area、Timers、網路類型與 DR/BDR。

Hello 發現鄰居，參數吻合後同步 LSDB，依 SPF 計算路由。Broadcast 採 DR/BDR 降低完整鄰接數量。Point-to-point 無 DR/BDR。2-WAY 在兩個 DROTHER 之間可以正常。

#### 重要概念

OSPFv3 AF、Link-local、Router ID、Area、LSDB、DR/BDR。

#### 實務案例

兩支路由器的 IPv6 Link 能互 ping，但 OSPF Area 不同就無法形成鄰接。

#### Cisco CLI／對應操作

用支援 OSPFv3 AF 的 IOS XE：ipv6 unicast-routing，router ospfv3 10 內設 router-id，由介面設定 ospfv3 10 ipv6 area 0。各機型支援語法請先核對。

#### 驗證

show ospfv3 neighbor、show ipv6 route ospf。廣播網段同時查 DR/BDR 角色。

#### 故障排查

查 Link、IPv6 Link-local、Area、Timers、Network Type 和 MTU，先從最少改動的證據開始。

#### 常見錯誤

Process ID 在各台是本地值。Router ID 重複和 Area 不匹配均會影響鄰接。

#### 實驗及文字推演

兩路由器建 Area 0，讓 R1 學到 R2 Loopback。把一端 Area 改變再復原，對照 neighbor 輸出。

#### 複習摘要

OSPFv3 在該鏈路以 IPv6 Link-local 交換 Hello/LSA，32-bit Router ID 仍須唯一。演練核對 Area、Timers、網路類型與 DR/BDR。

#### 相關 Topic ID

先修 OLD-076, NEW-001。前後相聯 OLD-076, NEW-001。

考綱對照 CCNA v2.0 3.3, 3.3.a, 3.3.b, 3.3.c, 3.3.d / ENCOR v1.2 3.2, 3.2.b。

---

## NEW-102
### L2/L3 介面、SVI 與連通性排查

階段 CCNA Foundation

#### 學習目標

在 L2 port、Routed port 與 SVI 之間選接口類型。

#### 入門說明

Switchport 屬 VLAN 並轉送 frame。Routed port 直接用 IP 做 L3 轉送。SVI 是某 VLAN 的邏輯 Layer 3 介面，可當 Gateway。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

L2 port 屬 VLAN，Routed port 透過 IP 路由。SVI 為 VLAN 的邏輯 L3 interface，狀態可能依 active VLAN／port autostate 變化。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

switchport、no switchport、SVI、autostate、ip routing。

#### 實務案例

同一 VLAN 內轉送正常但跨 VLAN 失敗，就需核對 SVI 狀態、端點閘道及 L3 路由。

#### Cisco CLI／對應操作

在支援 L3 的 Switch 可用 interface Vlan42、ip address 192.0.2.1 255.255.255.0、no shutdown。多 VLAN 路由須按平台啟用 ip routing。

#### 驗證

show vlan brief、show interfaces switchport、show ip interface brief、show ip route。

#### 故障排查

SVI line protocol down 時查 VLAN 是否建立，及是否有當前在該 VLAN 轉送的埠。

#### 常見錯誤

不要在同一設計中把 access port、routed port 和 SVI 的 IP 角色混為一談。

#### 實驗及文字推演

文字 Lab：VLAN 42 SVI admin up 但 protocol down，沿介面、VLAN、Trunk 檢查案例。

#### 複習摘要

L2 port 屬 VLAN，Routed port 透過 IP 路由。SVI 為 VLAN 的邏輯 L3 interface，狀態可能依 active VLAN／port autostate 變化。

#### 相關 Topic ID

先修 OLD-027, NEW-005。前後相聯 OLD-027, NEW-005。

考綱對照 CCNA v2.0 2.1, 2.1.a, 2.1.b, 2.1.c, 2.1.d, 2.4。
