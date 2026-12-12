# CCNA-FOUNDATION 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## OLD-061
### 子網劃分計算

階段 CCNA Foundation

#### 學習目標

由主機需求反推最小 Prefix。

#### 入門說明

一般 LAN 取最小 h 令 2^h−2 足夠。60 台需 /26，64 台需 /25。逐塊按對齊分配，額外需要空間時按需求保留。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

一般 LAN 取最小 h 令 2^h−2 足夠。60 台需 /26，64 台需 /25。逐塊按對齊分配，額外需要空間時按需求保留。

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

寫出 10、24、60 和 64 台需要的 Prefix。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

一般 LAN 取最小 h 令 2^h−2 足夠。60 台需 /26，64 台需 /25。逐塊按對齊分配，額外需要空間時按需求保留。

#### 相關 Topic ID

先修 OLD-060。前後相聯 OLD-060, OLD-062。

---

## OLD-062
### 【做題】Subnetting計算題(必須練到秒答)

階段 CCNA Foundation

#### 學習目標

做有計時但要求證據的 Subnetting。

#### 入門說明

先讀 Prefix，再算 block size 和範圍。以答案正確且能解釋邊界作主要衡量，再記所需時間。

#### 技術為何存在

IPv4 的 32 bits 分為網路與主機部分。Prefix 決定地址集合，也決定 Host 會 ARP 本地目標還是將封包交給 Gateway。

#### 運作原理

先讀 Prefix，再算 block size 和範圍。以答案正確且能解釋邊界作主要衡量，再記所需時間。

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

在 5 分鐘內算 .86/28、.130/26、.14/30 的網路和廣播。

LAB-FND-007；文字：算 198.51.100.86/28 的四個邊界，再對照實驗端點 Mask。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007)

#### 複習摘要

先讀 Prefix，再算 block size 和範圍。以答案正確且能解釋邊界作主要衡量，再記所需時間。

#### 相關 Topic ID

先修 OLD-061。前後相聯 OLD-061。

---

## OLD-063
### MTU與IP分片

階段 CCNA Foundation

#### 學習目標

利用 MTU 證據定位大封包故障。

#### 入門說明

MTU 指接口可承載的 IP packet 大小。IPv4 非 DF 可分片，DF 路徑需要 ICMP 指回。IPv6 中途靠 Packet Too Big 通報，由發送端處理。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

MTU 指接口可承載的 IP packet 大小。IPv4 非 DF 可分片，DF 路徑需要 ICMP 指回。IPv6 中途靠 Packet Too Big 通報，由發送端處理。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

比較小封包通、大封包帶 DF 失敗時查驗的事項。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

MTU 指接口可承載的 IP packet 大小。IPv4 非 DF 可分片，DF 路徑需要 ICMP 指回。IPv6 中途靠 Packet Too Big 通報，由發送端處理。

#### 相關 Topic ID

先修 OLD-056。前後相聯 OLD-056, OLD-064。

---

## OLD-064
### IP頭部字段解析

階段 CCNA Foundation

#### 學習目標

辨認 IPv4 header 的轉送欄位。

#### 入門說明

IHL 表示 header 長度，Total Length 描述整個 IPv4 datagram。TTL 每跳減少，Protocol 讓接收方辨認 TCP/UDP/ICMP。Router 更新 IPv4 header checksum。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

IHL 表示 header 長度，Total Length 描述整個 IPv4 datagram。TTL 每跳減少，Protocol 讓接收方辨認 TCP/UDP/ICMP。Router 更新 IPv4 header checksum。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

以最小 IHL=5 指出 20 bytes 的 header，解釋 TTL 歸零的反應。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

IHL 表示 header 長度，Total Length 描述整個 IPv4 datagram。TTL 每跳減少，Protocol 讓接收方辨認 TCP/UDP/ICMP。Router 更新 IPv4 header checksum。

#### 相關 Topic ID

先修 OLD-063。前後相聯 OLD-063, OLD-065。

---

## OLD-065
### 關於分片的3個字段

階段 CCNA Foundation

#### 學習目標

由 Identification、MF 和 Offset 讀 IPv4 fragment。

#### 入門說明

相同原始 datagram 的碎片按承載的標識配對，Fragment Offset 以 8 bytes 為單位；MF=0 指沒有後續片段，並非一律表示原封包沒有分片。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

相同原始 datagram 的碎片按承載的標識配對，Fragment Offset 以 8 bytes 為單位；MF=0 指沒有後續片段，並非一律表示原封包沒有分片。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

給 Offset 185 及 MF=0，算出該段起始資料位置。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

相同原始 datagram 的碎片按承載的標識配對，Fragment Offset 以 8 bytes 為單位；MF=0 指沒有後續片段，並非一律表示原封包沒有分片。

#### 相關 Topic ID

先修 OLD-064。前後相聯 OLD-064。

---

## OLD-066
### 路由器的作用

階段 CCNA Foundation

#### 學習目標

比較 Router 與 Switch 的工作。

#### 入門說明

Router 按目的 IP 轉送並分隔一般 L2 廣播。在每跳重建鏈路 frame 前先確定下一跳。某些設備兼有 Switch 及 Router 功能。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

Router 按目的 IP 轉送並分隔一般 L2 廣播。在每跳重建鏈路 frame 前先確定下一跳。某些設備兼有 Switch 及 Router 功能。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

跟蹤一封包穿過兩台 Router，指出哪些欄位逐跳改變。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

Router 按目的 IP 轉送並分隔一般 L2 廣播。在每跳重建鏈路 frame 前先確定下一跳。某些設備兼有 Switch 及 Router 功能。

#### 相關 Topic ID

先修 OLD-056。前後相聯 OLD-056, OLD-067, NEW-008。

---

## OLD-067
### 路由表的作用

階段 CCNA Foundation

#### 學習目標

讀 Routing Table 的 Prefix、Next Hop、AD 與 Metric。

#### 入門說明

來源碼 O、S、C、L 表示路由來源，方括號例如 [110/20] 代表 AD/Metric。Connected 和 Local 的意義不同，可由 show ip route 判讀。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

來源碼 O、S、C、L 表示路由來源，方括號例如 [110/20] 代表 AD/Metric。Connected 和 Local 的意義不同，可由 show ip route 判讀。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

對相同 Prefix 的兩來源和不同 Prefix 的兩路由分別解釋選擇。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

來源碼 O、S、C、L 表示路由來源，方括號例如 [110/20] 代表 AD/Metric。Connected 和 Local 的意義不同，可由 show ip route 判讀。

#### 相關 Topic ID

先修 OLD-066。前後相聯 OLD-066, OLD-068, NEW-016。

考綱對照 CCNA v1.1 3.1, 3.1.a, 3.1.b, 3.1.c, 3.1.d, 3.1.e, 3.1.f, 3.1.g / CCNA v2.0 3.1。

---

## OLD-068
### 直連路由

階段 CCNA Foundation

#### 學習目標

區分 Connected 與 Local route。

#### 入門說明

介面配置 IP 且 Up/Up 一般生成 C 網段與 L 主機路由。Loopback、點對點和平台版本的表示可有差異。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

介面配置 IP 且 Up/Up 一般生成 C 網段與 L 主機路由。Loopback、點對點和平台版本的表示可有差異。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

配置介面 IPv4，查 Connected 範圍和 Local /32。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

介面配置 IP 且 Up/Up 一般生成 C 網段與 L 主機路由。Loopback、點對點和平台版本的表示可有差異。

#### 相關 Topic ID

先修 OLD-067。前後相聯 OLD-067, OLD-069, OLD-078。

考綱對照 CCNA v1.1 3.1, 3.1.a, 3.1.b, 3.1.c, 3.1.d, 3.1.e, 3.1.f, 3.1.g。

---

## OLD-069
### 靜態路由

階段 CCNA Foundation

#### 學習目標

設定 Network、Host、Default 和 Floating Static。

#### 入門說明

ip route 目的加 Mask 和有效 Next Hop；0.0.0.0/0 為兜底，/32 指一台。Floating Static 的較高 AD 應用在相同 Prefix 的備援。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

ip route 目的加 Mask 和有效 Next Hop；0.0.0.0/0 為兜底，/32 指一台。Floating Static 的較高 AD 應用在相同 Prefix 的備援。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

完成 LAB-FND-007 並在文字練習中擬定 AD 200 的備援。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

ip route 目的加 Mask 和有效 Next Hop；0.0.0.0/0 為兜底，/32 指一台。Floating Static 的較高 AD 應用在相同 Prefix 的備援。

#### 相關 Topic ID

先修 OLD-068。前後相聯 OLD-068, OLD-070, OLD-071。

考綱對照 CCNA v1.1 3.3, 3.3.a, 3.3.b, 3.3.c, 3.3.d / CCNA v2.0 3.2, 3.2.a, 3.2.b, 3.2.c, 3.2.d。

---

## OLD-070
### 【做題】靜態路由配置題

階段 CCNA Foundation

#### 學習目標

用來源特定 Ping 驗證靜態回程。

#### 入門說明

從 Direct Link 位址出發 Ping 通，仍無法證明遠端有到 Loopback 的路由。切換來源能辨認回程缺漏。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

從 Direct Link 位址出發 Ping 通，仍無法證明遠端有到 Loopback 的路由。切換來源能辨認回程缺漏。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

寫 R1/R2 各一個到對端 Loopback 的靜態路由並列驗證。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

從 Direct Link 位址出發 Ping 通，仍無法證明遠端有到 Loopback 的路由。切換來源能辨認回程缺漏。

#### 相關 Topic ID

先修 OLD-069。前後相聯 OLD-069。

---

## OLD-071
### OSPF簡介

階段 CCNA Foundation

#### 學習目標

說明 Link-state IGP 的主要步驟。

#### 入門說明

Hello 開始鄰居發現，交換並同步適用 LSA 建 LSDB，之後 SPF 計路。只有屬於同一 Area 的 Router 需要該 Area 的共同 LSDB 視圖。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

Hello 開始鄰居發現，交換並同步適用 LSA 建 LSDB，之後 SPF 計路。只有屬於同一 Area 的 Router 需要該 Area 的共同 LSDB 視圖。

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

按 Hello、LSDB、RIB 的次序解釋三個讀回結果。

LAB-FND-008；建立鄰接、測到對方 Loopback，再把一端 Area 改錯並以 show 證據復原。

[LAB-FND-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-008)

#### 複習摘要

Hello 開始鄰居發現，交換並同步適用 LSA 建 LSDB，之後 SPF 計路。只有屬於同一 Area 的 Router 需要該 Area 的共同 LSDB 視圖。

#### 相關 Topic ID

先修 OLD-069。前後相聯 OLD-069, OLD-072, NEW-026。

考綱對照 CCNA v1.1 3.4, 3.4.a, 3.4.b, 3.4.c, 3.4.d。

---

## OLD-072
### OSPF配置

階段 CCNA Foundation

#### 學習目標

配置 OSPFv2 單一區域。

#### 入門說明

network statement 按 local interface IP 及 wildcard 選啟用哪些介面與 Area。並非看到某個遠端 Prefix 就把它直接填入 network。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

network statement 按 local interface IP 及 wildcard 選啟用哪些介面與 Area。並非看到某個遠端 Prefix 就把它直接填入 network。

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

LAB-FND-008，讀 show ip ospf interface 為先。

LAB-FND-008；建立鄰接、測到對方 Loopback，再把一端 Area 改錯並以 show 證據復原。

[LAB-FND-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-008)

#### 複習摘要

network statement 按 local interface IP 及 wildcard 選啟用哪些介面與 Area。並非看到某個遠端 Prefix 就把它直接填入 network。

#### 相關 Topic ID

先修 OLD-071。前後相聯 OLD-071, OLD-073。

考綱對照 CCNA v1.1 3.4, 3.4.a, 3.4.b, 3.4.c, 3.4.d。

---

## OLD-073
### OSPF收斂切換

階段 CCNA Foundation

#### 學習目標

以兩份輸出描述故障收斂。

#### 入門說明

拓撲變化時可能發起 LSA 更新並重算 SPF。判斷收斂時間要取基線、故障發生和資料轉送恢復的觀測點。

#### 技術為何存在

OSPF 是 Link-state IGP，讓同一管理域的路由器自動交換鏈路資訊並依成本選路。

#### 運作原理

拓撲變化時可能發起 LSA 更新並重算 SPF。判斷收斂時間要取基線、故障發生和資料轉送恢復的觀測點。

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

拔測試主線，看鄰居、LSDB、Routing Table 與 ping 恢復的先後。

LAB-FND-008；建立鄰接、測到對方 Loopback，再把一端 Area 改錯並以 show 證據復原。

[LAB-FND-008](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-008)

#### 複習摘要

拓撲變化時可能發起 LSA 更新並重算 SPF。判斷收斂時間要取基線、故障發生和資料轉送恢復的觀測點。

#### 相關 Topic ID

先修 OLD-072。前後相聯 OLD-072, OLD-074, NEW-092。

---

## OLD-074
### AD管理距離與Metric度量

階段 CCNA Foundation

#### 學習目標

區別 AD 與 Metric。

#### 入門說明

Cisco AD 用於相同前綴、不同來源的可信度比較。Metric 用各協定的規則衡量路徑，通常不能直接拿 OSPF cost 比 EIGRP metric。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

Cisco AD 用於相同前綴、不同來源的可信度比較。Metric 用各協定的規則衡量路徑，通常不能直接拿 OSPF cost 比 EIGRP metric。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

對 [110/30] 和 [90/15000] 的相同 Prefix 寫 Router 決定，再換成不同 Prefix 重算。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

Cisco AD 用於相同前綴、不同來源的可信度比較。Metric 用各協定的規則衡量路徑，通常不能直接拿 OSPF cost 比 EIGRP metric。

#### 相關 Topic ID

先修 OLD-073。前後相聯 OLD-073, OLD-075, NEW-026。

考綱對照 CCNA v1.1 3.1, 3.1.a, 3.1.b, 3.1.c, 3.1.d, 3.1.e, 3.1.f, 3.1.g, 3.2, 3.2.a, 3.2.b, 3.2.c / CCNA v2.0 3.1。

---

## OLD-075
### 最長匹配原則

階段 CCNA Foundation

#### 學習目標

把 longest prefix match 與 route installation 分開。

#### 入門說明

已裝入 FIB 的 /26 比 /24 更具體。AD 的取捨先發生在相同 Prefix 的路由來源候選，不用於跨長度轉送選擇。

#### 技術為何存在

Router 把封包送到下一個 IP 網路。Routing Table 是控制平面的選路結果，轉送依資料平面的最長匹配。

#### 運作原理

已裝入 FIB 的 /26 比 /24 更具體。AD 的取捨先發生在相同 Prefix 的路由來源候選，不用於跨長度轉送選擇。

Router 依目的選 FIB 中最具體 Prefix，遞減 TTL 並重新封裝。相同 Prefix 的不同來源由 AD 比較，協定內以其 Metric 比較。IPv4 片段由接收端重組；DF 設置可能需要 ICMP 識別 MTU。IPv6 中途 Router 不做分片。

#### 重要概念

Connected、Local /32、Default Route、Static、Floating Static、AD、Metric、TTL、MTU、DF、Offset、PMTUD。

#### 實務案例

上聯 MTU 降低時小 ping 可能成功，較大的封包斷續。確認尺寸與 DF 再查路徑。若同一目的受多條路由覆蓋，分開讀 RIB 和轉送決策。

#### Cisco CLI／對應操作

ip route 198.51.100.0 255.255.255.0 192.0.2.2；練習備援時在另一個可達 next hop 後指定 AD 200。

#### 驗證

show ip route 198.51.100.70、show ip route static、show ip cef 198.51.100.70（支援時）、traceroute。

#### 故障排查

確認 ingress／egress、最長匹配、next-hop 遞迴及回程，排除 ACL 或 MTU。用來源特定的 ping 減少錯誤推論。

#### 常見錯誤

不同長度 Prefix 一起比 AD；只驗單向；原地把 AD 調低卻沒有解決 next-hop 不可達。

#### 實驗及文字推演

對 /24、/26、/0 指定三個不同的 Host 目的，逐一寫 next hop。

LAB-FND-007 和 LAB-ENARSI-001；先預測 /24 與 /26 的轉送，然後比較協定來源失效前後。

[LAB-FND-007](https://github.com/benleung2004/ccna-study/blob/main/study/learning/labs-foundation.md#lab-fnd-007) / [LAB-ENARSI-001](https://github.com/benleung2004/ccna-study/blob/main/study/Cisco-IOS-XE-%E6%96%87%E5%AD%97%E5%AF%A6%E9%A9%97.md)

#### 複習摘要

已裝入 FIB 的 /26 比 /24 更具體。AD 的取捨先發生在相同 Prefix 的路由來源候選，不用於跨長度轉送選擇。

#### 相關 Topic ID

先修 OLD-074。前後相聯 OLD-074, OLD-076, NEW-058。

考綱對照 CCNA v1.1 3.2, 3.2.a, 3.2.b, 3.2.c / CCNA v2.0 3.1。
