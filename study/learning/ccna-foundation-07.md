# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-001
### IPv6 addressing

階段 CCNA Foundation

#### 學習目標

將 IPv6 位址展開、壓縮並辨識種類。

#### 入門說明

128-bit 位址寫成八組十六進制。連續零群組可用一次 ::，每組前導零可省略。Global、ULA（fc00::/7）、Link-local（fe80::/10）用途不同，IPv6 沒有 IPv4 式廣播。

#### 技術為何存在

IPv6 擴充位址空間，使用更清楚的 Scope 和群組控制訊息，以明確區分同一鏈路和跨路由服務。

#### 運作原理

128-bit 位址寫成八組十六進制。連續零群組可用一次 ::，每組前導零可省略。Global、ULA（fc00::/7）、Link-local（fe80::/10）用途不同，IPv6 沒有 IPv4 式廣播。

出站前先以 Prefix 和 Router Advertisement 判斷目的是否 on-link。NDP 建立下一跳 MAC，Router 查自己的 IPv6 FIB。Router 不替 IPv6 來源分片，透過 ICMPv6 Packet Too Big 讓來源處理。

#### 重要概念

十六進制、/64、Global/ULA、Link-local、Anycast、Multicast。使用 modified EUI-64 時插入 ff:fe 並翻轉 U/L 位；現代端點亦可用其他 IID。

#### 實務案例

兩台同網段設備有各自 Link-local，離開該鏈路的流量需有效的全域／內部路由。

#### Cisco CLI／對應操作

ipv6 unicast-routing；介面 ipv6 address 2001:db8:10::1/64，no shutdown。

#### 驗證

show ipv6 interface brief、show ipv6 interface、show ipv6 neighbors。

#### 故障排查

逐段查 Prefix、介面範圍、DAD、鄰居及回程；跨多介面 ping Link-local 時指定出介面。

#### 常見錯誤

同一地址寫兩次 ::；認為有 Link-local 就有離開網段的路徑。

#### 實驗及文字推演

寫出 2001:0db8:0010:0000:0000:0000:0000:001a 的壓縮形式，配置兩端 /64 並做鄰居測試。

#### 複習摘要

IPv6 地址類型決定作用範圍，Prefix 與路由決定如何轉送。

#### 相關 Topic ID

先修 OLD-056。前後相聯 OLD-056, NEW-002, NEW-003。

考綱對照 CCNA v1.1 1.8, 1.9, 1.9.a, 1.9.b, 1.9.c, 1.9.d / CCNA v2.0 1.4。

---

## NEW-002
### SLAAC / DHCPv6

階段 CCNA Foundation

#### 學習目標

分辨 RA、SLAAC、DHCPv6 並確認 Gateway 來源。

#### 入門說明

Router 發 RA，Prefix Information 指示 Autonomous 等旗標供主機形成位址。M=1 表示可使用 stateful DHCPv6，O=1 提示其他資料。Default Router 主要來自 RA 的 Router Lifetime。

#### 技術為何存在

IPv6 擴充位址空間，使用更清楚的 Scope 和群組控制訊息，以明確區分同一鏈路和跨路由服務。

#### 運作原理

Router 發 RA，Prefix Information 指示 Autonomous 等旗標供主機形成位址。M=1 表示可使用 stateful DHCPv6，O=1 提示其他資料。Default Router 主要來自 RA 的 Router Lifetime。

出站前先以 Prefix 和 Router Advertisement 判斷目的是否 on-link。NDP 建立下一跳 MAC，Router 查自己的 IPv6 FIB。Router 不替 IPv6 來源分片，透過 ICMPv6 Packet Too Big 讓來源處理。

#### 重要概念

RS/RA、DAD、A/M/O、stateful/stateless、lease、RDNSS；主機行為請按 OS 核對。

#### 實務案例

端點有 DHCPv6 地址卻沒有 default route：核對 RA 是否抵達、Router Lifetime 是否大於零。

#### Cisco CLI／對應操作

IOS XE 介面按設計設定 ipv6 nd managed-config-flag 或 ipv6 nd other-config-flag。DHCPv6 pool 和 relay 各有角色，勿以旗標取代服務配置。

#### 驗證

show ipv6 interface、show ipv6 dhcp binding、端點 IPv6 route。

#### 故障排查

先看 Link-local 與 RA，再核對 Prefix、旗標及 DHCPv6 訊息；有位址後用全域來源測回程。

#### 常見錯誤

以 DHCPv6 取代 RA 的預設路由；在同一故障中同時改所有旗標。

#### 實驗及文字推演

畫出 SLAAC 的 RS→RA→DAD，再標出額外 DNS 資料可以從哪些途徑學到。

#### 複習摘要

RA 指出 Router 和 Prefix；DHCPv6 可提供地址與選項。

#### 相關 Topic ID

先修 NEW-001, OLD-078。前後相聯 NEW-001, OLD-078, NEW-067, NEW-095。

考綱對照 ENARSI v1.1 4.4。

---

## NEW-003
### IPv6 static routes

階段 CCNA Foundation

#### 學習目標

建立 IPv6 網絡、主機、預設與浮動靜態路由。

#### 入門說明

靜態路由把指定目的 Prefix 指向 next hop 或介面。/128 只匹配單一位址，::/0 為預設。相同 Prefix 的備援可用較高 AD。

#### 技術為何存在

IPv6 擴充位址空間，使用更清楚的 Scope 和群組控制訊息，以明確區分同一鏈路和跨路由服務。

#### 運作原理

靜態路由把指定目的 Prefix 指向 next hop 或介面。/128 只匹配單一位址，::/0 為預設。相同 Prefix 的備援可用較高 AD。

出站前先以 Prefix 和 Router Advertisement 判斷目的是否 on-link。NDP 建立下一跳 MAC，Router 查自己的 IPv6 FIB。Router 不替 IPv6 來源分片，透過 ICMPv6 Packet Too Big 讓來源處理。

#### 重要概念

Recursive next hop、global、link-local 加輸出介面、AD、回程。

#### 實務案例

分部以 IPv6 default route 連總部，總部用 /64 回分部；只設分部出口仍可能單向不通。

#### Cisco CLI／對應操作

ipv6 route 2001:db8:20::/64 2001:db8:12::2；ipv6 route ::/0 GigabitEthernet0/0 fe80::2 200。

#### 驗證

show ipv6 route static、show ipv6 route 2001:db8:20::9、show ipv6 neighbors。

#### 故障排查

查 next hop 的可達性、出介面、Prefix 和回程；Link-local 跨介面易重複，命令要指定正確介面。

#### 常見錯誤

將 /64 路由誤設成 /128；備援 AD 低於原路徑。

#### 實驗及文字推演

以兩 Router 加 Loopback 示範 /64 與 /128 同時存在，以目的測試最長匹配。

#### 複習摘要

先選正確 Prefix，確認 next hop 和回程，再驗證優先順序。

#### 相關 Topic ID

先修 NEW-001, OLD-069。前後相聯 NEW-001, OLD-069, NEW-004, NEW-059。

考綱對照 CCNA v1.1 3.3, 3.3.a, 3.3.b, 3.3.c, 3.3.d / CCNA v2.0 3.2, 3.2.a, 3.2.b, 3.2.c, 3.2.d。

---

## NEW-077
### 跨平台 IPv4、IPv6 與 Wi-Fi 診斷

階段 CCNA Foundation

#### 學習目標

由 OS 讀取 IP、Gateway 和 DNS，判斷第一個故障點。

#### 入門說明

IP 位址及 Prefix 決定本地子網範圍。Default gateway 轉送離開子網的封包。DNS 把名稱轉成可用的目標資料。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

主機以 Prefix 做本地判斷，再找合適 Gateway。DNS Resolver 獨立於路由；測試第一跳與解析能分出症狀。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

IP/Mask、Default Route、APIPA、IPv6 Link-local、DHCP、DNS。

#### 實務案例

接入 VLAN 錯誤時，客戶端可能取到另一個 Scope 的位址，也可能完全收不到 DHCP。

#### Cisco CLI／對應操作

客戶端依平台查看：Windows ipconfig /all；macOS ifconfig、route -n get default；Linux ip addr、ip route。

#### 驗證

比較 IP/Prefix、Gateway、DNS、SSID、安全模式。用 ping 和 nslookup 或 dig 分開證明連通與解析。

#### 故障排查

先找最近失敗的一跳，再從端點向上檢查 access VLAN、gateway、relay 或 DNS。

#### 常見錯誤

不要只因 IP 正確便跳過 Prefix 和 Gateway。APIPA/Link-local 也要看是否為預期用途。

#### 實驗及文字推演

文字 Lab：可 ping Gateway 及測試伺服器 IP，但名稱失敗。判斷下一步及如何比對 DNS 回應。

#### 複習摘要

主機以 Prefix 做本地判斷，再找合適 Gateway。DNS Resolver 獨立於路由；測試第一跳與解析能分出症狀。

#### 相關 Topic ID

先修 OLD-056, NEW-001。前後相聯 OLD-056, NEW-001, NEW-004, NEW-097。

考綱對照 CCNA v1.1 1.10 / CCNA v2.0 1.3, 1.6。

---

## NEW-004
### IPv6 troubleshooting

階段 CCNA Foundation

#### 學習目標

由第一跳逐段定位 IPv6 連通失敗。

#### 入門說明

IPv6 依 NDP 學鄰居，RA 協助學前綴和預設路由。ICMPv6 亦承擔 Packet Too Big 等必要控制訊息。

#### 技術為何存在

IPv6 擴充位址空間，使用更清楚的 Scope 和群組控制訊息，以明確區分同一鏈路和跨路由服務。

#### 運作原理

IPv6 依 NDP 學鄰居，RA 協助學前綴和預設路由。ICMPv6 亦承擔 Packet Too Big 等必要控制訊息。

出站前先以 Prefix 和 Router Advertisement 判斷目的是否 on-link。NDP 建立下一跳 MAC，Router 查自己的 IPv6 FIB。Router 不替 IPv6 來源分片，透過 ICMPv6 Packet Too Big 讓來源處理。

#### 重要概念

NS/NA、RS/RA、DAD、path MTU、雙棧。

#### 實務案例

主機小封包能通但某服務卡住：可能路徑 MTU 或 ICMPv6 問題。先收集尺寸、錯誤與路徑證據。

#### Cisco CLI／對應操作

IPv6 練習介面用 ipv6 address 2001:db8:10::1/64，先保存接口讀回資料才改設定。

#### 驗證

show ipv6 interface、show ipv6 neighbors、show ipv6 route、ping ipv6、traceroute ipv6。

#### 故障排查

順序是本地 Link、Link-local 與 NDP、RA 和 default router、遠端路由、回程及 MTU。

#### 常見錯誤

照搬 IPv4 ARP；一律封鎖 ICMPv6；把 DNS 失敗等同 IPv6 路由失敗。

#### 實驗及文字推演

分析雙棧端點：IPv4 正常、IPv6 無預設路由，分別列出能判斷 RA 與下一跳的證據。

#### 複習摘要

先驗證本地鄰居與第一跳，再走向遠端。

#### 相關 Topic ID

先修 NEW-003, NEW-077。前後相聯 NEW-003, NEW-077。

考綱對照 CCNA v2.0 1.4。

---

## NEW-005
### Inter-VLAN routing

階段 CCNA Foundation

#### 學習目標

使用 Router 子介面或 L3 Switch SVI 做跨 VLAN 路由。

#### 入門說明

VLAN 內維持 L2 廣播域。跨 VLAN 的封包先送本端 Gateway，由 Router 或 L3 Switch 查目的路由並加上另一段 frame。

#### 技術為何存在

VLAN 將同一實體 Switch 分成多個 Layer 2 廣播域。Access port 連一般終端。802.1Q trunk 讓一條上聯承載多個 VLAN。

#### 運作原理

VLAN 內維持 L2 廣播域。跨 VLAN 的封包先送本端 Gateway，由 Router 或 L3 Switch 查目的路由並加上另一段 frame。

未標記 frame 進 ingress access 埠時歸入 access VLAN。通過 trunk 時通常加標記，Native VLAN 預設可未標記，需核對兩端。轉送同時要求 VLAN 已存在、allowed、及該路徑在 STP forwarding。

#### 重要概念

802.1Q subinterface、SVI、trunk、Gateway、ip routing。

#### 實務案例

同 VLAN ping 正常、跨 VLAN 失敗時查兩個 Gateway 的 SVI 和 Routing Table，再看 ACL。

#### Cisco CLI／對應操作

Router：interface GigabitEthernet0/0.42、encapsulation dot1q 42、ip address 192.0.2.1 255.255.255.0。L3 Switch：ip routing、interface Vlan42、ip address 192.0.2.1 255.255.255.0。擇一使用。

#### 驗證

show ip interface brief、show interfaces trunk、show ip route connected。

#### 故障排查

確認電話／資料 access VLAN、Trunk allowed、VLAN active/SVI up、兩端正確 Gateway，再查轉送政策。

#### 常見錯誤

同時配置兩個相同 Gateway 地址；漏 ip routing 或漏允許 VLAN。

#### 實驗及文字推演

LAB-FND-004；兩個 VLAN 先各自測 Gateway，再互 ping。讓一個 SVI 關閉後保留故障輸出。

[LAB-FND-004](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-004)

#### 複習摘要

Gateway 提供三層轉送；Trunk 提供 VLAN 的鏈路。

#### 相關 Topic ID

先修 OLD-027, OLD-068。前後相聯 OLD-027, OLD-068, NEW-102。

考綱對照 CCNA v1.1 2.1, 2.1.a, 2.1.b, 2.1.c。

---

## NEW-006
### FHRP fundamentals

階段 CCNA Foundation

#### 學習目標

解釋 Gateway 備援與 Virtual IP 的作用。

#### 入門說明

多台 L3 裝置維護虛擬 IP/MAC。Host 用虛擬 IP 作 Gateway；角色變動後另一台接手。可監控上聯及調整優先值。

#### 技術為何存在

FHRP 減少端點需手動更改 Default Gateway 的情況，維持單一可用的虛擬閘道。

#### 運作原理

多台 L3 裝置維護虛擬 IP/MAC。Host 用虛擬 IP 作 Gateway；角色變動後另一台接手。可監控上聯及調整優先值。

候選裝置交換同 group 的狀態，主用負責虛擬 IP/MAC。適用的追蹤項目可調整優先度。切換須同時滿足 VLAN、上游、鄰居快取與回程。

#### 重要概念

HSRP Active/Standby、VRRP Master/Backup、priority、preempt、tracking。

#### 實務案例

一台 Distribution 開機正常但失去上游；只看 LAN Interface 的 HSRP 心跳可能無法觸發接手。

#### Cisco CLI／對應操作

支援 IOS：在同一 VLAN SVI 設 standby 42 ip 192.0.2.1。實體 IP 分開，按設計設定 standby 42 priority 或 preempt。

#### 驗證

show standby brief、show vrrp brief（平台支援時）、端點 ARP 與連續 ping。

#### 故障排查

查兩端同一 VLAN、group、版本、虛擬 IP 及 priority。驗證中斷上游與中斷本機的行為。

#### 常見錯誤

所有主機用實體 SVI 作 Gateway；未驗證 preempt 和 upstream track；出現雙 Active 就先盲目改計時。

#### 實驗及文字推演

紙上設 A/B 優先值 120/100 並讓 A 上聯失效，推演設／不設 track 時的轉送。

#### 複習摘要

備援 Gateway 要證明角色、虛擬位址與可達上游三件事。

#### 相關 Topic ID

先修 OLD-068。前後相聯 OLD-068, NEW-014, NEW-030。

考綱對照 CCNA v1.1 3.5 / CCNA v2.0 3.4。

---

## NEW-007
### Wireless RF / WLAN security

階段 CCNA Foundation

#### 學習目標

依 RF、Channel、SSID 和認證解讀 WLAN。

#### 入門說明

共用 Channel 的裝置競爭 airtime。干擾、噪音及覆蓋共同影響 SNR 和吞吐。保護方式依客戶端及網絡要求選擇。

#### 技術為何存在

無線用電波共享媒介，AP 提供接入。WLC 或管理平台把多個 AP 的配置和狀態集中處理，協助一致安全政策與故障定位。

#### 運作原理

共用 Channel 的裝置競爭 airtime。干擾、噪音及覆蓋共同影響 SNR 和吞吐。保護方式依客戶端及網絡要求選擇。

Client 掃描後關聯並認證，之後才取得 IP 與 DNS。AP 和 WLC 的控制連線通常使用 CAPWAP。FlexConnect 的本地轉送和中央轉送視 WLAN policy 而定。

#### 重要概念

2.4/5/6 GHz、channel width、RSSI/SNR、WPA2-CCMP、WPA3-SAE、802.1X。

#### 實務案例

同一樓層 RSSI 強但延遲高：比對 channel utilization 和重傳率，找 co-channel contention。

#### Cisco CLI／對應操作

以支援物件的控制器設定 WLAN 安全和 RF profile。家中可只用觀察工具，不必購置 WLC。

#### 驗證

核對 Channel、頻寬、client auth、連線 Band 及 AP 負荷。

#### 故障排查

用前後樣本比對干擾、重傳、認證和 IP；AP 跟 Client 支援頻段不一致時查裝置政策。

#### 常見錯誤

把 RSSI 當吞吐；使用過寬 Channel；把 WPA3 Personal 和 Enterprise 混淆。

#### 實驗及文字推演

比較兩個房間的訊號和空中使用率，寫出哪種流量值得優先移到不同頻段。

#### 複習摘要

RF 看媒介品質；WLAN 安全看身份、金鑰與設計。

#### 相關 Topic ID

先修 OLD-089。前後相聯 OLD-089, NEW-080, NEW-015。

考綱對照 CCNA v1.1 1.11, 1.11.a, 1.11.b, 1.11.c, 1.11.d, 5.9 / CCNA v2.0 1.5, 1.5.a, 1.5.b, 1.5.c, 1.5.d。

---

## NEW-076
### TCP、UDP 與連線狀態

階段 CCNA Foundation

#### 學習目標

根據封包交握及服務需求分辨 TCP 和 UDP。

#### 入門說明

TCP 提供可靠、有序的 byte stream。UDP 保留資料報邊界，傳輸層本身沒有握手或重傳。

#### 技術為何存在

先由使用者看到的現象開始，把同一條通訊拆成應用內容、端對端傳輸、IP 路徑、逐跳鏈路。模型提供共同的詞彙，讓 DCO 明確交接在哪一步取得證據。

#### 運作原理

TCP 用 sequence、acknowledgment、window 與重傳提供 byte stream；UDP 留下獨立 datagram，應用可實作自己的可靠性。

發送端逐層向下加入標頭。Routing hop 取下收到的 frame header，遞減 IP TTL，再用下一段傳輸所需的鏈路標頭封裝。接收端逐層解封裝。IP 來源、目的通常端到端保留，NAT、隧道等是另需識別的例外。

#### 重要概念

3-way handshake、ACK、RST、流控、重傳、5-tuple、port。

#### 實務案例

監控系統 ping 成功但 HTTPS 失敗，需進一步證明 TCP 443 有建立；DNS 服務多數查詢可先用 UDP，仍有使用 TCP 的情況。

#### Cisco CLI／對應操作

設備本身連線可視平台用 show tcp brief all 檢查；用戶端用 nc -vz 192.0.2.10 443 測 TCP。

#### 驗證

根據 SYN、SYN/ACK、ACK、RST 及 5-tuple 畫出連線。

#### 故障排查

DNS、IP reachability、TCP、TLS、HTTP 逐層查。RST 表示連線被拒絕，無回應仍可能是中途過濾或遺失。

#### 常見錯誤

勿把 ICMP 成功等同服務正常，也不要認為使用 UDP 就無法在應用層提供可靠性。

#### 實驗及文字推演

文字 Lab：DNS 正確且 ping 通，SYN 收到 RST。寫出伺服器與防火牆各一項排查證據。

#### 複習摘要

TCP 用 sequence、acknowledgment、window 與重傳提供 byte stream；UDP 留下獨立 datagram，應用可實作自己的可靠性。

#### 相關 Topic ID

先修 OLD-003。前後相聯 OLD-003, NEW-008。

考綱對照 CCNA v1.1 1.5。

---

## NEW-008
### QoS fundamentals

階段 CCNA Foundation

#### 學習目標

解釋每跳處理與標記、排程、限速之間的關係。

#### 入門說明

先分類再標記，擁塞時根據 policy 排程及丟棄。Policer 對超額封包採丟棄或重標。Shaper 先以佇列暫留超額 burst。

#### 技術為何存在

QoS 用於在擁塞時按服務目標選擇優先處理，並讓合約速率或政策可量測。

#### 運作原理

先分類再標記，擁塞時根據 policy 排程及丟棄。Policer 對超額封包採丟棄或重標。Shaper 先以佇列暫留超額 burst。

先在信任邊界確認標記，再讓所選出口策略分類。Queue 動作在擁塞時影響順序。整形可能增加延遲但緩和 burst，而 policing 對超額流量可直接丟棄或重標。

#### 重要概念

DSCP/CoS、trust boundary、LLQ、queue drops、policing、shaping。

#### 實務案例

話音品質差有丟包和 jitter，先查看瓶頸出口而不是只改 DSCP。

#### Cisco CLI／對應操作

在支援 IOS XE 用 class-map match-any VOICE、match dscp ef；policy-map 的 class 採指定 queue action，再以 service-policy output 套用。

#### 驗證

show policy-map interface 及前後 queue drop、latency。

#### 故障排查

先找實際瓶頸，證明分類命中；再查 policy 方向與排程，不以標記當成功證據。

#### 常見錯誤

把標記當頻寬保證；用 policing 以為會緩衝；所有 class 都要求 strict priority。

#### 實驗及文字推演

把語音與備份放進一條 100 Mbps 合約連線，畫出標記、整形、優先佇列的相對位置。

#### 複習摘要

分類辨識流量，排程決定出口順序，限速控制速率。

#### 相關 Topic ID

先修 NEW-076, OLD-066。前後相聯 NEW-076, OLD-066, NEW-084。

考綱對照 CCNA v1.1 4.7。

---

## NEW-009
### DNS / Syslog / SNMP / TFTP

階段 CCNA Foundation

#### 學習目標

分辨 DNS、Syslog、SNMP 和 TFTP 的功能。

#### 入門說明

DNS 將名稱查到資源記錄，Syslog 送事件，SNMP 經 manager/agent 讀取管理資料或接通知，TFTP 做簡易檔案傳送。

#### 技術為何存在

基礎服務提供取址、名稱、時間或管理證據，各自可靠才能減少跨層誤診。

#### 運作原理

DNS 將名稱查到資源記錄，Syslog 送事件，SNMP 經 manager/agent 讀取管理資料或接通知，TFTP 做簡易檔案傳送。

端點需要合適 IP 與 Gateway。服務可能在遠端，需要轉送、ACL 及回程都成立。資料回來後依服務格式處理，例如 DNS 資源記錄有 TTL，DHCP 有租約。

#### 重要概念

DNS A/AAAA/CNAME、Syslog severity 0–7、SNMP polling/notification、TFTP 無內建加密與認證。

#### 實務案例

用 Syslog 定位變更發生時間，用 SNMP 觀察錯誤計數趨勢。設備配置備份一般選安全傳輸。

#### Cisco CLI／對應操作

DNS client 用 ip name-server 192.0.2.53；Syslog 用 logging host 192.0.2.60 和 logging trap warnings。SNMP 管理優先考慮支援的平台 SNMPv3。

#### 驗證

show hosts、show logging、show snmp group。以指定 DNS server 的 dig 和收集器接收紀錄查證。

#### 故障排查

分 URI／DNS、網絡可達、服務授權與資料內容。日誌少時檢查 Severity 門檻與傳輸接收方。

#### 常見錯誤

把 SNMP trap 當 Syslog；將 warnings 誤讀成含 5–7；把 TFTP 用於未授權網段備份。

#### 實驗及文字推演

將四個 DCO 工單按對應服務分類，為每個工單列一個能反證錯誤假設的輸出。

#### 複習摘要

名稱、事件、監控、檔案用途分開。

#### 相關 Topic ID

先修 OLD-078。前後相聯 OLD-078, NEW-097, NEW-033。

考綱對照 CCNA v1.1 4.3, 4.4, 4.5, 4.9 / CCNA v2.0 5.4, 5.6 / ENARSI v1.1 4.1, 4.1.a, 4.1.b, 4.1.c。

---

## NEW-010
### Device management and backups

階段 CCNA Foundation

#### 學習目標

區分本地 Console、VTY 遠端存取、配置備份與恢復。

#### 入門說明

running-config 在記憶體即時生效，startup-config 是啟動點。備份和恢復要核對設備、傳輸方向、檔案內容以及應用影響。

#### 技術為何存在

管理操作需要持續訪問能力、資料完整性及變更恢復能力。

#### 運作原理

running-config 在記憶體即時生效，startup-config 是啟動點。備份和恢復要核對設備、傳輸方向、檔案內容以及應用影響。

Console 與 VTY 走不同存取路徑。運行中的配置與重新開機讀的配置分開；備份要驗方向、可讀性、權限和完整性。

#### 重要概念

Console、VTY、SSH、SCP、startup-config、running-config、配置差異。

#### 實務案例

提交變更前先取備份，事後查實際動作是否改了 Startup。恢復測試應先在隔離實驗環境做。

#### Cisco CLI／對應操作

copy running-config startup-config 保存本機。支援時使用 copy running-config scp: 數據流向為設備到遠端。

#### 驗證

show running-config、show startup-config、dir、show ip ssh，對照備份時間和檔案雜湊。

#### 故障排查

管理連不上時從 Console 查連通、VTY、認證、ACL；文件還原前確認會合併還是替換。

#### 常見錯誤

備份方向寫反；備份含明文資料公開；把 copy 到 running-config 視為完全取代。

#### 實驗及文字推演

LAB-FND-001；記錄改 hostname 前後的 running/startup 差異，最後復原。

[LAB-FND-001](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-001)

#### 複習摘要

先留安全備份，確認配置狀態，再使用適用的還原方式。

#### 相關 Topic ID

先修 OLD-005, OLD-084。前後相聯 OLD-005, OLD-084, NEW-098。

考綱對照 CCNA v1.1 2.8。

---

## NEW-011
### Layer 2 security: DHCP snooping DAI

階段 CCNA Foundation

#### 學習目標

用 Snooping binding 支援 DAI 與切斷不可信 DHCP 伺服器回覆。

#### 入門說明

DHCP snooping 根據可信方向處理 DHCP，動態建立 IP/MAC/VLAN/Port 對照。DAI 驗證部分 ARP 與 binding，相應靜態位址須設計允許規則。

#### 技術為何存在

安全控制的目的在可預測地限制訪問及保存可稽核的證據，保護設備控制與正常流量。

#### 運作原理

DHCP snooping 根據可信方向處理 DHCP，動態建立 IP/MAC/VLAN/Port 對照。DAI 驗證部分 ARP 與 binding，相應靜態位址須設計允許規則。

封包從入埠依介面屬性、接入認證、安全策略和 routing 查表。到設備本身的流量可能進 CPU，控制面 Policy 另處理。每個控制應有清楚的允許條件和回復路徑。

#### 重要概念

snooping trust、DAI、binding、Option 82、rate limit、靜態端點例外。

#### 實務案例

移動終端後出現 DHCP 可用但 ARP 被擋：比對舊租約、binding 與實際 access port。

#### Cisco CLI／對應操作

ip dhcp snooping、ip dhcp snooping vlan 42、ip arp inspection vlan 42。在經審查的面向可信 DHCP server 路徑介面配置 ip dhcp snooping trust。DAI trust 另作設計。

#### 驗證

show ip dhcp snooping binding、show ip arp inspection statistics、show interfaces status err-disabled。

#### 故障排查

先看 DHCP 信任路徑和 Scope；接著查看 binding、VLAN 和 ARP 丟棄原因；對照靜態地址例外。

#### 常見錯誤

信任所有接入埠；在已有靜態端點的 VLAN 直接啟用 DAI；混淆 DHCP 與 DAI trust。

#### 實驗及文字推演

用文字模擬一個未受信任埠收到 DHCP Offer，預測 binding 及該 VLAN 的允許證據。

#### 複習摘要

Snooping 建對照，DAI 使用或補充該對照。

#### 相關 Topic ID

先修 OLD-015, OLD-078, OLD-025。前後相聯 OLD-015, OLD-078, OLD-025, NEW-099, NEW-095。

考綱對照 CCNA v1.1 5.7 / CCNA v2.0 4.7, 4.7.a, 4.7.b, 4.7.c, 4.7.d, 4.7.e。

---

## NEW-012
### Subnet VLSM and summarization

階段 CCNA Foundation

#### 學習目標

計算 VLSM 和安全 Summary。

#### 入門說明

先按所需位址由大至小選擇可對齊的長度。Summary 取各子網共同前綴，必要時切成多個 Summary 避免涵蓋不屬己範圍。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

先按所需位址由大至小選擇可對齊的長度。Summary 取各子網共同前綴，必要時切成多個 Summary 避免涵蓋不屬己範圍。

IP 和 Mask 做 bitwise AND 得網路位址，將 host bits 設為 1 得傳統子網的廣播位址。一般 /30 到 /1 的子網扣除網路及廣播；/31 點對點、/32 主機路由另處理。VLSM 依需要為不同子網選對齊的區段。

#### 重要概念

Prefix alignment、最長共用位元、路由彙總、黑洞。

#### 實務案例

192.0.2.0/26、192.0.2.64/26 可合成 192.0.2.0/25。只有前一段正常時仍通告 /25 會影響未覆蓋的目的。

#### Cisco CLI／對應操作

配置前先產生地址表。靜態 Lab 可用 ip route 與掩碼展示子網；協定 summary 設在正確邊界。

#### 驗證

show ip route、查任一明細目的和任何彙總內的缺洞。

#### 故障排查

檢查對齊、重疊、剩餘空間、較長路由及彙總的實際涵蓋。

#### 常見錯誤

低估 host 數；一律 /24；彙總所有目標卻忽略中間不屬己的網段。

#### 實驗及文字推演

VLSM 文字練習：50/20/8 hosts 分配後寫出仍可用的 IP 範圍。

#### 複習摘要

VLSM 按大小分配，Summary 按共同位元及責任邊界縮短。

#### 相關 Topic ID

先修 OLD-056。前後相聯 OLD-056, NEW-093。

考綱對照 CCNA v1.1 1.6, 1.7 / CCNA v2.0 1.3。

---

## NEW-075
### 銅線、光纖與介面故障

階段 CCNA Foundation

#### 學習目標

依速率、媒介規格、錯誤增量和兩端光功率定位。

#### 入門說明

Copper 以電訊號傳輸，Fiber 以光傳輸。選媒介時先看速率、距離、模組與光纖類型。

#### 技術為何存在

Copper 以電訊號傳輸，Fiber 以光傳輸。選媒介時先看速率、距離、模組與光纖類型。

#### 運作原理

Link 層證據有兩端方向。Rx power 必須對照接受窗與遠端 Tx，CRC 須看計數增量。

#### 重要概念

銅線類別、SMF/MMF、SFP、speed、duplex、CRC、DOM、光功率。

#### 實務案例

在資料中心，接上光纖並不代表 Rx 光功率合格。CRC 持續增長可能來自線材、端面污染、模組或接收端品質。

#### Cisco CLI／對應操作

兩設備設定協商或固定速率時按平台同端口規格設定。練習介面用 no shutdown 啟用。

#### 驗證

show interfaces、show interfaces status、show interfaces transceiver detail（支援時）

#### 故障排查

先確認兩端 Link，再在相同流量期間比對錯誤增量、協商結果及 Rx/Tx。記錄兩端的變化與時間。

#### 常見錯誤

勿拿累積 CRC 總數判斷故障仍在發生。不要混用 SMF/MMF 或不相配的 optics。

#### 實驗及文字推演

文字 Lab：左端 Tx 正常但右端 Rx 低，寫出先查的三項證據。家中可模擬 speed/duplex 設定不一致。

#### 複習摘要

Link 層證據有兩端方向。Rx power 必須對照接受窗與遠端 Tx，CRC 須看計數增量。

#### 相關 Topic ID

先修 OLD-004。前後相聯 OLD-004。

考綱對照 CCNA v1.1 1.3, 1.3.a, 1.3.b, 1.4 / CCNA v2.0 1.1。
