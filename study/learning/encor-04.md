# ENCOR 繁中課程筆記

例子使用練習拓撲。CLI 以裝置版本和權限為準。以 Topic ID 對照學習表。

## NEW-091
### Controller API 與 HTTP 回應

階段 ENCOR

#### 學習目標

對讀兩種 Cisco 控制器 API 結果。

#### 入門說明

Catalyst Center Intent API 常用 Northbound REST；Catalyst SD-WAN Manager 也提供版本化 API。各系統的認證、分頁、task 和 schema 不同。

#### 技術為何存在

Automation 用可重複的流程讀取和部署網絡配置。API 定義程式如何讀資源，JSON/XML/YAML 定義資料怎樣表示。控制器集中下發意圖與收集狀態。

#### 運作原理

Catalyst Center Intent API 常用 Northbound REST；Catalyst SD-WAN Manager 也提供版本化 API。各系統的認證、分頁、task 和 schema 不同。

對有文件的 HTTPS endpoint 發 request，先確認身份及權限。回應可能含 status code、JSON 結果和分頁。對控制設備的操作先做 read baseline、diff、review、變更、讀回。

#### 重要概念

Catalyst Center、Manager、endpoint、JSON payload、paging、task status。

#### 實務案例

兩個控制器匯總 inventory 時以各 API 的唯一設備識別與時間合併，保留來源。

#### Cisco CLI／對應操作

依 [Catalyst Center API](https://developer.cisco.com/docs/catalyst-center/) 與 [SD-WAN Manager API](https://developer.cisco.com/docs/sdwan/) 選 sandbox 只讀操作。

#### 驗證

查 status、content-type、回應欄位、分頁及計數。

#### 故障排查

先比 endpoint/版本與 auth，再看 JSON keys 和空結果，最後對照設備。

#### 常見錯誤

將同一 Token/URL 套兩平台；只查第一頁說沒有設備。

#### 實驗及文字推演

在文字表中追蹤 200+pageToken、202+taskId、403 各下一步。

#### 複習摘要

各平台獨立處理 Auth、分頁及驗證。

#### 相關 Topic ID

先修 NEW-045, NEW-046。前後相聯 NEW-045, NEW-046。

考綱對照 ENCOR v1.2 6.4, 6.5。
