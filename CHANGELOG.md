# 更新紀錄

本網站的版本號採 SemVer（主.次.修）。單一來源是根目錄的 `VERSION` 檔，
頁尾顯示的版本號由 `sitemap/apply-version.py` 依該檔寫入全站頁面。

## v1.43.95（2026-12-12）

`/services/campus-training` 補上「可以到校辦嗎？研習費用怎麼算？」：重點先看加一條、新增一段說明填需求單前要準備的五件事、常見問題與 FAQPage 結構化資料同步加一題。不公開價格，只寫實際作法（到校或線上、依需求報價）。起因是 12/12 重測 Gemini 引用：8 題裡只有「研習費用怎麼算」沒引用鴻綸，頁面原本完全沒有費用段落。已重產 llms-full 與搜尋索引。

## v1.43.94（2026-12-12）

聯絡表單新增選填欄位「從哪裡知道我們」（搜尋引擎、AI 推薦、學校或單位介紹、研習或活動、社群媒體、其他）。後端只轉固定欄位，所以選擇結果接在詢問內容最後一行（`[得知管道：…]`），信件裡看得到；沒選就不加。目的是把 AI 推薦與搜尋帶來的詢問量分開統計。

## v1.43.93（2026-12-10）

修正 `/insights` 結構化資料：麵包屑第 1 筆被誤放一篇 Article（缺名稱，Search Console「導覽標記」回報 1 個無效項目），改回「首頁、最新消息」兩層；該篇移到文章清單，清單與頁面列表一致為 17 筆。全站 207 個麵包屑逐一檢查，只有這一頁有問題。

## v1.43.92（2026-12-10）

最新消息新增〈Nano Banana 3 新增圖層與透明背景，學校帳號能用嗎〉。逐項對 Google 官方部落格、Gemini app、Flow、Google Cloud 四篇發表文章；發表日 12/08（Google Cloud 文章標 12/09）並列。AI Pro for Education 可用 Pics 與 Docs、Slides、Drive 引原句；教育版 Fundamentals、Standard、Plus 與學生帳號官方未寫，標無法確認。文字依去 AI 味中文版流程體檢。

## v1.43.91（2026-12-10）

研習專區新增 /go/1211 長榮大學 AI 研習（2026/12/11），列在歷次研習講義最上方。

## v1.43.90（2026-12-08）

最新消息新增〈Gemini 4 四個型號陸續出齊，Google 追上來了嗎？學校帳號現在能用哪一個〉。內容逐項對 Google 官方部落格（Carbon、Carbon 開放、Hydrogen、Neon 發表文）、Gemini 更新日誌與「關於 Gemini 模型」說明頁；Google 引用的榜單成績標明是官方說法，並附我們 12/08 實際看到的 Artificial Analysis 榜單（Neon 第 6、Carbon 第 7，與 Google 發表時寫的第 3 不同，原因標明無法確認）。學校帳號可用哪些型號官方未列，寫「無法確認」。文字依去 AI 味中文版流程體檢。

## v1.43.89（2026-12-08）

新文章 `/knowledge/school-chromebook-procurement-method`（學校採購 Chromebook 要走哪種方式，行政端採購意圖）。條文取自全國法規資料庫（採購法第 3、14、47、49、93 條），金額取自工程會 111/12/23 令（公告金額 150 萬、中央機關小額採購 15 萬以下），修法進度標明是 2026/07/03 新聞報導、當時未施行。站上共同供應契約頁沒有 Chromebook 品項，文章不判斷型號是否在契約內。`knowledge/procurement` 補一條連過去。

## v1.43.88（2026-12-08）

依搜尋需求調查（GSC 加 Google 台灣搜尋建議）補強：新文章 `/knowledge/google-workspace-pricing-taiwan`（Google Workspace 價格怎麼看，企業端購買意圖，數字逐項對官方定價頁與說明頁，官方沒有公布台幣價所以不寫台幣）。`gemini-lesson-planning` 標題補上「AI 備課」搜尋用語。出題與批改兩篇標題本來就含搜尋用語，不改。

## v1.43.87（2026-12-08）

查證後修正 v1.43.86 的詢問入口文案：移除查不到官方依據的「報價依授權人數、訂閱年限、Workspace 版本而不同」與「Wordwall 分三種版本」。官方教育部選購名單頁對 AI Pro for Education 只寫「參考售價：請與窗口聯繫」，Wordwall 產品序號 1152-0031 已對照官方頁確認，flow.google.com 實測可連到 Google Flow。

## v1.43.86（2026-12-08）

轉化率與排名補強（依 GSC 近 3 個月資料）：Google AI Pro 相關 10 篇（Flow、Notebook、Vids、AI Pro 授權）的詢問入口由「教師研習」或通用授權文案，改成對應搜尋意圖的「索取校園授權報價」（連 `/services/ai-pro-quote`）；Wordwall 頁入口改成採購導向（版本與產品序號、索取報價）。`google-flow-cant-login` 標題與開頭改成先回答「登入入口」，因為「google flow 登入」排名 3.2 但點擊率只有 0.8%。

## v1.43.85（2026-12-08）

`/software` 結構化資料項目編號補成連號（Adobe 移除後 Photontree 由 8 改 7）。

## v1.43.84（2026-12-08）

Adobe 知識頁 `/knowledge/adobe-education` 移除頁尾詢問區塊，並把「代理、協助、報價」說明文字（meta 描述、重點條列、內文、FAQ 與結構化資料）改成中性寫法，只留授權介紹。

## v1.43.83（2026-12-08）

Adobe 知識頁 `/knowledge/adobe-education` 移除兩個詢問區塊（文中「學校想評估數位學習軟體的授權？」與文末「看 Adobe 教育授權方案」），只留介紹內容。

## v1.43.82（2026-12-08）

Adobe 暫時下架（老闆指示）：網站上所有入口拿掉，知識頁 `/knowledge/adobe-education` 內容與網址維持不變，仍在 sitemap，Google 搜尋找得到。移除的入口：軟體頁 Adobe 區塊與 logo、教育部選購名單一列、知識總覽與分類頁列表、站內搜尋、聯絡表單下拉、服務頁與軟體採購頁的簡介文字、台銀共同供應契約的 Adobe 品項（繪圖軟體 43 項改 37 項，價格上限 NT$2,254,793；行政管理軟體 35 項改 31 項）。站內搜尋排除清單在 `sitemap/gen-search-index.py` 的 `HIDDEN_FROM_SITE_SEARCH`，知識列表入口在 `sitemap/knowledge-data.json` 的 hrefs。恢復上架時兩處加回，並從 git 歷史還原契約品項列。

## v1.43.81（2026-12-04）

`/services/ceu` 的「CEU 管理功能」表移除「印表機設定」一列，下載型錄 PDF 同步移除（由未加印原始檔切掉該列再重新加浮水印，腳本 `sitemap/remove-pdf-row.py`），PDF 連結升為 ?v=3，llms-full 重新產生。

## v1.43.80（2026-12-03）

Gemini 轉化入口調整（依 12/02 健檢：Gemini 兩篇自然搜尋進站約 1,080 次，讀者下一頁多去 education-apply，去服務頁與聯絡頁很少）：`knowledge/gemini` 的 h1 對齊搜尋用語改為「怎麼申請」，在重點先看後加「學校要申請或開通 Gemini？」入口（連到本頁申請段、完整申請流程、LINE），申請段加錨點 #apply；`gemini-free-for-teachers-students` 在學校開通步驟後加「轉給資訊組長」卡，附可直接轉貼的一段話；`education-apply` 在核准後三件事之後加規劃諮詢入口（導入服務、LINE）。三個入口各有 data-hl-cta 名稱（apply-top、forward-it、after-approve），GA4 可分辨點擊。

## v1.43.79（2026-12-03）

作者頁 `/author/steve-shen` 補內容（正文約 314 字增至約 805 字）：新增「寫作範圍」（六個教學資源主題連結）、「所屬單位的資歷」（取自 about 已公開的公司資格，明寫不是作者個人資歷）、「鴻綸科技近期到校研習」（2026 年五場，明寫是公司辦理、不特指作者授課）；Person 結構化資料補 knowsAbout，dateModified 更新。不寫作者個人認證與經歷。

## v1.43.78（2026-12-03）

健檢小修：`about` 與 `google/ai-pro-campus` 各一處「無縫」改為口語；`about` 的資歷清單新增「本站文章作者」連到作者頁。

## v1.43.77（2026-12-02）

組織結構化資料統一：`tools/campus`、`tools/data-search`、`tools/games` 的 Organization 名稱與網址改為標準寫法（原為「鴻綸科技 Hunglun Technology」與不含 www 的網址）；54 頁原本只用 @id 引用組織、同頁沒有定義的 publisher、provider、about、parentOrganization、worksFor，補上帶名稱、網址、logo 的完整定義；`knowledge.html` 補上 @id。完整公司資料（地址、電話、資歷）仍只放在 about 頁。

## v1.43.76（2026-12-02）

`tools/training/vibe-coding` 的講師署名簡化為「Steve」，移除結構化資料中的別名，不公開中文本名。

## v1.43.75（2026-12-02）

作者結構化資料統一：同一個作者實體（/author/steve-shen#person）的職稱全站一致為「Google 認證講師」。13 篇 insights 補上 jobTitle 與 worksFor；`tools/training/vibe-coding` 的課程講師原本是沒有 @id 的另一個人物，改為連到同一作者實體，頁面上的講師名稱也一併簡化為「Steve」，不公開中文本名。

## v1.43.74（2026-12-02）

健檢後統一日期：`workspace-editions`、`google-ai-pro-for-education`（12/02 改過開頭）的畫面日期、dateModified、sitemap 一致為 2026-12-02；`padlet`、`gemini-flow-howto`、`gemini-notebook-howto` 以畫面上的最後更新日為準，讓 dateModified 與 sitemap 對齊（內容何時真的改過無法確認，不編日期）。

## v1.43.73（2026-12-02）

`llms.txt` 修正：教學資源總篇數與各主題篇數改依資料檔自動計算（原本寫 81 篇、實際 127 篇）；條目說明改用資料檔裡完整的一句話，30 條被硬切成「…」的描述全部還原；LINE 那行補開頭「- 」；補上作者頁與隱私權政策連結；「優化」改「最佳化」。產生腳本 `sitemap/trim-llms.py` 同步改寫。

## v1.43.72（2026-12-02）

健檢後修正事實寫法：`knowledge/gemini` 補上 11/3 Google 宣布 K-12 學生帳號之後改預設關閉的註記並連到說明文，「個人版訓練模型」改成依官方隱私權專區的說法（可在設定控管），更新日期與 dateModified 統一為 2026-12-02；`services/google-ai-pro` 的訓練模型說法改為「依 Google Workspace 承諾，未經客戶事先許可或指示不會用於訓練」，拿掉未附來源的 GDPR、ISO 27001 字樣，「Gemini Pro 教育版」改為官方名稱 Google AI Pro for Education。

## v1.43.71（2026-12-02）

新增知識庫文章 `/knowledge/google-earth-teachers`「Google Earth 老師怎麼用？建專案、標記與分享給學生」（數位學習軟體與網站，Google 表單、日曆與協作平台）。依 Google Earth 說明四頁核對，官方繁中頁目前顯示英文原文，文章內已註明；教育版帳號是否需要管理員開啟官方沒寫，標無法確認。重建自架字型子集（補上衛、矩、釘與舊缺 6 字），字型 ?v=102、style.css ?v=20261128 全站一起升。

## v1.43.70（2026-12-02）

`gemini-student-safety`、`classroom-guardian-summary` 補上連到 `gemini-child-family-link` 的連結。

## v1.43.69（2026-12-02）

新增知識庫文章 `/knowledge/gemini-child-family-link`「孩子能用 Gemini 嗎？學校帳號與家長 Family Link 的差別」（Gemini 教育版與 Notebook，單篇主題與疑難排解），依 Gemini 說明兩頁核對；官方兩頁對受監護帳戶能否使用 Gemini 說法不一致，文章內並列並標無法確認。

## v1.43.68（2026-12-02）

`meet` 延伸閱讀補上連到 `meet-mute-students` 的連結。

## v1.43.67（2026-12-02）

新增知識庫文章 `/knowledge/meet-mute-students`「Google Meet 老師怎麼靜音學生？全部靜音與鎖定麥克風」（Google Classroom，單篇主題與疑難排解），依 Meet 說明三頁核對；主辦人管理設定預設開關官方沒寫，文章內已標無法確認。

## v1.43.66（2026-12-02）

新增知識庫文章 `/knowledge/classroom-student-groups`「Classroom 學生群組怎麼建？分組派作業、授權與上限」（Google Classroom，單篇主題與疑難排解），依官方「管理學生群組」說明核對；官方沒列出進階版授權是哪些版本，文章內已標無法確認。`classroom-features` 差異化指派段補上連結。

## v1.43.65（2026-12-02）

`account-lifecycle`、`two-step-verification` 延伸閱讀補上連到 `school-account-forgot-password` 的連結。

## v1.43.64（2026-12-02）

新增知識庫文章 `/knowledge/school-account-forgot-password`「學校 Google 帳號忘記密碼怎麼辦？誰能重設、怎麼找管理員」（Google 與 AI 導入，Google 帳號與管理）。依 Google Workspace 管理員說明與 Classroom 說明四頁核對。

## v1.43.63（2026-12-02）

`google-admin` 延伸閱讀與 `classroom-admin-setup` 內文補上連到 `youtube-video-restricted` 的連結。

## v1.43.62（2026-12-02）

新增知識庫文章 `/knowledge/youtube-video-restricted`「此影片已被限制怎麼辦？學校帳號看不到 YouTube 的原因」（分類：Google 與 AI 導入，小分組：Google 帳號與管理）。依 Google Workspace 管理員說明四頁逐項核對；官方沒有列出提示的完整文字，文章內已標明。

## v1.43.61（2026-12-02）

依「身分層」思維調整兩頁開頭：`workspace-editions` 標題改為「Google Workspace 教育版續約怎麼決定？方案比較與授權變更」，開頭改成替學校決定續約的人要能向校長說清楚的三件事；`google-ai-pro-for-education` 只在開頭加一句校長問要不要買時的回答依據，標題不動（該頁主力字排名 3.3、點閱率 26.7%）。頁面事實內容沒有變動。

## v1.43.60（2026-12-02）

`gemini`、`gemini-free-for-teachers-students` 延伸閱讀補上「Google AI Pro for Education 費用怎麼算」與「學校 AI 軟體怎麼採購」兩張卡片；`google-ai-pro-for-education` 補採購卡片。原因：GA4 顯示有詢問轉化的是採購與服務類頁面，高流量的 Gemini 教學頁原本沒有連過去。

## v1.43.59（2026-12-02）

GA4 新增內部瀏覽器旗標：網址加 `?internal=1` 開一次，該瀏覽器之後不再送資料（`?internal=0` 取消），避免自己與同事的點擊混進詢問數字。`assets/main.js` 升 v39。

## v1.43.58（2026-12-02）

Classroom 分類頁（`/knowledge/topic/classroom`）頁首新增官方入口區塊：「前往 Google Classroom 登入」按鈕（連到 classroom.google.com）、登入網址說明，以及登不進去、登入步驟、學生加入課程三個連結。分類頁產生器新增可選的 `entry` 欄位。

## v1.43.57（2026-12-01）

研習專區新增 /go/1201 國立新營高級中學 AI 研習（2026/12/01），列在歷次研習講義最上方。

## v1.43.56（2026-11-27）

主選單「教學資源」下拉新增「Classroom」入口，連到 Classroom 分類頁（`/knowledge/topic/classroom`，含 15 篇 Classroom 相關文章），全站 207 頁都有，增加站內內部連結與曝光。

## v1.43.55（2026-11-27）

搜尋曝光優化第一輪（依 GSC 近 3 個月實際搜尋字診斷）：Gemini 教育版、Gemini 免費給師生兩篇的延伸閱讀補上學校 AI 助手比較（ai-comparison）與 Gemini 認證（gemini-certification）連結；Gemini 認證頁描述加上「考試免費，但目前沒有中文版」（對照 Google 官方 FAQ 的 13 種考試語言確認）。診斷結論：gemini-flow-howto 曝光 82% 在台灣，主要來自「flow」「google flow」短字，屬找工具入口的搜尋，不改標題；padlet、認證頁標題已含最高曝光搜尋字，不動。

## v1.43.54（2026-11-27）

主選單改版：「解決方案」下拉依選單文字顯示寬度由短到長排成階梯（教育解決方案、學校 AI 研習、企業數位方案、Google 解決方案、代理數位學習軟體、設備採購與共同供應契約、Chromebook 載具管理 MDM、T&L・Education Plus 授權），拿掉 v1.43.53 的分隔線；「教學資源」下拉的「教學資源知識庫」改名「知識庫」。

## v1.43.53（2026-11-27）

主選單「解決方案」下拉重排：學校項目依類型放一起（教育解決方案、Google 解決方案、T&L・Education Plus 授權、學校 AI 研習、代理數位學習軟體、Chromebook 載具管理 MDM、設備採購與共同供應契約），企業數位方案放最後並加分隔線。首頁服務卡片 4 張的分頁桌機改 2x2。style.css 版號統一升到 20261126。

## v1.43.52（2026-11-27）

最新消息新增〈Gemini Bots 傳聞：只有一則貼文，Google 沒公告〉：X 上 11/26 的貼文預告 Gemini Bots，查不到 Google 官方公告，功能、時程、教育版是否提供都標「無法確認」；Neon 一項對照 Google 官方 11/18 發表的 Gemini 4 Neon 文章。

## v1.43.51（2026-11-26）

〈學校 Google 帳號怎麼申請〉步驟一補上實際入口連結：從零開始的 Workspace for Education 註冊頁、已有 Workspace 的升級入口（管理主控台網域頁面）、Google 官方說明頁。

## v1.43.50（2026-11-26）

工具頁事實查證：Flex 部署說明的「強制重新註冊」改成官方實際說法（ChromeOS 131 起 Flex 只支援要求使用者憑證重新註冊，沒有自動重新註冊，官方兩份說明不一致）；授權管理說明「收回後 24 小時」改為「最多可能要等 24 小時」。

## v1.43.49（2026-11-25）

依官方 Gemini Notebook 額度頁原始表格更正〈Google AI Pro for Education 校園方案〉：基礎版與進階版的筆記本、來源、對話、語音與影片摘要、報表、Deep Research 數字都與官方一致；資訊圖表與簡報官方沒有公布每日數字，原本寫的 3 與 15 已拿掉；補上基礎版心智圖、進階版電影級影片摘要的額度，並說明官方兩個頁面對 AI Pro for Education 的分級用語不同。

## v1.43.48（2026-11-25）

全站文章事實查證（169 頁，對照官方頁面原文）後的第一輪更正。確定錯誤已改：寄到 Gmail 退信 550 5.7.40 的原因是缺 DMARC（原寫成 SPF／DKIM）；CEU 授權只能在硬體故障時轉移到同型號機器；Gemini Notebook 檢查大綱不限 Ultra；Vids 音樂額度 Teaching and Learning 增購為 50 與 20 次；Meet 各版本單場上限都是 24 小時、Teaching and Learning 加購也能錄影；Gemini 學生專區 EEA 也可用；Expert Intelligence 管理員可控制；Google 認證講師申請條件、考試作答時間、教練時數改為官方寫法；Classroom 情境感知存取與評分量表版本說法；AI 素養認證場次更新為官網現列的 12 月 19 日；共同供應契約品項數 916 更正為 912。查不到官方原文的說法（Photontree「唯一認證」、Padlet 單檔上限、部分額度）改成保守寫法或標註不一致。

## v1.43.47（2026-11-25）

更正 Google 認證考試費用：依 Google 官方 FAQ 與語言說明頁，Certified Educator Level 1、Level 2 考試在所有開放語言都免費（繁體中文在內），Trainer 技能測驗也免費；原本寫「部分語言免費」「以官方公告為準」不正確。Trainer 課程本身的費用官方沒寫，標「無法確認」。

## v1.43.46（2026-11-25）

官網拿掉自家與第三方的金額，改成「以官方公告為準」或「依需求報價」：網站設計服務頁的單頁式網站起價、Gemini 4 Argon 的 API 價格、Google 認證考試費與 Trainer 測驗費、AI 素養認證報名費與退款手續費、平板計畫補助上限。台灣銀行共同供應契約的決標單價範圍保留。llms.txt 與 llms-full.txt 同步。

## v1.43.45（2026-11-25）

依 SEO 健檢修正：首頁標題「全站導覽」改為「鴻綸科技｜Google for Education 認證夥伴，教師研習與導入」；Google 合作夥伴頁「服務範圍」改為「台南新營在地服務，範圍涵蓋全台」並寫出地址；llms.txt 教學資源條目縮成一句（96KB 降到 57KB，完整內容留在 llms-full.txt）；活動頁 24 個 Event 補 eventStatus；服務頁移除沒有網址的情境 ItemList；兩篇最新消息的資料來源補上官方與報導連結。

## v1.43.44（2026-11-25）

作者頁〈Steve Shen〉職稱改為「Google 認證講師」，與文章 schema 的 jobTitle 一致。

## v1.43.43（2026-11-25）

新增作者頁〈Steve Shen〉（`/author/steve-shen`，ProfilePage 加 Person schema，職稱鴻綸科技講師，只寫站上已有的事實）。136 個頁面的作者從「鴻綸科技 Steve」改為連到作者頁的 Steve Shen，文章 schema 的 author 補 @id 與 url。新增 `sitemap/apply-author.py`（冪等），`new-article.py` 模板同步。

## v1.43.42（2026-11-25）

修正〈Gemini 學生專區開放教育版〉頁面的更新日期：頁首已寫 11 月 4 日更新，但「最後更新」、`dateModified` 與 sitemap 的 lastmod 還停在 10 月，三處改為 2026-11-04。

## v1.43.41（2026-11-24）

教師小幫手新增「班級秩序登記表」（/tools/class-register/）：風紀用手機或電腦線上登記，按送出後當天鎖定不能再改；導師用密碼進後台，看每天有沒有送出、每週累計與每月結算，有錯可以修改或解除鎖定。登記項目、公約、處理規則都由導師自己設定。資料存在導師自己的 Google 試算表，網站不經手任何學生資料。風紀登記連結自帶導師的雲端網址，風紀打開確認一次後，該裝置就會記住。

## v1.43.40（2026-11-24）

新增教學資源文章〈Google Workspace for Education 是什麼？包含哪些服務、哪些機構符合資格〉（`/knowledge/workspace-for-education-intro`，Google 與 AI 導入主題，內容依官方英文說明頁中譯整理，付費版本不列清單、以 Google 當期公告為準）。同日把〈Classroom 學生常見操作〉改為〈Classroom 登入與學生常見操作〉，新增「第一次登入」章節（電腦與手機步驟都對照官方登入說明頁），原本的缺口題「Classroom 登入」不另開重複文章。教學資源由 120 篇變 121 篇；sitemap、llms.txt、llms-full、搜尋索引與分享圖同步。

## v1.43.39（2026-11-24）

依老師搜尋方向新增三篇教學資源文章：〈Classroom 學生常見操作：加入課程、退出課程、改名字、登出一次看懂〉（`/knowledge/classroom-student-faq`，Classroom 主題）、〈Gemini Notebook 生成簡報：步驟、大綱檢查、修改與匯出 PPTX／PDF〉（`/knowledge/gemini-notebook-slides`，Gemini 主題）、〈AI 批改作文怎麼做？用 Gemini 建評分標準、寫評語，分數由老師定〉（`/knowledge/ai-essay-grading-gemini`，Google 與 AI 導入主題）。前兩篇的步驟與限制都對照 Google 官方說明頁原文，作文篇的提示詞範本標明為實務建議。教學資源由 117 篇變 120 篇；sitemap、llms.txt、llms-full、搜尋索引與分享圖同步。

## v1.43.38（2026-11-23）

授權管理系統顏色統一：指派綠、收回紅、跳過灰、出錯琥珀，套用在名單、預演統計與列、執行紀錄；資源版本號 ?v=20261123c，說明書截圖同步更新；操作說明書加上「登入被擋下時，管理員到哪個網址加入用戶端 ID」。

## v1.43.37（2026-11-23）

主選單「AI 最新消息」改名「最新消息」（網址 /insights 不變），因為內容不只 AI，也會放學校近期常遇到的問題；全站選單、頁首、麵包屑、結構化資料、搜尋索引、llms 檔同步改名。「最新消息」頁新增置頂一篇〈寄到 Gmail 被退信？學校網域補設 MX、SPF、DKIM 教學〉並補上說明文字。

## v1.43.36（2026-11-23）

授權管理系統（`/tools/license-manager/`）更新到新版：指派時「已有授權」算成功、補上帳號批次作業頁與相關模組（資源版本號 ?v=20261123b）；新增《操作說明書》與《運作原理》兩份圖文說明（鴻綸品牌淺色版），商用工具頁加入口。

## v1.43.35（2026-11-23）

新增教學資源文章〈寄到 Gmail 被退信？學校網域補設 MX、SPF、DKIM 教學〉（`/knowledge/gmail-dns-setup`），歸在「Google 與 AI 導入」的「Google 帳號與管理」。9 張管理後台截圖，說明退信代碼 550 5.7.40、從電子郵件設定狀態頁補 MX、SPF、DKIM，並附給網管的申請信範本與 5 題常見問題。教學資源由 116 篇變 117 篇；sitemap、llms.txt、llms-full、搜尋索引與分享圖同步。通用版，不含任何客人學校的資料。

## v1.43.34（2026-11-23）

還原 wordwrap.js 到 v1.43.31 以前的原始版本（v1.43.32、v1.43.33 試過分片與分區塊處理：線上量不到 TBT 改善，分區塊版還讓 /knowledge 版面位移 CLS 從 0 升到 0.121，已放棄）。wordwrap.js v5（版號必須往上加，否則瀏覽器會沿用 v4 的快取）。


## v1.43.33（2026-11-23）

wordwrap.js 改成按頂層區塊分桶處理：每區塊插完斷點就套 keep-all，區塊間等一個畫面更新，讓排版工作分散（v1.43.32 只拆了插斷點，最後仍一次整頁重排，線上量不到改善）。9 頁手機與桌面比對，HTML 與計算樣式與舊版一致。wordwrap.js v4。


## v1.43.32（2026-11-23）

手機載入速度：wordwrap.js 中文斷詞改成分片處理（每片 8 毫秒，原本一次卡住主執行緒約 0.3 秒），最後結果與原本逐位元組相同（9 頁手機與桌面 DOM 比對）；52 頁結構化資料（WebPage、AboutPage、ContactPage、CollectionPage）補 description；21 條已被 Google 搬家的外部連結換成最終網址。


## v1.43.31（2026-11-23）

無障礙對比修正：知識庫列表分類標籤的藍、綠、橘字加深到對比 4.5 以上，文章「重點先看」標題的 Google 藍在淺色底下加深（原本 3.3）。style.css v166。


## v1.43.30（2026-11-23）

AI 爬蟲視角健檢後修正：隱私權政策等 3 頁正文 email 補上 email_off（原本被 Cloudflare 改成亂碼，爬蟲讀不到）；教育部選購名單已失效的 sdc.org.tw 連結改指名單總頁；15 頁 description 補到 80 到 160 字；/tools/data-search 標題與頁面一致、/tools/commercial 標題補長；首頁重複的「常見問題」h2 改名；「調性」改「風格」；robots.txt 明列 GrokBot、xAI-Bot。


## v1.43.29（2026-11-23）

主選單「解決方案」第 2 項「Google AI Pro 授權導入」改名「Google 解決方案」（與 /google 頁面標題一致，該頁涵蓋 AI Pro、Workspace、Chromebook、研習）；/services 標題拿掉「Google AI Pro for Education 授權」，改為「教育方案與服務項目｜授權導入・AI 研習・設備採購」，避免與 /google 搶同一批搜尋詞。


## v1.43.28（2026-11-23）

主選單「解決方案」下拉補回「教育解決方案」總覽入口（/services，排在最前面），並把全站 200 頁的下拉統一成同一份（/google 等頁原本停在舊的 4 項版本）。


## v1.43.27（2026-11-23）

教師小幫手頁說明文字補到 80 字以上（符合 SEO 建議長度）。


## v1.43.26（2026-11-23）

教師小幫手頁拿掉藥品與動物用藥兩張卡（那兩個網站歸「資料查詢網站」分類，該頁本來就各有一張卡），簡介句、說明文字與結構化資料同步修正。


## v1.43.25（2026-11-23）

英文自學課程（117 頁）獨立成子網域 english.hunglun.com：舊網址 /tools/english* 逐條 301 到新網址（/、/level-N、/lesson-N），官網不再收錄這些頁，學習專區的卡片改連新網站；sitemap、llms.txt、llms-full.txt、search-index.json 同步移除。學習進度存在瀏覽器 localStorage，換網域不會跟著走。


## v1.43.24（2026-11-23）

教師小幫手分類頁：「藥品與動物用藥許可證查詢」拆成兩張卡，藥品（med.hunglun.com）與動物用藥（vet.hunglun.com）各自連到自己的網站。


## v1.43.23（2026-11-23）

手機載入速度：GA（gtag.js 約 178KB）改成頁面載完後才下載，不再跟首屏搶頻寬，載入前的事件排進 dataLayer 不會掉；服務頁 LCP 分類圖移除 lazy、加 fetchpriority=high；main.js v38。


## v1.43.22（2026-11-23）

字型子集重建，補進公司沿革新增的字（坦、憂、扮、淹、潮、艱、蛻、鬧），字型版號 v98、style.css v165、fonts.css v45；授權管理系統兩頁補上自架字型。


## v1.43.21（2026-11-23）

修手機（iPhone）主選單「解決方案」「教學資源」展開後箭頭一直停在展開方向：iOS 點過之後 `:hover` 會黏住，改成只有真的有滑鼠的裝置（`@media (hover: hover)`）才套 hover 效果，手機只看 `.open`。style.css 升 v164。


## v1.43.20（2026-11-22）

關於頁「公司沿革」移到品牌理念文章（含預約諮詢按鈕）之後，「官方資歷與師資陣容」留在原位。


## v1.43.19（2026-11-22）

關於頁新增品牌理念文章「導入 AI 的終點，不是買了多少工具，而是讓團隊找回工作的從容」，內嵌在 `about.html` 的 `#philosophy`，含三個階段蛻變的卡片區塊與預約諮詢按鈕（連到 /contact）。


## v1.43.18（2026-11-21）

教學資源新增 9 篇 2026 年 11 月新功能文章，並更新 1 篇。選題依據是 Google Workspace Updates 11 月公告日期加上台灣 Google 搜尋建議，只寫官方頁有寫的內容，公告沒寫的（例如 Nano Banana 2.1 額度）如實標明沒寫。

- Classroom：`classroom-guided-learning`（引導式學習派到作業）、`meet-share-presentation`（Meet 分享簡報與新的檔案連結功能）
- Gemini 教育版與 Notebook：`gemini-skills-sharing`（技能分享與加入檔案）、`nano-banana-2-google-pics`（Nano Banana 2.1）、`gemini-notebook-interactive-site`（Notebook 互動網站）
- Google 與 AI 導入：`workspace-studio`（Studio 管理員設定）、`apps-script-gemini`（Apps Script 的 Gemini）
- 資安與個資法遵：`classroom-audit-log-columns`（稽核記錄新欄位）、`drive-gemini-data-classification`（Drive 自動資料分類）
- 更新舊文：`google-vids-education-limits` 補「素材區」段落與 FAQ

每篇都放進原有分類的既有小分組，沒有新增選單或分組。

## v1.43.17（2026-11-21）

站內連結補強（不動版面）：站內被連次數最少的高流量文章（padlet 1 條、ai-literacy-certification 2 條、gemini-flow-howto 5 條），在 7 篇相關文章既有的「延伸閱讀」清單最後各補 1 條連結：wordwall、kahoot、thinglink、edpuzzle 連到 padlet；gemini-certification-process、gemini-certified-student 連到 ai-literacy-certification；gemini-make-slides 連到 gemini-flow-howto。三種寬度斷行檢查通過。

## v1.43.16（2026-11-21）

- `/knowledge/padlet` 新增「Padlet 在課堂怎麼用？五種常見做法」：台灣搜尋「padlet是什麼」前三名都是教學應用頁，本頁原本偏採購說明，缺課堂用法。
- 斷行補修：英文課列表標題（`/tools/english-1` 至 `-5`，68 個）、英文課徽章說明、知識庫首頁兩個推薦標題、`classroom-troubleshooting` 資料來源、`google-partner` 的「成功案例」，用 `.nowrap` 綁住尾端避免孤字或斷詞。全站三種寬度橫向溢出 0 處。

## v1.43.15（2026-11-20）

全站斷行檢查與修正。`check-linebreak.py` 一度回報 967 處，查證後多數是誤報：綁字用的 `.nowrap`（inline-block）被當成獨立區塊，只量到段落前兩個字；已修檢查器。修正後剩 137 處真問題，主因是句子結尾是連結時（`…</a>。`），inline-block 讓句號可以單獨掉到下一行。`.nowrap` 改為 `display: inline`（仍不可斷行），全站 style.css 版號升到 v163。複查全站三種寬度剩 23 處，皆為原本就有的 `/tools/english*` 孤字與少數行沒填滿。

## v1.43.14（2026-11-20）

依 Steve 指示，網站不寫實際價格：v1.43.13 在 `/knowledge/gemini`、`/knowledge/google-ai-pro-for-education-cost` 補的費用 FAQ 拿掉美元牌價數字，改為「依授權人數與訂閱方式計算，以當期夥伴報價為準」。

## v1.43.13（2026-11-20）

補「gemini 教育版 費用」缺口：台灣搜尋前九名沒有我們。依 Google 官方 AI Pro for Education 方案頁，`/knowledge/gemini` 與 `/knowledge/google-ai-pro-for-education-cost` 各補一題 FAQ（頁面與 FAQPage 結構化資料同步）：Gemini for Education 隨 Workspace 教育版內含不另收費；AI Pro 加購牌價每人每月 24 美元（月繳）、20 美元（年約），僅限 18 歲以上；台灣實際採購以夥伴報價為準。

## v1.43.12（2026-11-20）

研習專區新增 /go/1121 嘉義市私立東吳高級工業家事職業學校 Google AI Pro 研習（2026/11/21），列在歷次研習講義最上方；頁面名稱「研習紀錄與講義專區」改為「研習講義專區」（標題、麵包屑、分頁籤、結構化資料、llms.txt 同步）。

## v1.43.11（2026-11-20）

依搜尋需求補內容缺口：Google 自動完成與 GSC 都有人搜「padlet 教育版 費用」「wordwall 教育版 價格」，但 `/knowledge/padlet`、`/knowledge/wordwall` 全文沒有「費用」字樣（台灣搜尋結果該字我們排第 5）。兩頁各補一題「費用怎麼算」FAQ（頁面與 FAQPage 結構化資料同步），只寫已確認事實，單價標明以原廠當期公告為準。

## v1.43.10（2026-11-20）

搜尋排名分流：`/services/google-ai-pro` 與 `/google/ai-pro-campus` 原本標題都以「Google AI Pro for Education」開頭，和主文章 `/knowledge/google-ai-pro-for-education` 搶同一批關鍵字（GSC 顯示服務頁在該字排 7.0 名、曝光 967）。服務頁改為「學校導入 Google AI Pro：授權開通與教師研習服務」，簡報頁改為「智慧校園導入簡報」，讓「是什麼」類查詢集中到主文章；簡報頁補一條連到主文章的站內連結。

## v1.43.9（2026-11-20）

`/landing`（廣告落地頁，保留）的「網站效果」入口原指向已拿掉的 /enterprise#effects，改連特效展示館 demo.hunglun.com（新分頁開啟），數量字樣由 8 種改為 40 種。

## v1.43.8（2026-11-19）

研習專區「歷次研習講義」列表拿掉右側網址文字，改為整列的日期與研習名稱可點（開啟當場講義），連結目標不變；說明句同步改為「點日期或研習名稱就能開啟當場講義」。

## v1.43.7（2026-11-19）

「解決方案」下拉選單的「Chrome 載具管理 MDM」改為「Chromebook 載具管理 MDM」。

## v1.43.6（2026-11-19）

「解決方案」下拉選單的「CEU 教育升級版授權」改名為「Chrome 載具管理 MDM」（連結不變，仍到 /services/ceu）。

## v1.43.5（2026-11-19）

企業頁（/enterprise）拿掉「客戶委託案例」（只剩會員集點一張）與「網站互動效果範例」兩個區塊，連同頁內目錄連結、案例結構化資料與 effects.css／effects.js 載入；`/services#effects` 舊錨點改轉到 /enterprise。

## v1.43.4（2026-11-19）

全站「解決方案」下拉選單補上「CEU 教育升級版授權」，連到 /services/ceu 型錄頁。

## v1.43.3（2026-11-19）

企業頁（/enterprise）拿掉與企業方案不相關的店家網站案例（伊登森活、喜翻親子感統遊戲空間），只留會員集點系統；同步移除頁內結構化資料、`llms.txt`，並重產 `llms-full.txt`。

## v1.43.2（2026-11-19）

解決方案補回主力產品入口：全站「解決方案」下拉選單新增「T&L・Education Plus 授權」（連到 Workspace 頁）與「代理數位學習軟體」（連到 /software）；教育解決方案頁把兩張卡片標題與說明改為明確寫出 T&L、Education Plus 與代理軟體。腳本 `sitemap/add-solution-nav-items.py`（可重複執行）。

## v1.43.1（2026-11-19）

v1.43.0 的中段入口與文末 LINE 鈕擴大到其餘知識庫文章（共 105 頁），依主題頁分類對應四種入口：授權評估（連 `/services/google-workspace`）、教師研習（`/services/campus-training`）、數位學習軟體（`/software`）、設備採購（`/services/procurement`），資安與個資類連網域導入設定服務。文末「聯絡我們」依類別帶 `?topic=`；`/contact` 的主題預選新增 `procurement`、`software`。文案只用站上已有的服務說明。不動任何文章的 `<title>` 與 `<h1>`。

## v1.43.0（2026-11-19）

依與 GeminiA 討論轉化率與反向連結 5 輪的結論，先做站上能直接完成的部分：點擊前十名的 9 篇知識庫文章（授權評估 4 篇、教師認證與備課 5 篇）在第 3 個 `<h2>` 前加一個「中段入口」（標題、一句話、服務頁鈕、LINE 鈕，文件流內不遮內文），文末原有 CTA 的「聯絡我們」改帶 `?topic=aipro／training` 並加「加官方 LINE 詢問」鈕。電腦版點文章內的 LINE 鈕會跟右下角浮動鈕一樣彈出 ID 卡片（lin.ee 在電腦上開不了對話）。GA4 沿用既有事件：`line_click`、`form_click` 的 placement 新增 `article_mid`／`article_end`，新增 `service_cta_click`，並帶 `target_path`。不動這 9 頁的 `<title>` 與 `<h1>`（排名 4 到 6 名，先不碰）。批次腳本 `sitemap/add-article-cta.py`（可重跑）。`style.css` v162、`main.js` v37。討論紀錄與後續 8 週排程見 `文件/2026-11-19-轉化率與反向連結計畫.md`。

## v1.42.14（2026-11-18）

主選單右側按鈕「線上諮詢」改為「聯絡我們」（含手機選單內的連結）；「教學資源」下拉新增「研習專區」（連到 `/tools/training`，進去仍需密碼）。修正 iPhone 上 `/contact` 要左右拉的問題：iOS Safari 遇到「、」後接 `.nowrap` 行內元素不會換行，整頁被撐到 530px；`.nowrap` 改為行內區塊後可在區塊之間換行（用 WebKit 在 393px 寬重現並驗證，530px 變 393px）。`style.css` v161。選單由 `sitemap/restructure-nav-v3.py` 產生。

## v1.42.13（2026-11-18）

手機與平板的主選單改成可收合：「解決方案」「教學資源」預設收合並顯示箭頭，點一下展開、點另一個自動收起前一個，不再整串展開（原本 16 列縮為 7 列）。`style.css` v160、`main.js` v36（展開程式原本只在純觸控裝置啟用，改為所有裝置）。

## v1.42.12（2026-11-18）

知識庫兩篇文章標題補上搜尋熱詞（工具與服務名稱不放「免費」）：《Gemini 教師免費嗎？老師可以免費用嗎？…》（對應「gemini 教師 免費」）、《AI 出題工具怎麼選？免費與付費做法比較…》（對應「ai 出題 工具／免費」）。其餘知識庫標題原本就有「免費」，不動。

## v1.42.11（2026-11-18）

拿掉我們自己的工具與服務說明裡的「免費」（Steve 指定，認為降低身價）：工具總覽、教師小幫手、學習專區、英文自學（110 堂課與 6 個等級頁的說明）、回條與照片工具、校園研習、Chromebook 借用評估、FAQ、llms.txt 與舊導覽頁共約 130 頁。FAQ「成功案例中的工具可以免費使用嗎？」改為「網站上的公開工具要付費嗎？」。**保留**：知識庫、最新消息與服務頁中對 Google、Gemini、Padlet、開源軟體、ChromeOS Flex 等第三方方案「免費版與付費版」的事實描述，以及 Gemini 免費帳號、前 200 台免費等價格事實。

## v1.42.10（2026-11-18）

教學資源下拉的「全部免費工具」改為「全部工具」（Steve 指定，名稱不放「免費」）。

## v1.42.9（2026-11-18）

依搜尋資料改寫 7 頁的網頁標題與說明（選單文字不變）：教師小幫手（加「免費 AI 出題工具」）、學習專區（「免費學習遊戲平台、國小英文」）、教學資源（「Gemini 教學手冊、Google Classroom 教學」）、藥品查詢（「藥品許可證查詢系統」）、解決方案頁（「教育方案與服務項目」）、校園研習（「教師 AI 研習」）、成功案例（「AI 智慧教室規劃與設備」）。依據見 `工作紀錄/官網製作與SEO/關鍵字依據-2026-11-18.md`（GSC 搜尋詞與 Google 搜尋框自動建議）。

## v1.42.8（2026-11-18）

主選單下拉名稱「Google 教學資源」改為「教學資源」（Steve 指定）。

## v1.42.7（2026-11-18）

「藥品許可證查詢」從「Google 教學資源」下拉移出，歸到「教師小幫手」：分類頁 /tools/campus 新增「藥品與動物用藥許可證查詢」卡片（兩個前往按鈕），藥品查詢頁 /tools/data-search 的選單亮點改亮教師小幫手；教學資源下拉剩 3 項。/tools/data-search 網址與頁面保留。

## v1.42.6（2026-11-18）

「學習專區」（給學生）從「Google 教學資源」下拉移出，改成主選單最上層的單一連結，名稱由「學生學習專區」簡化為「學習專區」；英文課頁面的選單亮點歸到學習專區。選單現為：關於我們｜解決方案▾｜成功案例｜教師小幫手｜學習專區｜Google 教學資源▾｜線上諮詢（1281 到 1920 寬度已用瀏覽器量過，無重疊、無折行）。

## v1.42.5（2026-11-18）

成功案例頁 /cases 改為「協助多所醫專、科技大學、職業學校規劃 AI 智慧教室」：先列智慧教室規劃範圍（沿用 /services/chromebook 已公開的標準組成），再依學校類型（醫專與護專、科技大學、高中職與職業學校）整理，不列校名。研習紀錄與 3 張真實研習照搬到 /services/campus-training 的「近期研習場次」，更新到 2026-11-12，並加 `#recent` 錨點；舊 `#recent` 轉址改指該頁。標題、描述、llms 同步。

## v1.42.4（2026-11-18）

成功案例頁 /cases 只留學校與大專院校的 Google AI 教師研習紀錄（含 3 張真實研習照）；移除「客製網站與系統開發案例」（伊登森活、喜翻、會員集點），這三個案例保留在 /enterprise。標題改為「成功案例｜學校 Google AI 教師研習與教育導入實績」，描述、導言、結構化資料、llms 同步；舊 `#projects` 錨點改指 /cases。

## v1.42.3（2026-11-18）

「教師 AI 小幫手」改回「教師小幫手」（Steve 指定，不加 AI）；選單、分類頁標題、麵包屑、結構化資料、工具總覽、llms 同步。

## v1.42.2（2026-11-18）

主選單「教師 AI 小幫手」改成單一連結（點進去是 /tools/campus 分類頁，不再是下拉選單）；分類頁與全站相關名稱由「校園小工具」統一改為「教師 AI 小幫手」（標題、麵包屑、結構化資料、工具總覽卡片、llms）。網址 /tools/campus 不變。

## v1.42.1（2026-11-18）

主選單第一個下拉的名稱由「教育解決方案」改回「解決方案」（Steve 指定）；其餘名稱不變。

## v1.42.0（2026-11-18）

主選單新增「教師 AI 小幫手」（校園小工具總覽、回條 AI 辨識、照片填入 Word），其餘兩組改以搜尋關鍵字命名：「教育解決方案」「Google 教學資源」；研習專區（需密碼）移出主選單，仍可從 /tools 進入。成功案例頁標題改為「成功案例｜Google 教育導入、學校 AI 研習與客製網站案例」，區塊標題同步改為關鍵字寫法，學校研習案例區加入 3 張真實研習照；首頁巡覽第 4 景由 AI 示意圖換成真實研習照。選單由 `sitemap/restructure-nav-v3.py` 產生。

## v1.41.9（2026-11-18）

下架兩個未完成品：寄信小幫手（連同只剩它一個工具的「行政效率工具」分類，刪除 /tools/mail、/tools/admin，舊網址 301 到 /tools，選單、首頁、工具總覽、sitemap、llms 全部移除）、classAI 作業評分小幫手（校園小工具頁卡片、結構化資料、文章《AI 批改作業工具怎麼選》內的介紹與 FAQ 一併移除）。

## v1.41.8（2026-11-18）

成功案例頁 /cases 只留真正的案例：「客戶委託案例」（伊登森活、喜翻、會員集點）與「學校研習案例」（原近期研習場次）。公司數字、六種導入情境、可獨立查證的資格、常見問題（含 FAQPage 與情境 ItemList 結構化資料）整塊搬到 /services 的「服務規模與導入情境」；`#scenarios`、`#credentials` 錨點跟著改到 /services。研習日期欄改 200px 並禁止折行。

## v1.41.7（2026-11-18）

成功案例頁的「近期研習場次」更新到 2026-11-12：補敏惠護專（11/10、11/12）、高雄女中、長榮大學、北港高中、臺南商職、南光高中、吳鳳科大（9/16、9/30）、樹人醫專；7 月前的場次收進「更早的 2026 年場次」，並加課堂花絮連結。場次名稱來源是已公開的 /tools/training 與 /events。

## v1.41.6（2026-11-18）

「成功案例」從 /services 的分頁拆成獨立頁 /cases（標題、麵包屑、結構化資料都是成功案例）；/services 只留解決方案。全站主選單與內文的 `/services#cases` 等連結改指 /cases；舊網址由 services.html 的小段 JS 轉過去；刪除 `_redirects` 的 `/cases /services#cases`（會與新頁互相轉圈）；sitemap、llms.txt、llms-full.txt、search-index.json 同步。

## v1.41.5（2026-11-18）

成功案例分頁的客戶委託案例改成統一版型：左側客戶名稱、標籤與連結，右側「客戶、我們做了什麼、交付內容」。內容只用可查證的事實（頁數、功能、位置），不放未經證實的成果數字。

## v1.41.4（2026-11-18）

服務項目頁的 ItemList 結構化資料改列伊登森活與喜翻兩個客戶案例，不再列已移走的 4 個工具。

## v1.41.3（2026-11-18）

成功案例分頁改放「客戶委託案例」：伊登森活 Idun Beauty SPA、喜翻親子感統遊戲空間、會員集點系統（內容沿用企業頁），取代 v1.41.2 移除工具後留下的空缺；`#projects` 錨點保留，連結不用改。

## v1.41.2（2026-11-18）

成功案例分頁移除「已上線的作品」四個工具與「4 套工具」數字（工具已收進工具與教學資源），數字帶改為四格；首頁巡覽「成功案例」、404、AI 開發頁、llms.txt 的舊 `#projects` 連結改指 `#cases` 或 `/tools`；重新產生 llms-full.txt。

## v1.41.1（2026-11-18）

首頁還原照片捲動巡覽（5 景，鏡頭推進穿越），並加上場景編號「01 / 05」與底部進度條；捲動長度由 350vh 縮為 320vh。階段二曾誤刪此段，主選單 5 項與其他改動不變。

## v1.41.0（2026-11-17）

階段二「首頁與導覽列商業純化」。所有頁面網址一律不變，免費工具、學習專區、藥品查詢、行政工具的網址都沒動。
- 主選單從 10 項精簡成 5 項：關於我們、解決方案（Google 授權、校園研習、設備採購、企業方案）、成功案例、工具與教學資源（學習專區、藥品查詢、行政小工具、教學資源、AI 最新消息、全部工具總覽），右側深色按鈕「線上諮詢」。309 頁同步，沿用 `sitemap/restructure-nav-v2.py`，連結全寫在 HTML 裡。`/software`、`/services` 改由頁尾與首頁服務區連到，被連頁數不變。
- 首頁拿掉「關於我們、解決方案、成功案例、常見問題、聯絡我們」捲動巡覽（跟選單與頁尾重複）。
- 首頁「我們的服務」15 項由四個收合區改成四個頁籤，預設顯示 Google 授權與培訓，四個面板內容都在 HTML，沒有 JavaScript 時全部顯示，支援鍵盤方向鍵。
- 首頁「客製化工具」與「學習專區」收進頁尾上方的「鴻綸數位實驗室」橫幅，16 個工具放在預設收合的區塊裡。
- 公開工具頁（學習專區、行政工具、校園工具、資料查詢、寄信工具、英文課共 125 頁）頂部加「← 返回鴻綸科技官網」。有密碼的商用工具與研習講義不加。
- `llms.txt` 的藥品與動物用藥查詢補上教學輔助與客製開發實績的定位說明。
- 實測：首頁整頁高度桌面縮短 47%（7408 到 3928 像素）、手機縮短 37%（8034 到 5095 像素），無橫向溢出、無 JavaScript 錯誤。
- 版號：style.css v159、landing.css v46、landing.js v18。

## v1.40.8（2026-11-16）

新增 3 篇 Google 教學文章，依台灣搜尋建議選題，官方來源逐一驗證皆回 200：`gemini-certified-student`（Gemini 認證學生版：K-12 學生 13 歲起、大學生 18 歲以上、免費、效期 3 年）、`meet-education-limits`（Google Meet 教育版：Fundamentals 與 Standard 不能錄影、會議上限 24 小時、錄影最長 8 小時、出席報告）、`gemini-error-troubleshooting`（Gemini 錯誤代碼與官方 7 個排除步驟）。寫作時同時最佳化三層：AEO（標題含問句或具體結果、「重點先看」第一句即答案、FAQ 用搜尋者問法 5 題）、GEO（正文有具體數字與日期，每篇 2 到 3 個 Google 官方來源，官方沒寫處明寫「無法確認」）、SEO（核心詞放標題前段、描述 88 字以上、分享圖、Article／FAQPage／BreadcrumbList 結構化資料）。另補內部連結網：10 個舊文章的「相關閱讀」或「延伸閱讀」加入新文章連結，涵蓋 `gemini-certification`、`gemini-certification-process`、`gemini-student-safety`、`meet`、`gemini-faq-limits`、`gemini-basics`、`gemini-teaching-prompts`、`gemini-notebook-teacher-prep`。刻意不引用的數字：Meet 各版本參與者人數上限（官方比較表欄位解析擠在一起無法確認）；並標出官方頁並列矛盾處：Meet 錄製頁對 Education Plus 學生帳戶可否錄影的兩句說法。

## v1.40.7（2026-11-16）

新增 `/knowledge/gemini-gems-to-skills`（Gemini 的 Gem 要改成技能了：學校帳號最快 2027 年 6 月，現在該做什麼）。起因：做選題時發現 Google 官方宣布逐步以「技能」取代 Gem，教育版最快 2027 年 6 月 1 日起無法再使用 Gem，若照搜尋建議寫「Gem 怎麼設定」會誤導讀者。文章整理官方時程、Gem 自動轉成草稿技能的方式、手動轉換步驟與管理員建議，並如實標示官方說法不一致處：個人帳戶頁（11/17 轉唯讀、12/17 消失）與管理員頁（11/09 更新，11/17 仍可使用、未提 12/17）對不上，無法確認個人帳戶實際日期。三處舊文加註：`google/ai-pro-campus` 的「五、Gem」一節後加提醒、`classroom-guide` 的 Gem 說明加一句與連結；`classroom-homepage`（只描述首頁畫面現況）與 `gemini-certification`（引述官方考試指南）不改。實際提到 Gem 功能的頁面只有 7 頁，先前估的 51 篇是關鍵字誤比對到 Gemini。

## v1.40.6（2026-11-16）

修正 v1.40.5 的標題小瑕疵：`chromebook`、`gemini`、`wordwall` 三篇標題裡原本多出一個「｜」副標（加上品牌後變兩個），改成逗號或把「2026」放前面，並讓「Wordwall 是什麼？」維持在標題開頭（搜尋比對最重要的位置）。

## v1.40.5（2026-11-16）

為提升點閱率，改 7 篇「排名在前 4、曝光不低、點閱率偏低」文章的 title 與 description（Steve 指示現在就改，不等 11/23 到 12/07 觀察期）：`chromebook-drawbacks`、`chromebook`、`gemini`、`thinglink`、`wordwall`、`edpuzzle`、`school-account-after-graduation`。作法是標題從單純「是什麼？怎麼用」改成帶具體資訊（數字、版本限制、結論、年份）。順手修 `chromebook` 的 `og:title` 與 `<title>` 不一致（原本一個寫 ASUS 機型比較、一個寫 Chromebook 是什麼）。改前基準（GSC 近 3 個月，2026-11-16）：chromebook 曝光 2,207、點閱率 0.6%、排名 4.8；chromebook 缺點 445、4.0%、排名 3.0；thinglink 884、3.8%、排名 3.1；wordwall是什麼 274、2.2%、排名 3.0；edpuzzle 1,446、0.3%、排名 3.9；學校帳號畢業後 265、2.6%、排名 4.3；gemini 教育版 701、6.8%、排名 4.2。

## v1.40.4（2026-11-16）

`/knowledge/google`（Google for Education 是什麼、版本差異）補上官方資料來源：Google for Education 版本比較頁與 Workspace 管理員說明頁，兩個網址皆回 200。兩頁列出的版本不完全相同（公開頁只列 Education Fundamentals 與 Education Plus，管理員說明頁 2026-11-12 更新的比較表仍有 Education Standard 欄），來源旁已註明「以 Google 當期公告為準」。本頁內文只寫基礎版 Fundamentals 與進階版 Plus 等付費方案，沒有寫 Standard，與兩頁都不衝突，內文不需修改。

## v1.40.3（2026-11-16）

31 篇 Google 產品教學文章補上「官方資料來源」（每篇 1 到 2 個 Google 官方說明頁連結，放在「重點先看」下方）：Gemini 基礎與管理 8 篇、Gemini Notebook 系列 10 篇、Classroom 與 Meet 7 篇、帳號管理與 Flow／Vids 6 篇。作法：4 個子代理分組查證，我用 curl 逐一驗證 44 個網址皆回 200，並對照文章論點。有官方來源的文章從 14 篇增為 45 篇（共 118 篇）。官方沒寫的說法如實標示：`gemini-notebook-faq` 的「掃描 PDF 讀不到」「十分鐘沒變化」註明為實務經驗。刻意沒掛的：`google`（兩個官方頁對版本數量互相矛盾，待決定）、他牌軟體文、鴻綸自有系統文、法規與採購文。`sitemap/add-official-sources.py` 改為可讀 `official-sources-1116.json` 逐篇指定來源。

## v1.40.2（2026-11-16）

全站頁尾與文章尾的行動呼籲（CTA）統一：原本「寄信詢問：某某服務」＋「來電」＋2 個「看…服務」的 2 到 4 顆按鈕（共 152 個區塊、151 頁）一律改成一顆「聯絡我們」，連結直達詢問表單 `/contact#contactForm`。85 頁的說明句「整理好直接寄給我們」改為「整理好後填寫詢問表單」。保留不動的：下載入口（「免費下載」「閱讀智慧校園導入說明」）、Edpuzzle 代理的授權方案入口等單顆產品按鈕。

## v1.40.1（2026-11-16）

教學資源 6 個分類收斂成 Google 四色，不再有近似色：Google 與 AI 導入與設備選型藍、Gemini 紅、Classroom 綠、數位學習軟體與資安法遵黃。「新手先看」第 5 張改用 Google 中性灰（原本的深藍與第 1 張的藍太接近）。`style.css` 升到 158。

## v1.40.0（2026-11-16）

全站章節標題色標記改成由 `assets/sectionbar.js` 統一處理（已掛到 305 個頁面）：內容頁每個大標題依出現順序輪流用 Google 藍、紅、黃、綠，靠左用左側色條、置中用下方色線；首頁、landing 與 noindex 的內部部署手冊不處理。取代原本依區塊順序的 CSS 規則（那套數不到沒有直接放在區塊下的標題，約 250 個標題漏掉）。「新手先看」5 張卡片改成顏色跟閱讀順序走、各一色。修正教學資源頁「Google」四色字被「篇數」小字樣式縮小的問題。`style.css` 升到 156。

## v1.39.40（2026-11-16）

全站內容頁的章節大標題加 Google 色標記：靠左的標題用左側色條、置中的標題用下方色線，依章節順序輪流用 Google 藍、紅、黃、綠（首頁除外）。教學資源分類色全部改用 Google 色系：Google 與 AI 導入藍、Gemini 紅、Classroom 綠、數位學習軟體黃、設備採購深藍、資安法遵深紅，深色模式用較亮同色。`/knowledge` 的「新手先看」5 張卡片依各篇分類上色，頁內章節標題也加色條。`style.css` 升到 152。

## v1.39.39（2026-11-16）

補上舊版型文章的標題層次：教學資源中每個章節各放在自己區塊裡的 17 篇（例如 Classroom 教學、Canva for Education 串 Classroom、資料盤點），其章節大標題 `h2.section-title` 也加上同樣的左側色條。用瀏覽器逐篇量過，118 篇教學與最新消息文章的內文大標題全部套用。`style.css` 版號升到 148。

## v1.39.38（2026-11-16）

教學資源分類改用 Google 品牌色：Google 與 AI 導入藍 `#4285F4`、Classroom 綠 `#34A853`、數位學習軟體黃 `#FBBC04`、資安法遵紅 `#EA4335`，另以 Google 產品常用的紫 `#A142F4`（Gemini）與青 `#24C1E0`（設備採購）補足 6 類。黃色在白底看不清楚，所以文字用深黃 `#B06000`、色塊與邊線用標準黃；深色模式改用較亮的同色系。

文章內文加上層次（`style.css` 升到 147）：大標題左邊加粗色條，依序輪流用 Google 藍、紅、黃、綠；段落行高與間距加大；清單放進淺底板；小標題加底線；「重點先看」加粗藍色邊並放大標題。清單內文改為靠左，避免兩端對齊把字距拉開。涵蓋 118 篇教學與最新消息文章，含標題直接放在版面容器裡的 17 篇舊版型；`gemini-4-argon-teachers` 沒有「重點先看」，另加 `kb-layers` 標記。

## v1.39.37（2026-11-16）

教學資源總覽頁補回完整條列、並用顏色分類：「全部文章」不再收合，改回依主題與小分組分段的完整條列（每篇附說明，103 篇一次看到），每段標題與左邊線用該主題的顏色。6 個主題各一色（Google 與 AI 導入藍、Gemini 紫、Classroom 綠、數位學習軟體琥珀、設備採購青、資安法遵紅），套用在分頁鈕圓點、主題卡片上緣、條列左邊線、跳轉列與搜尋結果；「最新上線」與搜尋結果每篇多一個分類標籤。深色模式改用較亮的同色系。`style.css` 版號升到 143，`knowledge-hub.js` 升到 v2（拿掉「全部展開」鈕）。

## v1.39.36（2026-11-16）

教學資源總覽頁（`/knowledge`）整頁重做，改善 103 篇文章的閱讀方式：最上面是搜尋框（即時搜尋標題與說明，也支援 `?q=關鍵字`），接著依序是「新手先看這 5 篇」、6 張主題卡片（各寫適合誰並列精選 3 篇）、「最新上線」，最後是依主題收合的全部文章清單（103 篇連結都仍在頁面裡）。分類頁改成「小分組」：Google 與 AI 導入 36 篇切成帳號與管理、AI Pro 方案、AI 教學與備課、行政與研習、認證 5 組，其他分類也各分 2 到 3 組，並有跳轉列。拿掉每篇文章前的圖示（41 篇是內嵌 SVG、其餘是圖檔，風格不一）。手機版分類頁的分頁鈕改成單行可滑動。資料來源改為 `sitemap/knowledge-data.json`，由 `sitemap/gen-knowledge-pages.py` 產生總覽與分類頁（取代 `gen-knowledge-topics.py`），`new-article.py` 改成登記到資料檔。新增 `assets/knowledge-hub.js`；`style.css` 版號升到 142，分頁列樣式從各頁內嵌改放全站 CSS。總覽頁 meta 描述的篇數從 91 校正為 103。

## v1.39.35（2026-11-16）

新增 7 篇 Google 教學文章，選題依據台灣 Google 搜尋建議，內容逐項對照 Google 官方說明頁（2026-11-16 核對），官方沒寫或前後不一致的地方文中標「無法確認」：Classroom 作業無法上傳或繳交（`classroom-submit-problems`）、Google 表單報名表設定（`google-forms-registration`）、Gemini 做簡報的兩種做法與中文限制（`gemini-make-slides`）、Gemini 認證報名到領證流程（`gemini-certification-process`）、Chromebook 缺點與選購前確認事項（`chromebook-drawbacks`）、Gemini 學生方案申請失敗處理（`gemini-student-offer-fix`）、Google Flow 無法登入或使用（`google-flow-cant-login`）。已登記教學資源索引、主題頁、sitemap、llms、搜尋索引與分享圖。新增 `sitemap/new-article.py`（依規格檔產生文章並登記，規格放 `sitemap/articles/`）。

## v1.39.34（2026-11-16）

Gemini 認證的說法改正：不是另開備考研習，而是「研習最後一堂課協助學員現場考取 Gemini 認證（教育家、教職員、大學生）」。更新 `/google`、`/about`、`/services`、`/services/google-workspace` 與結構化資料，取代 v1.39.33 的「備考研習」。

## v1.39.33（2026-11-16）

「Google 認證培訓」的說明補上 Google 官方 Gemini 認證（教育家、教職員、大學生，官方免費報名），寫成「Gemini 認證備考研習」：`/google` 方案介紹清單（文字連到 `/knowledge/gemini-certification`）與該頁結構化資料、`/about` 講師說明、`/services` 與 `/services/google-workspace` 的說明句。資料依 Google 官方 Gemini Certifications FAQ（2026-11-16 核對）。

## v1.39.32（2026-11-16）

解決方案卡片補上圖：`/google`（9 張）、`/services`（13 張）、`/enterprise`（7 張）的服務卡片，標籤下方各加一張白底單色等角線稿，共 19 張不重複的圖（同一個服務在不同頁面共用同一張）。風格沿用服務項目頁的分類線稿（深藍 #1E3A5F、白底、4:3），由 Gemini 帳號 A 生成並逐張看過，沒有浮水印。圖檔 `assets/images/card-<服務>.webp`（寬 500，共 244 KB）；樣式 `.card-thumb` 淺色用 multiply 融進卡片底色，深色反相轉淺藍；`style.css` 版號升到 139。`sitemap/add-card-thumbs.py` 負責轉檔與插入，`--check` 可檢查缺圖。免費工具與客戶案例那幾張 `<article>` 卡片不是解決方案，沒有配圖。

## v1.39.31（2026-11-16）

主選單與頁尾的「教育方案」「企業方案」改成「教育解決方案」「企業解決方案」（全站 299 頁，連到 `/services`、`/enterprise`）。`/services` 頁面標題與全站麵包屑改為「教育解決方案」；`/enterprise` 頁面標題與麵包屑改為「企業與公部門解決方案」。`<title>` 與 og 標題維持原樣，等 GSC 觀察期（11/23 到 12/07）後再改。

## v1.39.30（2026-11-16）

`/google/ai-pro-campus` 的「基礎版與進階版的差異」表格重做，逐項對照 Google 官方說明頁（繁中版與 Workspace 管理說明，後者 2026-11-10 更新）。更正：圖像生成（Nano Banana 2）基礎版 20 張／天、進階版 100 張／天（原寫 100／1,000）；Nano Banana Pro 再次生成 3／100 張（原寫 3／100，其餘欄位重列）；Omni 影片進階版 3 部／天（原寫 10 部，含官方查不到的 Flow 7 部，已拿掉）。新增：使用者年齡（進階版限 18 歲以上）、思考型模型每天 300 個提示詞、音樂生成額度。重點先看與 FAQ 結構化資料同步更新。

## v1.39.29（2026-11-16）

`/services` 頁面的顯示名稱「服務項目」全站改成「解決方案」：頁面標題 H1、麵包屑、結構化資料的麵包屑名稱、各服務子頁的「看所有解決方案」按鈕、首頁導覽頁、搜尋分類。網址 `/services` 不變。頁面的 `<title>`、og 標題維持原樣，等 11/23 到 12/07 的 GSC 觀察期結束再改。

## v1.39.28（2026-11-16）

首頁導覽輪播的「服務項目」卡片標題改成「解決方案」（`index.html`），其他頁面不動。

## v1.39.27（2026-11-13）

服務項目頁（`services.html`）四個分類標題上方各加一張白底單色等角線稿（`assets/images/cat-google|dev|hardware|enterprise.webp`），解決標籤卡拿掉圖示後畫面太單調的問題。做法對標 Linear、Notion：圖放在區塊層級當主視覺，不放進每張卡，線條只用站上深藍 `#1E3A5F`，風格四張一致。樣式 `.cat-fig` 淺色用 `mix-blend-mode: multiply` 讓白底融進背景，深色模式反相轉成淺藍線條。圖由 Gemini 帳號 A 生成，已逐張看過、沒有浮水印。`style.css` 版號升到 138。

## v1.39.26（2026-11-13）

新增三篇知識文章，內容都取自 Google 官方說明頁：親師座談用 Google 日曆預約時間表（`calendar-appointment-schedule`）、Classroom 家長電子郵件摘要（`classroom-guardian-summary`）、用 Google 協作平台做班級網站（`google-sites-class-website`）。官方沒寫的做法一律標明是我們的實務建議。登記：sitemap、教學專區索引、主題頁 `topic/web`（16 變 18）與 `topic/classroom`（10 變 11）、`llms.txt`、llms-full、搜尋索引、專屬 og 圖。搜尋索引與 llms-full 順便補上 v1.39.25 英文一堂一頁的網址（上一版提交時被我的暫存版蓋掉）。

## v1.39.25（2026-11-13）

英文自學課程改成「一堂一頁」，並擴充為 110 堂：每堂獨立網頁 `/tools/english-lesson-N`（入門 101 到 110、第 1 到 100 堂），各級頁 `/tools/english-0` 到 `/tools/english-5` 只放課程列表、完成標記與完成證明；新增第 0 級「字母發音入門」10 堂（字母、母音子音、教室用語、文具、拼名字）。每堂小測從 5 題增為 10 題（含 4 題聽力），加入星星（全對 3 顆）、20 個徽章、連續學習天數、各級完成證明（可列印），紀錄只存在使用者瀏覽器。`sitemap.xml` 加 111 個網址、`llms.txt` 與 `tools/games.html` 文字改為 110 堂 6 級。字型子集重建補新字，字型與 `style.css` 版號各升一號。單字與例句仍沒有英文老師審稿，頁面已寫明不保證多益分數。

## v1.39.24（2026-11-12）

新增「英文自學課程」：100 堂、每堂 10 分鐘，從字母和問候排到多益 800 左右，分 5 級。總覽頁 `/tools/english`，各級 `/tools/english-1` 到 `/tools/english-5`（每級 20 堂）。每堂 8 個單字、3 個例句（可按「聽」）、5 題小測（含 2 題聽力），完成後記錄進度，資料只存在使用者自己的瀏覽器，免註冊、不用 AI。入口放在學習專區（`/tools/games`）新增的「語文自學」分類，頁籤數量 12 改 13，ItemList 加第 13 項；`sitemap.xml` 加 6 個網址、`llms.txt` 加一條。字型子集重建（補英文頁用到的字），字型版號升到 v=93，`style.css` 升到 v=136。內容產生腳本在專案外的 `claude自主學習/2026-11-12_英文自學課程`，單字與例句沒有英文老師審稿，頁面已寫明不保證多益分數。

## v1.39.23（2026-11-12）

服務與工具卡片改成「分類標籤卡」：全站 52 張圖示卡拿掉圖示，整圈 1px 細邊框、12px 圓角，標題上方放小標籤（前面一顆站上主色的小圓點，例如「教育授權」「師資研習」「智慧教室」），標籤文字寫在卡片的 `data-tag` 屬性，不靠順序。起因是圖示連換三版都被認為不好看；經與 Gemini 帳號 A 討論 5 輪並實際渲染比對後，採用此版（對標 Google Cloud 解決方案頁）。照片卡、產品卡沒有 `data-tag`，樣式不變。深色模式沿用站上 `--accent`、`--line` 變數。`style.css` 版號升到 v=135，轉換腳本 `sitemap/tag-cards.py`，刪除不再使用的 `sitemap/build-card-icons.py` 與所有 `icon-d-*.svg`。

## v1.39.22（2026-11-12）

圖示型卡片改版：拿掉 152px 的灰底封面區，圖示縮成 60px 放在標題左上方（參考 Atlassian、Microsoft 教育、Google Cloud 解決方案頁的做法，大塊灰底配大圖示是最像模板的地方）；Gemini 星、Classroom、Gmail 這類官方圖示縮成 48px 並對齊。圖示換成 Phosphor Duotone（MIT 授權）雙色調，仍只用品牌藍，底座改淡藍漸層加細邊，檔名改為 `icon-d-*.svg`，產生腳本 `sitemap/build-card-icons.py` 同步改寫。照片卡、機器人卡不受影響。`tools/campus.html` 與 `tools/commercial.html` 剩下的 6 張舊剪貼畫圖示一併換成同一套線條圖示。`style.css` 版號升到 v=134。

## v1.39.21（2026-11-12）

卡片圖示撤回 v1.39.20 的 3D 圖，改成單一品牌藍（#1A73E8 圖形、#E8F0FE 圓角底）的 Material outlined 線條圖示，依品牌套件「只鎖一支主色、四色不當裝飾色」的規定；檔名改為 `icon-c-*.svg` 避開舊圖快取，轉換腳本 `sitemap/build-card-icons.py` 同步更新。3D 圖有背景殘影、與官方平面標誌風格不一，也偏 AI 生成感，不符公司形象。

## v1.39.20（2026-11-12）

卡片圖示改用 Gemini 生成的 3D 圖示（Google 品牌色、同一風格家族，共 27 張，webp 去背邊緣羽化），取代上一版的 Material 平面圖示；`tools/campus.html` 已改引用新圖，但該檔有另一視窗的未提交改動，未納入此版。

## v1.39.19（2026-11-11）

服務與工具卡片圖示全部換成統一的 Google Material 圖示（淡色圓角底、Google 四色），取代原本風格不一的剪貼畫；Gemini 星形、Classroom、Gmail 這些 Google 原廠圖示不動。轉換腳本 `sitemap/build-card-icons.py`。`tools/campus.html` 因另一視窗在改，圖示已換但未納入此版。

## v1.39.18（2026-11-11）

研習專區新增 2026/11/12 敏惠護理專科學校 AI 研習（`/go/1112`）：密碼與講義網址只在私有檔與 Pages 加密變數。版號略過另一視窗未提交的 `tools/campus.html`。

## v1.39.17（2026-11-11）

`/knowledge/ai-comparison` 全篇不再點名其他 AI 產品：標題改為「學校 AI 助手怎麼選？校園為什麼選 Google Gemini」（網址不變），比較段開頭、比較表欄名、常見問題改寫成「其他 AI 助手」；學習專區、Google 與 AI 主題頁、llms 的標題與描述同步，og 圖重產並升 `?v=7`。版號只寫入已追蹤的頁面（另一視窗的新檔 `tools/parent-message.html` 未動）。

## v1.39.16（2026-11-11）

依公司指示拿掉微軟 Intune 介紹（競爭品項），改寫成 CEU 載具管理的好處：
- 新文章 `/knowledge/ceu-mdm`〈學校 MDM 怎麼選？用 CEU 管理 Chromebook 的 8 個好處〉：依 Google〈ChromeOS Education Upgrade〉官方單頁說明與管理說明〈Order options for managing ChromeOS devices〉整理（永久授權、同網域可轉移、免接觸部署、自動重新註冊、遠端鎖定、登入套用規則、考試禁止外部網頁、免登入公用電腦、安全更新與報表、24 小時原廠支援），附採購前四件事與 5 題 FAQ。
- 下架 `/google/intune` 與 `/knowledge/intune-for-education`，原檔與 og 圖移到 `工作紀錄/下架文章/`；兩個舊網址與 `/knowledge/intune` 一律 301 到新文章。
- 改連新文章：Google 解決方案卡片、學習專區列表與 ItemList、設備選型主題頁、ChromeOS Flex 服務頁與微軟軟體頁的延伸連結；sitemap、llms、search-index、llms-full 同步。
- 共契微軟頁拿掉「Intune Suite 教育版」：項次重編，微軟 61 改 60 項、電腦軟體總數 739 改 738 項；它原是最低價品項，微軟頁價格範圍改為 978–3,476,266 元。
- 保留：用學校既有 Intune 派送 ChromeOS Flex 的工具頁（`/tools/flex-deploy*`）。

## v1.39.15（2026-11-11）

依公司指示調整提到其他家 AI 產品的內容：
- 下架 `/knowledge/ai-teacher-free-plans`（Claude、ChatGPT 老師免費方案）：原檔與 og 圖移到 `工作紀錄/下架文章/`，網址回 404；學習專區、Google 與 AI 主題頁、sitemap、llms、search-index、llms-full 一併拿掉。學習專區 91 篇、主題頁 36 篇。
- 改寫 `/knowledge/ai-comparison`（網址不變）：標題改為「學校 AI 助手怎麼選？Gemini 和 ChatGPT、Claude 比較，校園為什麼選 Google」；新增「一個學校帳號，生圖、做影片、寫程式都在裡面」一節（Nano Banana 生圖、Vids 生成式 AI 須年滿 18 歲、Gemini Canvas 寫程式、Deep Research 免費版每月 5 份，依 Google for Education 方案比較頁）；比較表改為「Gemini／AI Pro」對「其他 AI 助手」兩欄、從學校導入角度比；常見問題與列表描述同步。og 圖重產、`?v=6`。
- 微軟軟體共契頁拿掉 Microsoft 365 Copilot：項次重編，微軟 62 改 61 項，電腦軟體總數 740 改 739 項。

## v1.39.14（2026-11-11）

下架文章 `/knowledge/change-google-reseller`（學校換 Google 經銷商流程），依公司指示不對外公開。原檔移到 `工作紀錄/下架文章/`（不上線）；網址改回 404 讓搜尋引擎移除，不做轉址。同步拿掉：首頁「資訊組長」卡片（改連 `/knowledge/workspace-editions` 方案比較）、學習專區列表與 ItemList、Google 與 AI 主題頁、sitemap.xml、llms.txt；重產 search-index.json、llms-full.txt。學習專區篇數統一為 92 篇（原本 93／95 混用），主題頁 38 篇改 37 篇。

全站體檢順手修兩處：`/knowledge/classroom-guide` 第 8 題 FAQPage 結構化答案補上頁面有的「（依 Google 官方說明）」，與頁面逐字一致；`/tools/campus` 描述 54 字補到建議長度，用詞照頁面內文。

## v1.39.13（2026-11-11）

手機版內文改為靠左對齊：768px 以下取消左右對齊（`text-align: justify`），修正 iPhone 上中英混排段落字距被撐開（例如「買了授權，老師就看得到功能嗎」字字分開）。桌機（769px 以上）維持原樣。全站 191 頁在 390px 逐頁量測，已無左右對齊文字、無橫向溢出。`style.css` 升 v133。

## v1.39.12（2026-11-10）

首頁巡覽「常見問題」景換成新生成的現代電腦教室示意圖（官網專用 Chrome 設定檔 `hunglun-web` 生成，無人臉特寫、無文字，保留「此為示意圖」標示）。其餘景維持真實研習照片與店面實拍。`landing.css` 升 v45。

## v1.39.11（2026-11-10）

首頁巡覽前三景（關於我們、服務項目、成功案例）換成網站上 2026 年真實研習照片（高雄女中、聖功女中、樹人醫專），只做裁切與曝光色彩校正，不用 AI 重畫，並拿掉這三景的「示意圖」標示。常見問題維持示意圖、聯絡我們維持店面實拍。`landing.css` 升 v44。

## v1.39.10（2026-11-10）

還原首頁照片捲動巡覽（v1.38.15 換成目錄索引，Steve 要求恢復）：index.html 巡覽區與 `.tour-zoom*` 樣式取回，移除目錄索引樣式；照片之後另案換成更不像 AI 的圖。`landing.css` 升 v43。

## v1.39.9（2026-11-10）

首頁「教學軟硬體與設備採購」群組新增「ChromeOS 教育升級版（CEU）型錄」卡片（連到 `/services/ceu`，原本只有 `/services`、`/google`、Chromebook 與 Flex 兩頁有入口），3 項改 4 項。

## v1.39.8（2026-11-10）

手機版選單展開時高度超過螢幕（矮螢幕、橫放）會讓底下項目按不到也滑不到：選單加上最大高度，超出時自己可捲動。`style.css` 升 v132。

## v1.39.7（2026-11-10）

`/tools/campus` 拿掉「小綸即時測驗」「課堂遊戲工坊」兩張卡片（非完成品）：卡片、結構化資料（6 項改 4 項）、title、描述、頁首說明、`llms.txt` 同步。

## v1.39.6（2026-11-10）

學習專區卡片修正：

- 類別徽章（大學物理、課堂互動等）從截圖左上角移到內文區右上，不再壓住畫面
- 「臺灣美食探險家」資料不齊全，暫時下架：學習專區卡片、結構化資料、首頁學習專區圖示、`llms.txt` 同步拿掉；主題探險網站九個改八個，全部 13 改 12
- 刻度卡片截圖是 11/03 的舊畫面（圓環 logo），重拍為線上現況（直尺 logo）

## v1.39.5（2026-11-10）

`/tools/games`（學習專區）SEO 調整：GSC 近 3 個月「學習遊戲」「國小學習遊戲」「學習遊戲網站」「學習小遊戲」合計約 180 次曝光、排名 5 到 9，但頁面原本一次都沒寫「學習遊戲」。

- title 改為「學習專區｜免費學習遊戲、主題探險網站與課堂即時測驗｜鴻綸科技」（og、twitter 同步）
- description 開頭改為「免費學習遊戲與學習網站，國小到大學學生都能用：…」，其餘不動
- 頁面副標改為「給學生用的免費學習遊戲與學習網站：」；結構化資料 ItemList 名稱補「免費學習遊戲」
- H1 維持「學習專區」，與選單名稱一致

比對提醒：這頁標題 2026-11-10 起改變，11/23 到 12/07 的 GSC 導覽整理觀察期比對時，`/tools/games` 這頁要另外看，不要混進整體數字。

## v1.39.4（2026-11-10）

研習專區「歷次研習講義」新增一場：2026/11/10 敏惠護理專科學校 資安通識，短連結 `/go/1110`。場次標題進 `functions/go/_sessions.js`（公開）；口令與講義網址只存私有檔與 Pages 加密變數。

## v1.39.3（2026-11-10）

拿掉 v1.39.1 加的裝飾線條（Steve 覺得沒有比較好看）：

- 內頁標題區下方的橫線、內文每個 `h2` 上方的橫線拿掉，`h2` 間距與字重還原
- 「重點先看」、分享框、採購編號框還原為原本的灰底加左邊線
- 首頁主副標之間的短線、數字欄與職務分流上方的頂線拿掉（數字放大、左對齊、統一左緣保留）

保留：內頁標題區左對齊放大、規格表只留橫線、首頁主標放大。`style.css` 升 v131、`landing.css` 升 v42。

## v1.39.2（2026-11-10）

懸浮聯絡鈕還原為原本的圓角膠囊與圓形按鈕（v1.39.1 改成方形後 Steve 覺得原本比較好看）。`style.css` 升 v130。

## v1.39.1（2026-11-10）

視覺改版第二輪：v1.39.0 的改動太保守、內頁幾乎看不出差異，這版改在一眼看得出來的地方。文案與網址不動。

- 內頁標題區改左對齊、放大（主標約 2 到 3.1rem、字重 300），與內文欄同寬同左緣，底下一條細線；副標放大加行距
- 內文每個 `h2` 章節上方加細線，章節間距加大
- 規格表拿掉直線與灰底，只留橫線，表頭改小標籤式；懸浮聯絡鈕改方形無陰影
- 首頁首屏改左對齊，主標放大到最大 5rem；數字資訊與職務分流由灰框卡片改為頂線欄位（數字放大）
- 首頁各區塊統一左緣（最大寬 1080），目錄索引標題放大
- 修正：服務頁「重點先看」上方雙線

快取版號：`style.css` v129、`landing.css` v41。

## v1.39.0（2026-11-10）

視覺改版「安靜的出版社風」，加上首頁與聯絡頁內容調整。文案與網址除下列明列者外都不動。

視覺（共用樣式，全站生效）：

- 「重點先看」、分享框、採購編號框：拿掉灰底與粗左線，改上下各一條細線；項目符號由 `▸` 改為 8px 細橫線
- 深淺色切換鈕：emoji 改為單色線條圖示（`main.js` 不再塞 emoji，圖示由 CSS 畫），頁首的次數、搜尋、切換鈕改小圓角
- 主選單「解決方案」下拉箭頭改為 CSS 畫的 V 形並加大

視覺（首頁）：

- 首屏拿掉背景光暈與向下提示的彈跳，主副標之間加細線，留白加大（首屏高度 44vh 改 62vh）
- 卡片、按鈕、標籤由大圓角與膠囊改為小圓角細線，不再上浮與發光；進場動畫位移縮小
- 350vh 捲動劫持的照片巡覽改為細線目錄索引（5 項，文字與連結沿用原內容），移除 `.tour-zoom*` 樣式；`tour-ai-*.webp` 圖檔暫留，確認無他頁使用後再清

內容：

- 首頁副標縮為兩句：「Google 官方授權的教育合作夥伴」「十餘年 IT 經驗」
- 首頁新增「常見問題」5 題與 FAQPage 結構化資料（畫面與 JSON-LD 同一份資料產生）
- 聯絡我們補上第六格「線上詢問表單」（新圖示 `icon-contact-form.svg`），拿掉「立即來信洽詢」按鈕裡的 emoji
- 共同供應契約數位學習頁不再列 Google AI Pro for Education 與 Google Workspace for Education Plus（項數 42 改 40，電腦軟體總數 742 改 740）
- 移除「Google 官方文件載明台灣首家」與括號出處：該句為鴻綸自介，不是 Google 獨立聲明

快取版號：`style.css` v127、`landing.css` v38、`main.js` v35。

## v1.38.3（2026-11-09）

修正 v1.38.2 頁尾兩欄沒有在線上生效：`style.css?v=124` 在建置完成前被探測過一次，舊內容被 CDN 以 immutable 快取住，改升 `?v=125`。內容與 v1.38.2 相同。

## v1.38.2（2026-11-09）

頁尾「網站導覽」整理（網址、連結都不動）：

- 12 個連結由單欄長條改成兩欄各 6 項：左欄「關於我們、Google 解決方案、教育方案、企業方案、成功案例、數位學習軟體導入」，右欄「教學資源、AI 最新消息、學習專區、資源分享、常見問題、隱私權政策」，導覽高度由 480px 降為 240px（手機 264px）
- 右欄順序對齊主選單（教學資源、AI 最新消息、學習專區）
- 三欄寬度重新分配：Logo 欄縮窄、導覽欄放寬
- `style.css` 升 v124；`sitemap/restructure-footer.py` 補順序調整（冪等）

## v1.38.1（2026-11-09）

網站分類整理（網址、頁面內容都不動）：

- 頁尾「網站導覽」的「服務項目」改名「教育方案」，與主選單一致；補上原本頁尾缺少的「企業方案」入口（`/enterprise`），全站 181 頁
- `/software` 延伸閱讀補一條連到 `/services/procurement/software`（共同供應契約的電腦軟體採購），原本只有採購頁連過來、沒有連回去
- 轉換腳本 `sitemap/restructure-footer.py`（冪等）

## v1.38.0（2026-11-09）

主選單整理：「Google 解決方案」「教育方案」「企業方案」三項收進「解決方案」下拉群組，文字選單由 8 項降為 6 項。

- 三個連結仍寫在 HTML 裡（不靠 JavaScript 產生），網址、頁面、連結文字都不變，只多一層分組
- 桌機：滑鼠移上或鍵盤聚焦展開；觸控裝置點一下展開，點空白處或按 Esc 收起；手機選單直接攤平列出
- 目前所在頁的子項與「解決方案」標籤一起標示為作用中
- `style.css` 升 v123、`main.js` 升 v34；轉換腳本 `sitemap/restructure-nav.py`（冪等）
- 「學習專區」維持原名：頁面是給學生用的免費學習網站與遊戲，搜尋詞也以「學習遊戲」為主

## v1.37.1（2026-11-09）

`/services`（教育方案）移除「Google AI 企業級授權導入」卡片，企業內容改由頁面下方「企業與公部門數位方案」導向 `/enterprise`。

- 服務數量由「共 14 項」改為「共 13 項」；「四項方案的比較」改為「各項方案的比較」
- `/google` 的方案比較頁仍保留該項（該頁本來就在說明教育版與企業版的差別），`/services/enterprise-ai` 頁面與網址不變

## v1.37.0（2026-11-06）

新文章 `/insights/ai-app-one-sentence-ad`：「一句話做出你的 App」這句廣告詞，只說對了 30%。

- 觀點文章：一句話做出的第一版是真的變快，但資安、除錯、上架、維護都沒包含；「30%」明標為個人比喻，不是研究數字
- 事實查證（原始出處已核對）：Veracode 2025 GenAI Code Security Report 新聞稿、Stack Overflow 2025 Developer Survey、科技新報（Apple 審查指南 2.5.2、Replit）、Upsilon IT（廠商經驗，標明無統計）。沒找到單一廣告可引用，文末註明是對宣傳調性的概括
- 校園建議分三級：可以放手玩、要有人把關、不要只靠一句話
- 登記：insights.html（篇數 12→13、ItemList 重編）、sitemap、llms.txt、llms-full、搜尋索引、OG 圖
- 檢查：簡體、標點、三寬度斷行通過；來源連結文字避開字型子集缺字

## v1.36.2（2026-11-06）

依 GSC 查詢資料調整兩頁的標題與描述，提高搜尋結果點閱率。

- `knowledge/ai-copyright`：考題措辭對齊考卷原文「學生在使用 AI 時，下列何者行為沒有著作權」（原本站內寫「哪個」，搜尋用「何者」，該長查詢排名 3.6、908 曝光、點閱率 1.3%）；meta description 補上考題與答案
- `knowledge/gemini-certification`：標題加入英文原名 Gemini Certified Educator（「gemini certified educator」1,268 曝光、排名 6.9、點閱率 1.6%，原標題沒有這個詞）；og／twitter 標題同步
- 重建 search-index、llms-full

## v1.36.1（2026-11-06）

聯絡表單送出成功時，新增 GA4 轉換事件 `generate_lead`。

- 原本只追蹤到「點進表單頁」（`form_click`）與 LINE、電話、信箱等點擊，看不出多少人真的寫完送出
- 事件帶 `from_path`（訪客是從哪一頁點進表單；同網域記路徑，外站記網域，直接進來記 `(direct)`）與 `page_path`
- 只在 `hunglun.com` 正式網域送出（沿用 `main.js` 的判斷），本機與預覽網址不記
- 待辦：到 GA4 後台把 `generate_lead` 標成重要事件，報表才會算成轉換

## v1.36.0（2026-11-05）

新文章 `/knowledge/ai-teacher-free-plans`：Claude、ChatGPT 老師免費方案，台灣老師能用嗎？

- 選題依據（GSC 近 3 個月）：「Claude／ChatGPT／Gemini 比較」各種寫法合計約 1,200 曝光、排名 8～10、13 點擊；既有 `ai-comparison` 走全校採購角度，新文章改走「老師方案資格」，避免互搶
- 事實查證：Claude for Teachers 以 Anthropic 官方公告為準（美國 K-12 學校與學區、2027 年 6 月 30 日前申請可免費用一年、資料不用於訓練）；ChatGPT for Teachers 的 OpenAI 官方說明頁撰文時回傳 403，文中標示為媒體報導並註明請以官網為準，資料訓練欄位不下結論
- 內容：三方案資格對照表、台灣老師三條路、看到「老師免費」先問的 4 件事、FAQ 5 題、資料來源與查證區塊
- 登記：knowledge.html（清單、ItemList 放最前面並重編 position、篇數 93／95）、六個主題頁 tabs 計數與 google-ai 清單（37→38）、sitemap、llms.txt、llms-full、搜尋索引、OG 圖
- `ai-comparison` 補一句導流與延伸閱讀卡片、更新日期；其餘不動

## v1.35.5（2026-11-05）

全站斷行檢查（手機、平板、電腦）找到的剩餘孤字（最後一行只剩 2 個字），沿用既有 `.nowrap` 類別修掉，沒動 CSS。

- 表格欄位：`/knowledge/gemini`（2 格）、`/knowledge/chromebook`、`/knowledge/ai-teaching`、`/knowledge/school-account-after-graduation`、`/knowledge/gemini-4-argon-teachers`、`/insights/classroom-context-aware-access`、`/insights/gemini-4-argon`、`/insights/gemini-notebook-study-tools-update`、`/services/ceu`
- 段落：`/knowledge/google-certification` 結尾「往 Trainer 走。」
- 沒動：`/knowledge`、`/contact`、`/knowledge/google-storage` 各一處「行沒填滿」，那是行尾留白不是孤字，硬改會牽動整段排版

## v1.35.4（2026-11-05）

兩篇 Flow 文章的標題開頭都是「Google Flow 是什麼？」，會互搶排名（依 GSC 近 3 個月：`gemini-flow-howto` 曝光 28,573、排名 5.9）。把曝光較少的一篇改成主打「點數與台灣」，「是什麼」留給 `gemini-flow-howto`。

- `/knowledge/google-flow-credits-taiwan` 標題改為「Google Flow 點數怎麼算？免費額度、台灣能不能用」（title、og、h1、分享文案、教學資源清單、主題頁、Gemini 系列頁、llms.txt、llms-full、搜尋索引同步），OG 圖重產並升 `?v=6`
- 網址不變；內文與結構化資料沒動

## v1.35.3（2026-11-05）

修表格欄位文字在手機上最後一行只剩 2 個字的孤字（沿用既有 `.nowrap` 類別，沒動 CSS）。

- 採購清單 22 頁的「決標單價」欄標題、`/knowledge/procurement` 的「開機與登入」、`/knowledge/school-ai-procurement` 的三個採購方式、`/knowledge/intune-for-education` 的「兩邊的關係」
- 複查：三種寬度無斷行問題、無橫向溢出

## v1.35.2（2026-11-05）

AIO（AI 總覽優化）盤點後補唯一有價值的缺口：全站 182 頁中，robots 對 AI 爬蟲全開、126 頁有重點先看、156 頁有 FAQPage、文章 110 頁都有 Article 與外部來源，只有 40 個長頁沒重點先看，其中多為採購清單與導覽頁，加了反而灌水，只補校園方案頁。

- `/google/ai-pro-campus` 補「重點先看」4 條（資料會不會訓練模型、基礎版與進階版差異、授權計價、Gemini Notebook 更名），內容都取自頁面既有事實

## v1.35.1（2026-11-05）

補 v1.35.0 體檢留下的兩個小缺口，內容只取自頁面既有事實。

- `/services/procurement` 補常見問題 4 題（台銀標、站上可查資訊、保固、軟體教育版或商用版），結構化資料加 FAQPage
- `/google/intune` 補「重點先看」3 條，更新日期改 2026-11-05

## v1.35.0（2026-11-05）

依「AI 搜尋體檢」的結果補內容缺口：用 12 個學校會問 AI 的問題實測，AI 提到鴻綸的有 7 題；沒被提到而且有行動空間的兩題（找研習廠商、AI 批改作業工具）各補一處。

- 新增文章 `/knowledge/ai-grading-tools`：AI 批改作業工具怎麼選，6 個檢查點加一張試用檢查表；如實寫明 classAI 目前內測中、需要密碼、尚未公開，沒有站上未公開的準確度或資料說法，不點名同業
- `/services/campus-training` 補「挑到校研習的廠商，可以問這 6 件事」對照表、重點先看一條、常見問題一題（結構化資料同步）
- 教學資源清單、主題頁、sitemap、llms.txt、搜尋索引、llms-full 同步加入新文章；教學資源篇數 91→92（結構化資料 93→94）

## v1.34.6（2026-11-03）

學習專區 13 個遊戲／學習網站的 SEO／AEO／GEO 補齊，全部網址送進索引。

- 13 個子網域（game、zoo、plant、frog、ocean、insects、museum、heritage、landslide、food、physics、zoodefense、luno）各補：robots.txt（含 Sitemap 與主要 AI 爬蟲允許）、sitemap.xml、llms.txt、首頁 JSON-LD（WebApplication＋BreadcrumbList）、各頁 canonical、IndexNow 金鑰檔；plant／frog／heritage 原本沒有 sitemap，game／luno 的 robots／sitemap 原本被 HTML 墊檔蓋掉
- 新增 `sitemap/seo-games.py`（一次補齊、可重跑）與 `sitemap/indexnow-games.py`（依子網域送 IndexNow）
- llms-full.txt 的學習專區頁補上 13 個網站的名稱、網址與說明（連結網址原本在抽文字時被剝掉）
- 已送 IndexNow（Bing／ChatGPT 搜尋）；Google 端待 GSC 登入後提交各站 sitemap

## v1.34.5（2026-11-03）

學習專區新增「動物園守護戰」（zoodefense.hunglun.com）。

- 新增卡片（闖關遊戲區第二張）：國小自然課塔防遊戲，動物當砲塔、答「這是什麼動物？」升級，10 關，低年級有注音與朗讀；新增卡片圖 `game-zoodefense.webp`（線上遊戲畫面）與圖示 `icon-proj-zoodefense.webp`（遊戲裡大象塔的徽章）
- ItemList 補第 13 筆，numberOfItems 改 13；分頁數字「全部 13」「闖關遊戲 2」；首頁學習專區 tile、tools.html 總覽描述、llms.txt 同步
- 搜尋索引與 llms-full 已重產

## v1.34.4（2026-11-03）

Flex 部署工具包加入「依學校產生 Intune 安裝包」小程式，簡易說明頁步驟 2 同步改寫。

- `Flex部署工具包.zip` 重新打包（8.8MB）：新增 `產生學校安裝包.bat`（用內建執行檔，同事電腦不用裝 Python），學校清單與權杖只存在使用者自己電腦，zip 內不含任何權杖
- `/tools/flex-deploy-intune` 步驟 2 改成用新的 bat：新增學校、選編號、產出模擬版與正式版

## v1.34.3（2026-11-03）

Intune 簡易說明頁取代舊的「Intune 大量部署手冊」，網址改用原本的 `/tools/flex-deploy-intune`。

- `/tools/flex-deploy-intune` 內容換成一頁六步的簡易說明（原長手冊下架，歷史紀錄仍在 git）
- 舊的 `/tools/flex-enroll/intune-quick` 301 轉到 `/tools/flex-deploy-intune`
- 商用工具頁 Flex 卡片：標題與主按鈕改指向簡易說明，說明文字同步；原「看手冊・下載工具」按鈕拿掉
- `/tools/flex-deploy`（Windows 版長手冊）暫時保留，教學頁與下載頁仍連到它

## v1.34.2（2026-11-03）

商用工具頁的 ChromeOS Flex 卡片新增「Intune 派送說明」按鈕，連到簡易使用說明頁。

## v1.34.1（2026-11-03）

內部工具區新增「Intune 派送 Flex 簡易使用說明」，給第一次用 Intune 的人。

- 新頁 `/tools/flex-enroll/intune-quick`（工具密碼保護）：一頁六步，含 Intune 建 App 的欄位表、可一鍵複製的安裝命令、傳回代碼表
- 新增下載 `Intune派送Flex-新手使用說明.docx`（4 頁，無圖）；Intune 篇完整手冊頂部加連結到簡易頁

## v1.34.0（2026-11-03）

學習專區新增「普通物理」（physics.hunglun.com），也是第一個大學程度的網站。

- 新增卡片與新分類「大學自學」：免費大學普通物理自學網站，41 章涵蓋力學、振動與波、熱學、電磁學、光學與近代物理，19 個互動模擬、205 題附解答的練習題，內容為鴻綸原創，答案經程式驗算
- ItemList 補第 12 筆，numberOfItems 改 12；分頁數字「全部 12」「大學自學 1」；三處描述、總覽頁、首頁學習專區 tile 與說明、llms.txt 同步
- 新圖示 `icon-proj-physics.webp`、卡片截圖 `game-physics.webp`（取自該站首頁）

## v1.33.7（2026-11-03）

綸諾改名為「刻度」（老闆嫌綸諾不好聽，網址 luno.hunglun.com 不變），官網卡片同步改名。

- 學習專區卡片、校園工具卡片、結構化資料、首頁 tile、教師區用語、llms.txt 全部由「Luno 綸諾」改成「刻度」；連結不變
- 卡片圖重拍（刻度歡迎頁），換新檔名 `game-kedu.webp`，舊的 `game-luno.webp` 刪除

## v1.33.6（2026-11-02）

學習專區「課堂即時測驗」那張卡由小綸即時測驗改成 Luno 綸諾・互動式評量（luno.hunglun.com）。

- 卡片、連結、結構化資料、頁面描述、教師區用語、首頁學習專區 tile、tools.html 說明、llms.txt 同步改成綸諾；新增圖示 `icon-proj-luno.webp`（綸諾徽章）、卡片圖 `game-luno.webp`（綸諾使用說明書歡迎頁截圖）
- 校園工具頁（tools/campus）原本的「小綸出題小幫手」卡（連到已搬家的 lunquiz.pages.dev）一併改成 Luno 綸諾，所以綸諾在「校園工具」與「學習專區」兩邊都有；llms.txt 同樣修正
- 小綸即時測驗仍保留在校園工具頁與 llms.txt 校園工具清單

## v1.33.5（2026-11-02）

更正 Kahoot! EDU Standard 人數：100 位改 800 位。

- 核對：Kahoot 官方 EDU School & District 方案比較表（kahoot.com/schools/edu-school-and-district）寫 Standard 即時 800、指派作業 800；Pro 即時 2,000、指派作業 10,000。教育部選購名單頁未載明人數，站內原本的 100 位找不到依據
- 改動：`kahoot` 頁（描述、結構化資料、內文、常見問題，加官方出處連結）、`edtech-software`、`software`、`software/cards`、教學專區索引、主題頁、`llms.txt`、llms-full
- 圖卡 `cards/kahoot*` 重產（「800 人上線」，避免折行孤字），引用處 `?v=3` 升 `?v=4`；產生器 `gen-product-cards.py` 同步

## v1.33.4（2026-11-02）

自動完成缺口收尾：三個題目站內其實已有頁，只補用戶用詞，不新增重複頁。

- `admin-automation`：標題與描述加「公文注意事項」（10 件事裡沒有代寫公文，只寫公文要人工核對，標題不暗示 AI 能代寫）
- `gemini-free-for-teachers-students`：新增「Gemini 對老師有優惠嗎？」問答（HTML 與 FAQ 結構化資料）
- `gemini-vids-howto`：問題改「Google Vids 費用多少？要另外付費嗎？」，補「各教育版都能開啟、個人帳號可免費試用」
- 未改 Kahoot 人數（站內 100 人，搜尋摘要 800 人，未能驗證）

## v1.33.3（2026-11-02）

Classroom 主頁補「電腦、手機與學生怎麼登入」（自動完成缺口：「classroom 手機登入」「學生帳號」）。

- `classroom`：新增登入一節（電腦、Android、iPhone、Chromebook 步驟，課程代碼 6 到 8 碼規則，加入一次全裝置可見）與 3 則常見問題（手機登入、加入課程、家長能否登入），HTML 與 FAQ 結構化資料都加
- 更正：Google 官方列出個人 Google 帳號也能進 Classroom（只是沒有學生／老師身分選項），原文「不是個人 Gmail」改為「學校的課程不能用個人 Gmail 進」
- 資料來自 Google Classroom 說明中心三篇（登入、App、加入課程）

## v1.33.2（2026-11-02）

依自動完成缺口，在現有頁補兩段（內容取自官方說明）。

- `gemini-notebook-howto`：新增「把來源變成簡報：Slide Deck」一節與常見問題（可下載 PDF 或 PPTX、逐頁修改、僅限 18 歲以上、共同創作限 Ultra、AI 簡報要自己核對）
- `padlet`：新增「Padlet Arcade：用 AI 做課堂小遊戲」一節（免費、建立需登入、玩不用帳號）
- 未改 `kahoot`：站內寫 EDU Standard 100 位學生，搜尋摘要寫 800，官方頁抓取被拒，待向 Kahoot 確認後再改

## v1.33.1（2026-11-02）

新增文章「Canva 教育版怎麼申請？老師資格、驗證步驟與失敗處理」。

- 依據：Google 搜尋框自動完成出現「canva 教育版 申請」「申請失敗」，站內只在一頁提到，GSC 查不到對應頁
- 內容取自 Canva 官方說明（資格、兩種驗證方式、48 小時審核）；台灣實務與被拒原因沒有官方佐證的，文中明確標示為經驗或整理
- 登記：sitemap、教學專區索引（`knowledge.html`）、主題頁 `topic/web`（數位學習軟體 15 變 16）、`llms.txt`、llms-full、搜尋索引、專屬 og 圖；舊頁 `canva-classroom` 加連結過來
- 避開「托育」（檢查器誤判簡體），改寫成「日間照顧機構」，不需重建字型

## v1.33.0（2026-11-02）

學習專區新增「臺灣美食探險家」（food.hunglun.com）。

- 新增卡片：國小臺灣美食教學網站，用交通部觀光署餐飲開放資料的 4,562 間店，含依縣市與類型找美食、美食地圖、分類小達人、猜縣市美食、美食護照，老師專區有班級連結與 QR 碼；新增圖示 `icon-proj-food.webp`（取自該站 logo）、卡片截圖 `assets/games/game-food.webp`（取自該站 /home，16:10）
- ItemList 補第 11 筆，numberOfItems 改 11；分頁數字「全部 11」「主題探險網站 9」；三處描述、教師區、首頁學習專區 tile 與說明、tools.html 總覽、llms.txt 同步改成九個主題探險網站
- 教師區原本寫「七個主題探險網站」是舊字，一併改成九個
- 字型子集檢查通過，不用重建；搜尋索引與 llms-full 已重產

## v1.32.7（2026-11-02）

依 Google 搜尋框自動完成（「ai 教案」「ai 教案 生成」）改教案頁標題。

- `gemini-teaching-prompts`：標題改「AI 教案怎麼生成？老師用 Gemini 備課的提示詞與實測」，描述開頭加「AI 教案怎麼生成？」，h1 不動
- 不新增文章：站內已有教案（本頁、`gemini-lesson-planning`）與出題（`ai-quiz-generator-for-teachers`）專頁，新頁會互搶排名
- 站內 Gemini Notebook（原 NotebookLM）改名已一致，不需再改

## v1.32.6（2026-11-02）

依 GSC「能引進流量的關鍵字」分析，改 4 頁標題與描述（h1 不動）。

- `workspace-editions`：標題與描述加「教育部選購名單序號」（「教育部google workspace」排名 2.0、147 曝光、0 點擊）
- `gemini-free-for-teachers-students`：標題改「Gemini 免費嗎？老師可以免費用嗎？」（「gemini 免費」排名 2.7 到 2.9、0 點擊）
- `gemini`：標題與描述加「怎麼申請」「教育帳號」（「gemini 教育版」「教育版申請」「教育帳號」買家型詞）
- `gemini-flow-howto`：標題加「是什麼」「登入」「免費點數」（「google flow」13,320 曝光、點閱率偏低）

## v1.32.5（2026-11-02）

課堂花絮的高雄女中卡片補上另外兩張現場照。

- 卡片文字下方加兩張小圖（`gallery-2026-11-kaohsiung-girls-b／c`，480／768 兩種寬度），用內嵌樣式，不動 `style.css`
- 其中一張右下角學員螢幕的畫面已模糊處理
- 手機 390、桌機 1440 都實際看過，沒有橫向溢出

## v1.32.4（2026-11-02）

Classroom 兩頁依 GSC 分析微調（導航型查詢不追，只補資訊型缺口並分工）。

- `classroom-guide`：新增「怎麼刪除 Classroom 課程？」常見問題（HTML＋FAQ 結構化資料，依官方說明：先封存才能刪、只有主要老師能刪、無法復原）；步驟 8 加「刪除」一項；「課程代碼」補「邀請碼」說法
- `classroom-guide`、`classroom-basics`：開頭加連結指向主頁 `/knowledge/classroom`，讓登入網址類查詢由主頁負責
- 兩頁更新日期與 sitemap lastmod

## v1.32.3（2026-11-02）

依 GSC 近 3 個月 1000 組查詢（67.8 萬曝光），改 4 頁標題與描述，補上用戶實際搜尋的用詞。

- Padlet：標題與開頭加「教育版（校園版）」（「padlet教育版」852 曝光、排名 6.4）
- Wordwall：標題與開頭加「教育版」（「wordwall 教育版」142 曝光）
- 老師可以免費用 Gemini 嗎：標題與開頭加「教育帳號」（「gemini 教育帳號／帳戶」合計約 900 曝光、排名 3 到 4）
- Google Vids：標題改「是什麼？怎麼用、額度與教育版能不能用」（「vids」2305 曝光、排名 8.4）
- 查證後不新增文章：著作權題目 `ai-copyright` 已有完整答案且排名 1.6，Vids 額度 `gemini-vids-howto` 已有專節，新頁只會互搶排名
- h1 不動，避免列表標題折行

## v1.32.2（2026-11-02）

「活動剪影」全站改名「課堂花絮」。

- 頁面標題、麵包屑、關於我們、服務頁內文連結、llms.txt、llms-full、搜尋索引一併改；網址維持 `/events`，舊連結與搜尋收錄不受影響
- 產生器 `gen-cases.py`、`gen-search-index.py` 同步，避免重產時改回舊名
- 字型子集檢查通過；本檔以前的紀錄保留當時的舊名

## v1.32.1（2026-11-02）

活動剪影新增高雄女中 2026/11/02 教師研習（真實現場照）。

- `events.html` 2026 區最上方新增活動卡與 Event 結構化資料（共 24 場）；`about.html` 活動剪影改為最新三場
- 新增 `event-2026-11-kaohsiung-girls` 三種寬度 webp（480／768／1024）
- 照片挑講師與大螢幕最清楚、畫面無私人內容的一張；其餘兩張未上架
- sitemap 的 about、events 更新日期；llms-full、搜尋索引重產；字型子集檢查通過

## v1.32.0（2026-11-01）

答案引擎（Perplexity、ChatGPT 搜尋、Gemini）與詢問入口加強。

- **「重點先看」摘要**：98 篇文章原本沒有，補上 3 到 4 條問答放在正文最前面，內容只取自各頁已寫的事實；現在 121 頁都有（`gemini-4-argon-teachers` 本來就有 30 秒重點）
- **官方資料來源**：16 頁在摘要後加一行連到 Google 官方說明（Classroom 說明中心、Workspace 版本總覽、Chrome 自動更新政策、教師認證制度），網址逐一確認可開且標題相符
- **浮動聯絡鈕加「填寫詢問表單」**：177 頁，放在地圖與 Gmail 之間，連到 `/contact?topic=…#contactForm`，依頁面預選主題（研習、AI Pro、Workspace）；Gmail 鈕保留；點擊追蹤新增 `form_click`；`main.js` v33
- **修 Safari 手機橫向溢出**：教育部序號列（`.moe-code`）在 WebKit 會撐到 644px（Chromium 正常），`.moe-code strong` 加 `min-width:0` 與 `overflow-wrap:anywhere`；style.css v118
- 新增 `sitemap/apply-fab.py`、`sitemap/add-official-sources.py`（可重複執行）
- 全站檢查：結構、簡體字、標點、FAQ 結構化資料、SEO 體檢、字型子集皆通過；llms-full 重產

## v1.31.7（2026-10-30）

學校換 Google 經銷商文章附上操作簡報連結。

- Workspace 轉移、Google AI Pro for Education 授權各附一份 Google 簡報（含操作影片），可轉給學校管理員

## v1.31.6（2026-10-30）

學校換 Google 經銷商文章加上操作畫面。

- 取自實際操作錄影的 10 張畫面（Workspace 轉移 5 張、Google AI Pro for Education 授權 5 張），紅框標出要按的位置，放在對應的步驟裡
- 公開 ID 欄位只用還沒輸入的畫面，圖裡沒有任何學校資料；圖為 webp，各附 480 寬版本，單張 7 到 21 KB
- 字型子集重建（補「抵」「獲」「夫」），字型 v86、style.css v117；wordwrap.js 的漢字範圍改用跳脫寫法（行為不變，避免字型檢查把範圍頭尾誤判成缺字），v2

## v1.31.5（2026-10-30）

學校換 Google 經銷商文章，依操作錄影重寫並更正 v1.31.4。

- v1.31.4 誤把「轉移授權」寫成「轉移權杖」，且說產品不能逐項選，與管理控制台實際畫面不符，已改回
- 學校端 6 步改依錄影畫面：經銷商管理 > 轉移 > 輸入公開 ID > 每個產品群組都要選（Workspace 轉移至經銷商，Google Play 與 Chrome 瀏覽器管理只能保留在 Google）> 產生授權轉移程序
- 新增 Google AI Pro for Education 授權步驟（購買同意聲明，不是轉移）
- 次數更正為每年最多 5 次，補上轉移授權有效 30 天、預付優惠不退

## v1.31.4（2026-10-30）

學校換 Google 經銷商流程更正。

- 原本寫成「經銷商管理 > 轉移 > 公開識別碼 > 選產品群組」，與實務不符。改為先到 `admin.google.com/TransferToken` 產生轉移權杖，整個網域先轉給新經銷商，網域底下的產品（Google Workspace、Google AI Pro for Education）一次全部轉移，不能逐項挑選
- 同步更新 knowledge.html、主題頁摘要、llms.txt、llms-full.txt、search-index.json

## v1.31.3（2026-10-30）

全站用詞與斷行修正。

- 「維運」是大陸用語，全站改「維護」（首頁標題改為「從授權、研習到後續維護一家接手」）；產品名「思科資安整合維運系統」是官方品名，保留
- 另改：賦能類用語（痛點、落地率、調性、語意、對齊、視覺化）換成台灣慣用說法
- 新增 `assets/wordwrap.js`：用 Intl.Segmenter 斷詞，在詞與詞之間插 `<wbr>`，內容區改 `word-break: keep-all`，不再把「夥伴」「驗收」「網域」拆成兩行；不改文字，複製與爬蟲讀到的內容不變。內文 `text-wrap` 改 wrap，避免 pretty 為了短尾行把整個詞推下去留大空白
- 新增 `sitemap/check-wordsplit.py`：量全站「詞被拆兩行」的位置（修前 4347 處，修後只剩工具頁窄表格 25 處）
- wordwrap.js v1

## v1.31.2（2026-10-29）

首頁學習專區展示區排版修正。

- 加了兩棲探險家後變 10 個圖示，桌機一排放不下，排成 9＋1（小綸即時測驗落單）；桌機改限寬排成 5＋5，601～640px 圖示寬 100px 一樣是 5＋5，手機維持 3 個一排
- landing.css v34

## v1.31.1（2026-10-29）

全站健檢後的修正。

- 新增隱私權政策頁 `/privacy`（只寫實際有做的事：聯絡表單只寄給承辦同事不存資料庫、瀏覽人次只暫存雜湊 IP 5 小時、GA4 統計與 cookie、密碼頁 cookie 期限、怎麼拒絕 cookie）；全站頁尾加連結、sitemap、llms.txt
- 壞連結：會員集點系統 `antia-members.pages.dev` 網域已不存在，企業方案頁拿掉「前往體驗」與 JSON-LD url，會員文章延伸閱讀改連 /enterprise
- 數字：學習專區動物探險家卡片 271 → 270（動物站 API 實際 270），並改「動物園」少兩字，修掉手機與平板的孤字
- 無障礙：學習專區分類小標籤底色調深（color-mix 80%，白字對比最低 4.97）；首頁信任區文字裡的連結加底線（landing.css v33）；Flex 工具四頁可捲動表格、終端機、程式碼、示意圖加 tabindex、空表頭補隱藏文字、註冊工具頁補 role=main；表格欄位加 aria-label（table.js，已隨 v1.31.0 提交）；`intune-flex-deploy/build_site_page.py` 同步加 a11y()
- 速度：學習專區第一排三張截圖改為立即載入，第一張 fetchpriority=high（手機最大內容原本 3.0 秒）

## v1.31.0（2026-10-29）

學習專區新增兩棲探險家（frog.hunglun.com）。

- 學習專區：主題探險網站第 8 張卡片（放在植物探險家後面，分類「生物與自然」、程度國小），新圖示 `icon-proj-frog.webp`（同站 favicon）、截圖 `game-frog.webp`（首頁標題區 16:10）；分類分頁改「全部 10／主題探險網站 8」；說明文字改八個主題；ItemList 第 10 筆；分享圖重產 v7
- 首頁學習專區展示區加兩棲探險家圖示，說明改「8 個主題探險網站」
- llms.txt 加兩棲探險家（llms-full、搜尋索引在 v1.31.1 一起重產）
- 字型補「棲蛙」：字型 v82、style.css v115、fonts.css v42

## v1.30.1（2026-10-29）

安全修正：研習短連結（/go/<代碼>）的密碼不再寫在公開 repo。

- 原本講師總密碼、各場口令與講義網址寫在 `functions/go/_sessions.js`，公開 repo 任何人都讀得到；改存 Cloudflare Pages 加密變數 `GO_SESSIONS_JSON`、`GO_MASTER_PASSWORD`，`_sessions.js` 只留代碼與標題
- 舊密碼已在 git 歷史公開，總密碼與 6 場口令全部換新
- 變數讀不到或格式錯誤時回 503，不放行
- 研習專區講義頁（/tools/training/<slug>）的各篇密碼同樣移到加密變數 `GO_TOPIC_PASSWORDS_JSON` 並換新；內部工具中介程式改讀 `env.GO_MASTER_PASSWORD`（第一次推送漏改這裡，Pages 建置失敗，線上維持舊版，未影響使用）

## v1.30.0（2026-10-29）

學習專區與教學專區的分類都移到頁面上方。

- 學習專區：頁首下方加分類分頁「全部 9／主題探險網站 7／闖關遊戲 1／課堂即時測驗 1」，樣式同教學專區；點了只顯示該類，網址帶 #explore、#game、#quiz 可直接開某一類；沒有 JS 時是頁內連結
- 教學專區：主題分頁列從說明文字下方移到頁首正下方（跟各主題頁一致）
- 教學專區與 6 個主題頁的分頁列：桌機改成換行置中全部顯示（原本一排超出要橫向捲，加了教育科技觀察後 1440 寬會切掉兩顆），手機維持左右滑；產生器 gen-knowledge-topics.py 同步

## v1.29.1（2026-10-29）

- 學習專區頁副標在桌機寬度會把「即時」拆成兩行；改成三個不可拆開的片段，只在詞組之間斷行（1920 到 360 寬都量過）

## v1.29.0（2026-10-29）

主選單新增「學習專區」，給學生用的網站與遊戲從資源分享第三層升到第一層。

- 主選單「科技觀察」換成「學習專區」（連 /tools/games，網址不變）；科技觀察的 12 頁改亮「教學專區」；全站頁尾加「學習專區」連結，「教育科技觀察」連結保留
- 學習專區頁（原互動學習遊戲）改名並分三區：主題探險網站 7 個（動物、植物、海洋、昆蟲、故宮、古蹟、土石流）、闖關遊戲（邊玩邊變強）、課堂即時測驗（小綸即時測驗，新卡片與截圖 `games/game-livequiz.webp`）；拿掉篩選按鈕；標題、描述、麵包屑、ItemList（9 筆）、分享縮圖（`og/tools-games.png?v=6`）同步更新
- 教學專區：主題分頁列加「教育科技觀察」（由 gen-knowledge-topics.py 產生，篇數依 insights.html 自動數），文章清單上方加教育科技觀察區塊（最新 3 篇＋看全部）
- 首頁「客製化工具」後加學習專區展示區（9 個網站圖示＋看學習專區），`landing.css` v32
- 資源分享各頁分頁列與總覽卡片「互動學習遊戲」改名「學習專區」；新增短網址 `/learn`（301 到 /tools/games）
- llms.txt 補學習專區說明；llms-full、搜尋索引重產

## v1.28.1（2026-10-29）

修正學習遊戲頁頁首的浮動圖示。

- v1.28.0 加了第 7 個圖示（植物）卻沒給位置，它掉到正中間蓋住麵包屑；改成植物、土石流各放左右一個，維持左右各 4 個對稱
- 原本 1040～1230 寬度時第 2、5 個圖示就會壓到副標與分頁連結；逐寬度量過後，1240 以下不顯示浮動圖示

## v1.28.0（2026-10-29）

學習遊戲分類新增「植物探險家」（plant.hunglun.com），並重拍土石流小偵探的卡片截圖。

- 新增卡片：國小植物教學網站，用臺北市立動物園植物資料與台北植物園花曆觀察紀錄做，含植物小百科（100 種）、這個月開什麼花、植物分類、逛園區看植物、探險護照與老師專區；新增卡片圖示 `icon-proj-plant.webp` 與卡片截圖 `games/game-plant.webp`
- 土石流小偵探的卡片截圖重拍：舊圖畫面被放大、左右被切，上緣截到頁首分隔線、下緣切在半句話，放進卡片後分類標籤蓋住標題；改成內容完整入框、上下用頁面底色補成 16:10（`game-landslide.webp?v=2`）
- 學習遊戲頁描述（含 og、twitter）、ItemList（第 8 筆，numberOfItems 8）、教師與家長區塊、資源分享總覽、llms.txt 同步更新
- 字型補「植、蕨、裸」，字型 v80、CSS v114
- 搜尋索引與 llms-full 已重產

## v1.27.0（2026-10-27）

- 修正：首頁信任區拿掉「教育部國中小行動教育推動計畫指定廠商」，該頭銜沒有文件佐證，待公司提出指定函再決定要不要放回（about 頁原有自述未動）

依「碩陽搶生意」的策略討論（geminiA 十輪），先做最直接的兩項。

- 首頁在標題區與巡覽動畫之間加「信任區與職務分流」：只放已證實資歷（2017 年起官方授權教育夥伴、5 位認證講師與 2 位網域管理員、200+ 客戶、台銀共契與教育部行動教育計畫指定廠商），並依校長主任、資訊組長、採購總務主計、老師四種讀者分流到對應頁面，加「先試算授權套數」「直接來信洽詢」兩顆按鈕；樣式寫在 `landing.css`（v30）
- 新增文章 `/knowledge/change-google-reseller`（學校想換 Google 經銷商怎麼換）：依 Google 官方說明整理學校端 6 步、經銷商端 3 步、轉移前 6 項確認、帳單與資料影響、5 題 FAQ；內容不點名任何同業
- 知識庫、sitemap、llms.txt、主題頁、搜尋索引、llms-full、og 圖同步更新

## v1.26.0（2026-10-27）

學習遊戲分類新增「土石流小偵探」（landslide.hunglun.com）。

- 新增卡片：國小土石流防災教學網站，用農業部水保署的開放資料做，含看溪觀察站（64 支溪邊鏡頭的即時畫面）、臺灣地圖、認識溪流與前兆、我的鄉鎮（全臺 17 縣市的潛勢溪流）、防災闖關，老師專區有可列印學習單、全螢幕上課模式、搶答計分板與班級連結；新增卡片圖示 `icon-proj-landslide.webp` 與卡片截圖 `games/game-landslide.webp`
- ItemList 補第 7 筆，numberOfItems 改 7；學習遊戲頁描述（含 og、twitter）補上土石流；「給教師與家長的功能」補上土石流小偵探
- 資源分享總覽的學習遊戲說明、llms.txt 同步更新
- 搜尋索引與 llms-full 已重產

## v1.25.0（2026-10-27）

學習遊戲分類新增「古蹟探險家」（heritage.hunglun.com）。

- 新增卡片：幼兒園到高中的臺灣古蹟教學網站，收錄 1,065 處古蹟，含古蹟圖鑑、地圖找家附近的古蹟、看建築認類型、時代排排看、猜猜我是誰、翻牌配對、探險護照與老師專區；新增卡片圖示 `icon-proj-heritage.webp`
- 學習遊戲頁描述（含 og、twitter）補上古蹟；資源分享總覽的學習遊戲說明、llms.txt 同步更新
- 修 ItemList：昆蟲探險家原本誤放在 BreadcrumbList（position 5），ItemList 實際只有 4 筆；現在移回 ItemList 並補第 6 個，numberOfItems 改 6
- 字型補「塔、宅、寺」，字型 v75、CSS 版號同步升
- 搜尋索引與 llms-full 已重產

## v1.24.0（2026-10-26）

補完 Gemini 建議裡上一版沒做到的部分（一般企業分流、工具獨立頁、Lead Magnet、試算器）。

- 新增 `/enterprise`（企業與公部門數位方案）並在全站導覽列加「企業方案」，教育與企業分流：Google 雲端與 Gemini 企業導入、客製系統與自動化整合、品牌官網與搜尋曝光、客戶案例、網站互動效果範例整區搬到這裡；頁面用 Service＋OfferCatalog 結構化資料；服務項目頁拿掉「網站效果」分頁與一般企業案例，只留一張入口卡；舊網址 `/services#effects` 會轉到新頁。既有 `/services/*` 單頁網址不動（保護已收錄連結），以企業專頁彙整與結構化資料區分
- 新增兩個工具獨立介紹頁：`/tools/consent-slip-ai`（學生回條 AI 辨識系統）、`/tools/photo-word`（校園照片 Word 填入工具），各含重點摘要、FAQ、SoftwareApplication 結構化資料與「複製推薦信給資訊組長」
- 新增 `/knowledge/gemini-prompt-kit`：Gemini 備課與校務提示詞 30 組（Word＋PDF），填學校、姓名、信箱後才顯示下載連結，資料走 `/api/contact`；產生器 `sitemap/gen-prompt-kit.py`；8 篇決策型文章文末加下載入口
- 報價頁試算器：補「複製試算結果」與經費來源說明（不編價格）
- sitemap、llms.txt、og 圖同步

## v1.23.0（2026-10-26）

依 Gemini 對官網的 SEO／AEO／GEO 建議，查證後只做站上真正缺的四項，另把一般商業業務降級。

- Organization（首頁、關於）：補 `taxID` 與 Google 官方亞太服務文件的 `sameAs`；關於頁公司沿革補登記資料
- 商業業務降級（不移除、不搬頁，避免斷掉 `/services#cases` 等已收錄連結）：首頁巡覽拿掉「網站效果」面板（圓點與高度同步）、服務分類「官網與數位行銷」排最後；服務頁同樣排最後，成功案例拆成教育工具與「客戶委託案例（一般企業）」兩段
- 9 篇決策型文章補「重點先看」摘要框（`kb-quick`）：google-ai-pro-vs-workspace、education-apply、gemini-notebook-plans、gemini-faq-limits、chromebook、school-ai-procurement、workspace-editions、procurement、gemini-admin-setup
- 兩份採購規格書範本（Word＋PDF）：`assets/docs/spec-google-ai-pro.*`、`spec-chromebook-ceu.*`，下載區放在 school-ai-procurement 與 procurement 兩篇；產生器 `sitemap/gen-spec-templates.py`（沿用 gen-ai-policy-template.py）
- `gen-ai-policy-template.py` 的 `build_pdf` 修正：等 Chrome 寫完 PDF 才清暫存資料夾（原本偶爾產不出 PDF）
- 報價頁新增授權套數試算器（只算數量、不含價格），可一鍵帶入下方表單的人數與備註
- 查證結論：FAQPage（150 頁）、SoftwareApplication（24 個）、靜態 HTML、無測試機網域，Gemini 說缺的都已經有

## v1.22.2（2026-10-25）

拿掉「CEU 綁定與解除系統」自動綁定程式（商用工具）。

- `tools/commercial`：刪卡片，三處描述改掉 CEU 字樣；`tools`、`llms.txt` 的商用工具說明同步
- 刪除自動綁定程式本身：`tools/ceu.html` 與後端代理 `functions/tools/ceu/api/`；`services/ceu` 服務頁、各文章提及 CEU 的地方、`_middleware.js` 不動
- 搜尋索引與 llms-full 已重產

## v1.22.1（2026-10-25）

拿掉全站對政府資料來源的標註（機關名稱與入口）。

- `knowledge/opendata`：刪「開放資料要去哪裡查詢或下載？」問答（頁面與 FAQPage 結構化資料各一則），並拿掉點名的資料種類
- 官網各頁、資料查詢網站、學習遊戲、llms.txt：拿掉衛福部、食藥署、農業部、教育部統計處、動物園、故宮、海生館、林業試驗所、iNaturalist 等「資料來自誰」的說法，「政府開放資料」統一改「公開資料」；產品名稱不動
- FAQ「藥品資料來自哪裡」改問「會自動更新嗎」
- 搜尋索引與 llms-full 已重產

## v1.22.0（2026-10-22）

學習遊戲分類新增「昆蟲探險家」（insects.hunglun.com）。

- 新增卡片：用林業試驗所昆蟲標本館開放資料、臺灣物種名錄與 iNaturalist 觀察照片做的國小到高中台灣昆蟲教學網站；新增卡片圖示 `icon-proj-insect.webp`
- 學習遊戲頁描述（含 og、twitter）補上昆蟲探險家；ItemList 補第 5 個；資源分享總覽的學習遊戲說明同步更新；llms.txt 補上昆蟲探險家
- 搜尋索引與 llms-full 已重產

## v1.21.1（2026-10-22）

- 海洋探險家正式網址改成 ocean.hunglun.com（舊網址 sea.hunglun.com 已整站 301 轉址）：學習遊戲頁卡片、ItemList、llms.txt 連結同步更新；搜尋索引與 llms-full 重產

## v1.21.0（2026-10-22）

學習遊戲分類新增「海洋探險家」（sea.hunglun.com）。

- 新增卡片：以國立海洋生物博物館展館與特展為主題、用政府開放資料做的幼兒園到高中海洋生物教學網站；新增卡片圖示 `icon-proj-sea.webp`
- 學習遊戲頁描述（含 og、twitter）與頁首說明改成「幼兒園到高中」並補上海洋探險家；ItemList 補第 4 個；資源分享總覽的學習遊戲說明同步更新；llms.txt 補上海洋探險家
- 搜尋索引與 llms-full 已重產

## v1.20.0（2026-10-22）

依 GSC 近三個月資料改善搜尋結果的點擊率：
- 21 頁標題縮短到 Google 搜尋結果放得下的長度（原本超過約 30 字被截成「…」），查詢字放前面，例如「Gemini 4 Argon 可以用了嗎」「Gemini Notebook 用法教學」。h1 與標題相同的頁一起改，列表、結構化資料、交叉連結同步；流量最大的 gemini、google-ai-pro-for-education、gemini-free-for-teachers-students 不動。
- 分享預覽圖產生器改成只在標點、空白、左括號前斷行，標點不放行首，不再把詞從中間切開；全站 172 張重產，OG_VER 5。
- 教學專區與觀察列表標題（`.kn-t`）改成第一行排滿、只在空白與標點斷行（style.css v104、v105）。
- sync-dates 修正 134 處 dateModified 與 sitemap lastmod 不一致。

## v1.19.4（2026-10-22）

補產生資源分享最後三個分類頁的分享預覽圖：`assets/og/tools-admin.png`、`tools-campus.png`、`tools-local-food.png`（10-19 拆頁後一直 404）。全站掃過 og:image 與 twitter:image，已沒有指到不存在檔案的頁面。

## v1.19.3（2026-10-22）

內頁標題區拿掉毛玻璃泡泡，恢復原本的米白底置中標題（泡泡不符合專業形象）；style.css v103。

## v1.19.2（2026-10-22）

內頁標題泡泡改版：四色光暈移到泡泡邊緣後方、顏色加深並慢慢漂移（減少動態時不播），泡泡更透明並加亮邊與內側高光；短標題區改完整水滴形；style.css v102。

## v1.19.1（2026-10-22）

內頁標題區改成毛玻璃泡泡：後面加 Google 四色柔光，標題、麵包屑與說明放在不規則圓角的霧面框裡，深色模式另配暗色版；style.css v101。

## v1.19.0（2026-10-22）

學習遊戲分類新增「故宮探險家」（museum.hunglun.com）。

- 新增卡片：用國立故宮博物院開放資料做的國小到高中文物教學網站，含猜朝代、朝代排排站、史料探究與老師專區；新增卡片圖示 `icon-proj-museum.webp`
- 學習遊戲頁描述（含 og、twitter）與頁首說明改成「國小到高中」並補上故宮探險家；資源分享總覽的學習遊戲說明同步更新
- 順手修 ItemList：原本只列邊玩邊變強、numberOfItems 寫 7，現在列出三個遊戲、改為 3；llms.txt 補上動物探險家與故宮探險家
- 補產生學習遊戲頁的分享預覽圖 `assets/og/tools-games.png`（10-19 拆頁後一直 404）
- 搜尋索引與 llms-full 已重產；sitemap 的 /tools、/tools/games lastmod 更新

## v1.18.1（2026-10-22）

「全國學校人數查詢」（school.hunglun.com）從資料查詢網站移到商用工具。這個站有密碼閘門，是內部推廣 Google AI Pro for Education 用的。

- 商用工具頁新增卡片，頁面描述（含 og、twitter）補上學校人數查詢；資料查詢頁拿掉卡片與 ItemList 那一筆，標題與描述只剩藥品許可證、動物用藥
- 資源分享總覽兩個分類的說明、llms.txt 同步更新；搜尋索引與 llms-full 已重產；sitemap 的 /tools、/tools/commercial、/tools/data-search lastmod 更新
- 順手修掉商用工具、資料查詢兩頁 og:title、twitter:title 多出來的引號，資料查詢 ItemList 的 numberOfItems（寫 7、實際 3，現為 2）；補產生這兩頁的 og 圖（原本 404）
- 學校人數查詢站頁首頁尾的「更多資料查詢」改成「更多商用工具」，連到 /tools/commercial

## v1.18.0（2026-10-21）

校園小工具新增「小綸即時測驗」（quiz.hunglun.com）與「課堂遊戲工坊」（classgames.hunglun.com）。

- 新增兩張卡片與 ItemList 結構化資料；新增卡片圖示 `icon-proj-livequiz.webp`、`icon-proj-classgames.webp`
- 校園小工具頁標題、描述（含 og、twitter）、頁首說明補上即時測驗與課堂遊戲；資源分享總覽同步更新
- 順手修掉校園小工具頁 og:title、twitter:title 多出來的一個引號，以及 ItemList 的 numberOfItems（寫 7、實際 4，現為 6）
- llms.txt 補兩個工具；搜尋索引與 llms-full 已重產；sitemap 的 /tools、/tools/campus lastmod 更新

## v1.17.0（2026-10-21）

學習遊戲分類新增「動物探險家」（zoo.hunglun.com）。

- 新增卡片：用臺北市立動物園開放資料做的國小動物教學網站，含分類闖關、猜謎、保育小教室與老師專區（可列印學習單、搶答計分板）；新增卡片圖示 `icon-proj-zoo.webp`
- 學習遊戲頁改成標準雙欄卡片版型，頁面描述（含 og、twitter）補上動物探險家
- 順手修掉學習遊戲頁 og:title、twitter:title 多出來的一個引號
- 資源分享總覽的學習遊戲說明同步更新；搜尋索引與 llms-full 已重產

## v1.16.1（2026-10-21）

「數位札記」改名「教學專區」。「札記」帶文學語氣，老師與資訊組不會這樣搜（GSC 近三個月查詢沒有人搜過）；站上實際查詢以「教學」「怎麼用」「是什麼」類為主，所以用「教學專區」。

- 畫面文字全站改：導覽、麵包屑、BreadcrumbList、頁尾、搜尋框提示、主題頁標題（例：Google Classroom 教學專區）；網址 `/knowledge` 不動、各篇網址與 lastmod 不動
- 分享預覽圖 172 張重產，`OG_VER` 升到 4
- 本機產生器（gen-knowledge-topics／hub／search-index、add-topic-breadcrumb）同步改名；主題頁、站內搜尋、llms-full 已重產

## v1.16.0（2026-10-21）

用 Search Console 近三個月查詢（1,000 組）檢查後，只補「站內完全沒有對應頁」的題目，不為湊篇數新增會互搶排名的頁面。

- 新增 `knowledge/intune-for-education`：Intune 是什麼、Intune for Education 差在哪、能管哪些裝置、授權與導入前要確認的事，以及和 Google 管理主控台怎麼分工；依 Microsoft Learn 官方文件整理（查詢「intune」「intune是什麼」合計約 650 曝光，原本站內無專頁）
- 新增 `knowledge/school-account-after-graduation`：學校 Google 帳號畢業後還能用嗎、停用與刪除差別、用 takeout.google.com/transfer 轉出資料、哪些轉不走、帳號被刪怎麼辦；轉移範圍依 Google 管理員說明（2026-10-13 更新）；與管理員視角的 `account-lifecycle` 互相導流（相關查詢合計約 350 曝光）
- 評估後不新增：Chromebook 缺點、AI 素養著作權考題、Gemini 看不到，站內已有對應段落（`chromebook`、`ai-copyright`、`gemini-faq-limits`），新增只會互搶排名
- 評估後不改寫：Padlet／Wordwall／Kahoot／Chromebook／Flow 標題與描述已含查詢詞，低點擊來自排名與查詢本身，不盲改
- 數位札記 89 篇改 91 篇；主題頁、sitemap、llms.txt、llms-full、站內搜尋、分享預覽圖都已更新
- 修正 `insights/gemini-4-argon`：FAQPage 結構化資料第 2 答漏了頁面結尾「完整整理見 Gemini 4 Argon 老師能用嗎」，與頁面文字補成一致
- `sitemap/ld.py`：實測區塊（`faq-item is-demo`）不算 FAQ，與 `seo-audit.py` 的約定一致，不再誤報 `gemini-4-argon-teachers` 題數不符
- 字型子集重建：補進 23 個新字（來自 Argon 實測文與 tools 頁，不補會退回系統字型），字型版號 ?v=67、style.css ?v=99
- `assets/main.js`：兩個判斷中文字的範圍正規式改寫成 Unicode 跳脫碼，功能不變，只讓字型檢查不再把範圍端點當成要顯示的字

## v1.15.0（2026-10-16）

依「增加曝光」討論（與 Gemini 帳號 A 共 15 輪）做的站內調整，加一篇 Gemini 4 Argon 新文章。

- 新增 `knowledge/gemini-4-argon-teachers`：Gemini 4 Argon 老師能用嗎？依 Gemini 官方更新日誌（10/13）、API 文件與 9/30 公告，整理 4 種帳號的可用性；官方沒寫的一律標「官方未說明」，建議標明是站方看法；附 5 個老師 15 分鐘實測題，其中成績分析與應用題附驗算過的標準答案
- 修正舊文 `insights/gemini-4-argon`：原寫「只開給網路防禦者」已過時，改為 9/30 與 10/13 兩段，並加更新方框連到新文；卡片、llms.txt、站內搜尋同步
- `knowledge/gemini-flow-howto`：標題改「6 步驟」，補上步驟清單、Flow 與 Vids 比較表、兩題 FAQ（內容只用頁面原有已查證事實）
- `knowledge/classroom`：標題加「首頁」「登不進去怎麼辦」、meta 重寫、第一屏加常見卡關捷徑與常見拼法一句話；不合併頁面、不轉址
- `knowledge/student-ai-policy`：新增填空範本下載（Word 可編輯＋PDF，含家長知悉回條），產生腳本在 `sitemap/gen-ai-policy-template.py`
- 數位札記 88 篇改 89 篇；主題頁、sitemap、llms.txt、llms-full、站內搜尋、分享預覽圖都已更新

## v1.14.1（2026-10-16）

排版健康檢查：修掉全站斷行與段落間距問題，並把偵測方法加進檢查腳本，以後同類問題會自動抓到。

- 斷行：清單、卡片內文原本套 `text-wrap: balance`，多行時整段被擠成窄條、詞從中間切開（例：「授／權」「計／畫」）。balance 改為只用在標題、按鈕、表格；清單與卡片內文回到一般折行，最後一行只剩兩個字的地方（約 18 處）用 `.nowrap` 把結尾綁住
- 首頁頂端小標在手機會切成「GOOGLE FOR／EDUCATION」，改成手機刻意分兩行；麵包屑的每一層不再從中間斷開；聯絡頁副標依詞組換行
- 段落間距：8 篇沒包 `.prose` 的文章（OCR、資料盤點、學生 AI 規範等），標題、段落、清單之間原本完全沒有間距，補上
- 無障礙：系列導覽、清單、卡片內文的連結加底線（原本只靠顏色區分）；文末系列導覽改名「（文末）」，和文章開頭那個區分
- 文字：8 篇文章的「的10 件事」這類單邊空格統一成「的 10 件事」
- `sitemap/check-linebreak.py` 新增「行沒填滿」：中間某行還空很多字就換行、而下一行開頭是中文時回報（標題、表格、麵包屑、刻意綁住的片語不算），並排除收合中的常見問題答案

## v1.14.0（2026-10-14）

依熱門搜尋新增三篇數位札記（GSC 近三個月查詢加 Google 自動完成，找「大家實際打的問法」但站內沒有專頁的題目）。

- 新增 `knowledge/google-flow-credits-taiwan`：Flow 免費額度（未訂閱每天 50 點）、各方案每月點數、台灣開放與 18 歲限制（來源：Google Flow 說明中心）。學校教育版帳號能否使用，官方沒寫，文中明講無法確認
- 新增 `knowledge/google-vids-education-limits`：官方表格逐項列出 Fundamentals／Standard／Plus／Teaching and Learning／AI Pro for Education 在 Vids 的 Gemini 功能與每月額度（來源：Google Docs 編輯器說明，英文版與繁中版對照）
- 新增 `knowledge/ai-quiz-generator-for-teachers`：學校 Google 帳號出題的四種做法比較（內容整理自站內已查證文章，不評民間工具）
- 修正舊文：`gemini-flow-howto`、`gemini-vids-howto`、`gemini-faq-limits` 的 Flow 額度與 Vids 方案說法已過時（Flow 改為每天 50 點加各方案每月點數，Vids 的 AI 功能依教育版本而異），並互相加上連結
- 數位札記 85 篇改 88 篇；主題頁、sitemap、llms.txt、llms-full、站內搜尋、分享預覽圖都已更新

## v1.13.2（2026-10-10）

草稿，待 Steve 審閱。新增科技觀察 /insights/gemini-student-hub：Gemini 學生專區（10 月 1 日）開放給所有年齡的教育版使用者。

- 重點：受 Gemini 應用程式的生成式 AI 設定控制、沒有獨立開關；免費一年方案是給大專學生個人，台灣資格無法確認
- 出處：Workspace Updates（2026-10-01）、Google 官方部落格（2026-08-19）
- insights.html、sitemap、llms.txt、llms-full、search-index、OG 圖同步更新
- 字型子集補「歐」字（font ?v=63、css ?v=80）

## v1.13.1（2026-10-09）

CEU 型錄加浮水印，避免內容被整份拿去用。

- /services/ceu 兩張表上疊一層斜排半透明「鴻綸科技 www.hunglun.com」（CSS，點不到、不影響選字與搜尋引擎）
- PDF 型錄每頁加浮水印（`sitemap/watermark-pdf.py` 從未加印的原始檔產出），下載連結升 `?v=2`

## v1.13.0（2026-10-08）

新增服務頁 /services/ceu「ChromeOS 教育升級版（CEU）型錄」（只放教育版）。

- 內容照型錄 PDF：品項規格、CEU 管理功能兩張表與附註，可下載 PDF（/assets/docs/ceu-catalog.pdf）
- 入口：/services 與 /google 加卡片；chromebook、chromeos-flex 兩頁內文連結與上一頁／下一頁接到 CEU 頁
- sitemap、llms.txt、llms-full、search-index、OG 圖同步更新
- 字型子集補「潛」字（font ?v=61、css ?v=79、fonts.css ?v=34）

## v1.12.1（2026-10-08）

草稿，待 Steve 審閱。更新科技觀察 /insights/gemini-image-watermark：SynthID Detector（synthid.com）10 月 7 日開放所有人使用。

- 新增「後續：10 月 8 日更新」小節：可查來源（Google、OpenAI、NVIDIA、Kakao，Apple 即將加入）、跟 Gemini 內查驗的差別、「查不到不等於真的」、學校建議四點
- FAQ「怎麼查一張圖是不是 Gemini 生成的？」補上 SynthID Detector（可見問答與 JSON-LD 同步）；資料來源補 DeepMind 部落格與說明中心
- 字型子集補「臉」字（font ?v=59、css ?v=78）

## v1.12.0（2026-10-06）

全站斷行、標點、留白在手機／平板／電腦三種寬度徹底檢查，並全站移除 Google Workspace for Education Standard 品項。

- 斷行：內文避免最後一行只剩一兩個字，標題、表格、清單、麵包屑、按鈕各行長度平均；清單拿掉 `word-break: keep-all`（標點會被擠到行首）；表格每格至少 5 字寬，電腦版第一欄不再強制不換行（長句會把其他欄擠成一字一行，/knowledge/ai-copyright 原本就壞）；程式碼字型的中文改接 Noto Sans TC
- 標點：圖說與說明補句號、清單句尾統一、半形括號改全形、原始碼中文換行造成的多餘空格移除
- 留白：文章結尾按鈕框與詢問框之間、區塊開頭標題的上邊距、清單項目間距收斂；首頁直向螢幕（手機、平板）首屏與照片上方留白縮小
- 修正 /knowledge/gemini-notebook-updates 頁首兩個 meta 標籤壞掉、畫面露出「P26 最新異動…">」（9/14 起）
- 移除 Education Standard：版本比較表、教育部選購名單序號 1152-0281、Google 產品圖卡、30 頁文章與 llms.txt 內的提及
- 新檢查工具：`sitemap/check-linebreak.py`（三寬度斷行）、`sitemap/check-punct.py`（標點）；`check-whitespace.py` 先載入延遲載入圖片再量、可指定寬度

## v1.11.2（2026-10-06）

`/tools` 更正收費說明：研習專區是付費研習的學員專用，其他工具全部免費。

- 頁首說明原本寫「全部免費開放使用」，改成「研習專區為付費研習的學員專用，其他工具全部免費開放使用」
- 網頁標題、搜尋描述、分享描述、結構化資料、llms.txt 同步改正，不再寫「免費研習講義」
- `/tools` 系列 3 張分享預覽圖重產

## v1.11.1（2026-10-06）

Flex 部署工具：新增 Word 版使用說明書。

- `/tools/downloads/ChromeOS-Flex-兩條路線操作說明.docx`：路線 A（Intune＋Surface Go）與路線 B（一般 Windows）完整操作說明，34 頁
- `/tools/flex-deploy`、`/tools/flex-deploy-intune`：頁首加「Word 使用說明書」下載按鈕
- 工具包 zip 內附 `使用說明書` 資料夾

## v1.10.3（2026-10-06）

Flex 部署工具更新（工具包與 Intune 手冊）。

- 工具包：Intune 安裝包檔名自動標明模式（`flex-DRYRUN-…`／`flex-REAL-wipes-windows-…`），模擬版與正式版不再互相覆蓋
- 工具包：區網直接部署改跑與 Intune 相同的安裝腳本，等結果並回報每台的結束代碼
- 工具包：模擬沒產生記錄時不放行（新代碼 23），沒有記錄器的安裝包不給打包
- `/tools/flex-deploy-intune`：打包步驟改成自動命名、代碼表補 23
- `/tools/flex-deploy-intune`：修正打包步驟一個亂碼字元、應用程式欄位表的檔名；`/tools/flex-deploy`：區網部署的記錄範例改成新格式

## v1.11.0（2026-10-06）

依熱門搜尋新增三篇數位札記，Gemini Notebook 入口頁標題補上舊名 NotebookLM。

- 新增 `knowledge/ai-literacy-certification`：AI 素養級認證（AIATCL）2.0 版考試範圍、及格標準、報名費與場次，並比較 Google 認證教育家（來源：台灣人工智慧學校 aiatc.tw）
- 新增 `knowledge/gemini-free-for-teachers-students`：老師用學校帳號免費用 Gemini、學校帳號額度、大學生免費 AI Plus 一年、對話記錄保留規則（來源：Gemini 說明中心、Google 官方部落格 2026-08-19）
- 新增 `knowledge/student-tablet-program-2026`：生生用平板方案結束後的 115 年數位學習實施計畫、載具每年汰換 25%、Googlebook 對 Chromebook 採購的影響（來源：行政院、教育部、國教署、Google 說明中心）
- 數位札記 82 篇改 85 篇；主題頁、sitemap、llms.txt、llms-full、站內搜尋、分享預覽圖都已更新
- `gemini-notebook-intro`、`-howto`、`-series` 網頁標題加「（原 NotebookLM）」
- 字型補 10 字，字型 v57、CSS v76

## v1.10.2（2026-10-06）

手機版選單置中、全站空白過多修正。

- 手機版（1280px 以下）展開選單改成置中排列
- 新增 `sitemap/check-whitespace.py`：以手機寬度量每頁內容之間的空白，抓到 85 處超過 120px
- 文章結尾詢問框是區塊第一個元素時，不再疊加 48px 上邊距（85 處降到 5 處，剩下的是正常區塊分隔與標誌框）
- `/software`：Kahoot 標誌原本誤放在 Wordwall 說明圖前面，移回 Kahoot 標題上方；手機版標誌上邊距 52px 改 36px
- `knowledge/gemini`：「練習下指令用個人帳號沒問題」補上 10 月 9 日起個人免費帳號只剩 Flash-Lite，連到新文章
- CSS v75

## v1.10.1（2026-10-06）

科技觀察新增一篇（草稿，待 Steve 審閱）：Gemini 免費個人帳號 10 月 9 日起只剩 Flash-Lite。

- 新文章 `insights/gemini-personal-account-model-changes`：個人帳號各方案模型對照、學校帳號額度（10 月 6 日查詢）、給學校的三項建議，出處為 Gemini 說明中心兩份官方說明頁
- `insights.html` 列表與 ItemList、`sitemap.xml`、`llms.txt` 加入新文章；重產分享預覽圖、`llms-full.txt`、`search-index.json`

## v1.10.0（2026-10-06）

「知識庫」改名為「數位札記」，網址 `/knowledge` 不變；robots.txt 補上新的 AI 爬蟲。

- 全站導覽列、頁尾、麵包屑（含 BreadcrumbList 結構化資料）、索引頁標題與描述、站內搜尋分類、llms.txt／llms-full.txt 一起改名
- 六個主題頁標題改成「Google Classroom 教學札記」這種寫法
- 文章裡指 AI 知識庫功能的句子（例如課綱知識庫、持續累積的知識庫）照原文保留
- 數位札記 90 張分享預覽圖重產，引用改 `?v=3`
- 字型子集補「札」，字型 v55、CSS v74
- robots.txt 補 Claude-SearchBot、Claude-User、Applebot、Applebot-Extended、Meta-ExternalAgent、DuckAssistBot、Amazonbot、MistralAI-User、Google-CloudVertexBot

## v1.9.2（2026-10-05）

教育部產品序號改連到教育部選購名單網站的該產品頁，並移除未販售的品項。

- `/software` 對照表移除「Google 英語練習學習包 1152-0288」
- 13 個品項的產品名稱（對照表）與編號（全站各處標籤、圖卡頁）都改連到 `sdc.org.tw/115-118/product/…`，新分頁開啟；每個連結都逐一抓進去核對過該頁顯示的「產品序號」相符才採用
- 樣式修正：`.moe-code` 內只有連回對照表的連結靠右，編號連結不受影響；CSS v73

## v1.9.1（2026-10-05）

分享預覽圖（LINE、Facebook 轉傳連結時顯示的縮圖）由深藍底改成淺色版。

- 全站 154 張 `assets/og/*.png` 重產：白底、上緣 Google 四色條、官方 lockup 標章，標題深色字；舊深色版可用 `gen-og-images.py --dark` 重產
- 各頁 `og:image`、`twitter:image` 網址加 `?v=2`，讓社群平台抓新圖（換圖時 `OG_VER` 加一）

## v1.9.0（2026-10-05）

搜尋與 AI 搜尋（Google、Perplexity、ChatGPT 搜尋等）排名與被引用的基礎工作。

- **結構化資料全部對齊**（`ld.py` 由 29 項紅字到全部一致）：22 頁（採購類 20 頁、`google/intune`、`google/ai-pro-campus`）原本 FAQPage 有題目但頁面看不到，違反 Google 規定，改為在頁面補出可見的「常見問題」區塊，文字與結構化資料逐字相同；`ai-copyright` 題序、`gemini-notebook-expert-intelligence` 引號、`chromeos-flex` 第 3 答連結文字對齊
- **「重點先看」摘要區塊**（新樣式 `.kb-quick`，`data-quick-answer`）放在三篇主文最前面：`knowledge/gemini`、`knowledge/google-ai-pro-for-education`、`knowledge/google-ai-pro-for-education-cost`，只用文中既有事實，先給答案方便搜尋摘要與 AI 引用
- `knowledge/gemini` 標題加入「教師」（對應「gemini 教師 免費」「gemini 教師 方案」等實際搜尋字）
- 確認 PerplexityBot、Perplexity-User、GPTBot、ClaudeBot 以爬蟲身分都能抓到完整頁面（robots.txt 本就放行，Cloudflare 沒有擋）
- CSS v72

## v1.8.5（2026-10-05）

教育部選購名單的標示只留產品編號，不再顯示廠商與梯次。

- 全站產品旁的小字說明移除（`/software`、服務頁、知識庫 8 篇共 14 處）
- `/software` 對照表只留「產品」與「產品序號」兩欄，並刪去說明段落中的相關句子
- 圖卡圖上的相關字樣與標籤移除，圖卡圖檔引用升為 `?v=3`
- 更新紀錄中 v1.8.1 的相關描述同步改寫

## v1.8.4（2026-10-05）

六張產品介紹圖卡的右側示意圖，由簡化圖形換成 Gemini 生成的扁平插畫（Kahoot 課堂、Padlet 協作牆、Wordwall 遊戲、ThingLink 環景、Google 整套、Flex 部署）。

- 插畫由 geminiA 一次批次生成（同一串對話風格一致，已確認無浮水印、無亂碼文字），原圖放內部資料夾 `hunglun2026-內部資料\cards-art\`，產圖腳本自動裁白邊後排進圖卡
- 圖卡圖檔引用加 `?v=2`，避免長快取讓人看到舊圖

## v1.8.3（2026-10-05）

產品介紹圖卡：做成鴻綸自己的版本（版面、文案、配色原創），每張附教育部選購名單產品編號，可下載轉傳。

- **新頁 `/software/cards`「產品介紹圖卡」**：Kahoot（1152-0300）、Padlet（1152-0289）、Wordwall（1152-0031）、ThingLink（1152-0097）、Google 教育版全系列、ChromeOS Flex（1152-0286）六張，每張可下載 1080×1080 原圖與複製分享文字；`/software#moe` 表格上方加連結
- **各產品原位放縮圖**（點圖進總覽頁）：`/software` 的 ThingLink／Padlet／Wordwall／Kahoot 區塊、Google Workspace 與 Google AI Pro 服務頁（Google 套組卡）、ChromeOS Flex 服務頁（Flex 卡）
- **`/services/chromeos-flex` 新增文字小節「遠端大量部署」**：Intune 推送與遠端指令推送兩條路、整批部署流程（對機型、先模擬、小批試點、分批轉換、序號對帳、集中管理）與不可逆提醒；只寫「提供」與做法，不寫已部署台數
- 產圖腳本 `sitemap/gen-product-cards.py`（HTML 排版→Playwright→PNG／WebP，改文案重跑即可；`sitemap/` 在 gitignore，只在本機）；新樣式 `.pc-thumb`、`.pc-grid`、`.pc-item`
- Wordwall 沒有可用的乾淨 logo 檔（現有 webp 無透明通道、黑底有雜訊），圖卡標題改用純文字產品名
- CSS v71；接進 sitemap、llms.txt、llms-full、搜尋索引與專屬分享圖

## v1.8.2（2026-10-05）

各產品自己的知識庫文章也加上教育部選購名單產品序號，讓只看單篇文章的採購人員也看得到。

- 8 篇加序號標籤（連到 `/software#moe` 完整對照表）：ThingLink、Padlet、Kahoot、Wordwall、Adobe 教育授權、Workspace 版本比較、Google AI Pro for Education 是什麼與費用兩篇
- 這 8 篇的 dateModified、最後更新與 sitemap lastmod 同步改為 2026-10-05

## v1.8.1（2026-10-05）

產品加註教育部「校園數位內容與教學軟體」選購名單產品序號（編號逐筆對照官方 ODS 名單）。

- **`/software` 新增「教育部選購名單產品序號對照」**（`#moe`）：14 個品項的產品序號
- **產品旁加序號標籤**（新樣式 `.moe-code`）：ThingLink 1152-0097、Padlet 1152-0289、Wordwall 1152-0031、Kahoot EDU Standard 教師版 1152-0300、Adobe K12 教育版 1152-0270
- **服務頁加序號**：Google AI Pro／Gemini Notebook／Vids（google-ai-pro）、Workspace Standard／Plus／T&L Upgrade／T&L Add-on（google-workspace）、ChromeOS Flex（chromeos-flex）
- 沒登記在兩次名單的 Edpuzzle、Kami、Photontree 不放編號
- 字型補「寶碁碩陽」，字型 v53、CSS v70、fonts.css v33

## v1.8.0（2026-10-05）

補強「研習詢問」的承接，針對課程詢問變少做的一輪調整。

- **文末詢問區塊加研習入口**：66 頁（知識庫、服務、科技觀察）的詢問區塊多一顆「看校園研習方案 →」，原本就有研習連結的 16 頁不動
- **`/contact?topic=` 預選詢問主題**：`training`＝校園研習、`aipro`＝AI Pro、`workspace`＝Workspace 授權；沒帶或代號不認得時維持原本預設。研習頁與新文章的按鈕改帶 `?topic=training`
- **新文章 `/knowledge/invite-ai-trainer`**：邀請 AI 研習講師前的七項資料、需求單欄位、影響報價的條件（研習費用不公開，文中不寫金額）、場地設備檢查與到校時程；接進知識庫、主題頁、sitemap、llms、搜尋索引與專屬 og 圖，並與研習頁、兩篇研習規劃文互相連結
- **`/services/campus-training` 標題與描述**改成「學校 AI 教師研習｜Google 認證講師到校」，貼近實際會被搜尋的字
- 字型子集補「趕」，字型 v51、CSS v68、fonts.css v32

## v1.7.2（2026-10-02）

內部工具「ChromeOS Flex 遠端部署」新增 Intune 大量部署手冊與 Intune 安裝腳本，並修正查核出的錯誤。

- **新頁 `/tools/flex-deploy-intune`**（noindex，與 flex-deploy 共用密碼，`functions/tools/_middleware.js` 加入路徑、
  `check-structure.py` 列為獨立版型）：以 4000 台 Surface Go 為例，盤點、退出 S 模式、Google 端準備、ONC 先測、
  Intune 每個欄位怎麼填、結束代碼對照、試點與分批、用序號對帳、失敗機處理與已知風險
- **工具包**：加入 `intune-install.ps1`（檢查、先模擬再正式、用結束代碼讓 Intune 後台看得出每台結果，記錄留在 ProgramData）
- **查核修正**（Google／Microsoft 官方原文逐字核對，另經 Gemini 與 ChatGPT 交叉審稿）：清 TPM 改成在 Windows 用 tpm.msc，
  BitLocker 開著時不可從韌體清（官方警告會讓 Windows 開不了機）；Intune 管理延伸模組不支援 S 模式；
  Intune 最慢每 8 小時檢查；安裝命令改用 Sysnative 路徑（直接寫 powershell.exe 會跑 32 位元）
- 字型子集補「叭喇喚眠睡闔」，字型 v48、CSS v67、fonts.css v31

## v1.7.1（2026-10-02）

內部工具「ChromeOS Flex 遠端部署」：一鍵轉換檔加入「只測試」模式，說明同步更新。

- **一鍵轉換檔新增 `$ONLY_TEST`**（預設 `$true`）：只跑檢查與模擬測試就停，不動硬碟；每種新機型第一台先這樣跑，確認後改 `$false` 才正式轉換。
  預設只測試，是為了忘記改設定時最壞只是多測一次，不會誤清客戶電腦
- **結果檔**：一鍵檔結束或任何一步停下時，把記錄打包成 `Flex結果-電腦名稱-時間.zip` 放桌面，對方只要傳一個檔案；
  不含 agent.toml、onc.json（裡面有權杖與 Wi-Fi 密碼）
- **`/tools/flex-deploy` 說明**：第 6 章加「只測試還是正式轉換」流程圖與建議（準備兩個檔案用檔名區分），記事本示意圖改成四行；
  第 8 章並列兩種模式的開頭畫面；第 9 章加「只測試到這裡結束」與「收到結果檔要看什麼」；第 10、14、20、23 章同步
- 工具包 zip 重新打包

## v1.7.0（2026-10-02）

新增 5 篇「學校導入 Google AI Pro for Education」決策路徑文章（與 ChatGPT 討論 5 輪定題、審稿）。

- **新文章**：`/knowledge/google-ai-pro-for-education`（是什麼）、`google-ai-pro-vs-workspace`（與 Workspace 版本差在哪，含 Standard）、
  `google-ai-pro-for-education-cost`（年約、月繳與折扣條件，不列單價）、`school-ai-procurement`（共同供應契約、詢價 10 問、資安與驗收）、
  `school-ai-training-plan`（內容、分場、追蹤，附 2026 實際場次）。每篇有問句小標、比較表、FAQPage、資料來源與查證日期框（Article 帶 citation）
- 事實只用 Google 官方頁面（2026-10-02 查證：AI Pro 須先有 Fundamentals／Standard／Plus、只能指派給 18 歲以上使用者、Plus 年約 50 到 999 授權 25% 折扣）與站上已公開的導入經驗
- **既有頁連進新文章**：AI Pro 服務頁、報價頁、Gemini 教育版、Workspace 版本比較、設備採購指南、研習規劃、校園研習服務。服務頁「學生可以用嗎」改成明確寫出 18 歲以上規則
- **知識庫列表**：ItemList 依列表實際 81 項重建（原本只列 48 項），篇數敘述全部統一為 81
- **修 `sync-dates.py`**：第一版會連 ItemList 裡各篇文章的 dateModified 一起改寫，v1.6.2 因此把科技觀察列表 8 篇日期改成同一天，已還原並排除 itemListElement

## v1.6.4（2026-10-02）

內部工具「ChromeOS Flex 遠端部署」說明改成圖解版，工具包加入一鍵轉換檔。

- **`/tools/flex-deploy` 圖解版**：改以「什麼都沒裝的電腦用一鍵轉換檔」為主軸，分五部 23 章；
  9 張工具介面實際截圖、5 張 Windows／Google 畫面示意圖（標明示意圖）、10 段一鍵檔實際印出的畫面文字，
  每一步附「你應該看到」與「沒看到的話」。依官方事件表更正：InstallSkipped 不代表成功，改看 InstallStarted
- **工具包 zip**：新增 `一鍵轉換Flex.bat`（對方雙擊、按是、輸入 Y 即自動下載 FRD、檢查、模擬、轉換）；
  不註冊時 Wi-Fi 免填（官方：onc_file 需要權杖才生效）；可用空間門檻依官方已知問題改 9GB
- 字型子集補「毀、筒」，字型 v46、CSS v66、fonts.css v30

## v1.6.3（2026-10-02）

內部工具「ChromeOS Flex 遠端部署」說明改版，順手修好字型建置的兩個舊問題。

- **`/tools/flex-deploy` 換成新版完整使用說明**（22 章）：新增「沒有 Intune、沒有 CEU」的四種組合、
  部署前預檢、UEFI 轉換、S 模式、五條送貨路線（PsExec／Tailscale／Action1／自助／Intune）、
  轉完才要註冊 CEU 的三種補救做法。頁面改由 intune-flex-deploy 專案的 `build_site_page.py`
  從 `完整使用說明.html` 產生，不再手改
- **下架舊的路線 A／B 部署手冊**（html＋docx）與 `tools/build_docx.py`，內容已併入新說明
- **工具包 zip 更新**：含預檢腳本 `precheck.ps1`、「不註冊（沒買 CEU）」模式、正式部署確認改用自製對話框
- 字型子集補 4 個新字（抹、趕、韌、顛），字型 v36 → v44、CSS v64 → v65、fonts.css v28 → v29
- 修 `build-font.py`：unicode-range 改照產出檔實際字元寫。子集工具會順帶多留字元
  （這次是第 29 片多了全形 ］），照要求寫的話 `--check` 永遠對不上
- 修 `bump-asset-version.py`：納入 `assets/fonts.css`（內部的 woff2 版號）與工具頁的 `fonts.css?v=N`。
  之前漏掉，工具頁 preload 的字型版號跟 fonts.css 裡的分岔（v36 對 v35），同一個字型會抓兩次

## v1.6.2（2026-10-02）

依 Search Console 近三個月數據改善點閱率，並讓全站日期訊號一致。

- **Classroom 指南**：標題與描述開頭直接給登入網址 classroom.google.com，頁首加登入網址說明，
  常見問題補「登入網址是什麼、登不進去怎麼辦」。起因：classroom 相關查詢近三個月約 30 萬次曝光、排第 8 到 9 名，點閱率幾乎 0
- **AI 著作權**：新增「學生使用 AI 時，哪個行為沒有著作權」四個情境的考題解析（表格＋常見問題）。
  這題原文被搜尋 766 次、排第 2 到 6 名，但頁面原本沒回答
- **Google Flow、Vids、Gemini Notebook、Wordwall、Padlet**：描述開頭補官方網址（多為想找入口的導航型搜尋）
- **日期一致**：139 處 JSON-LD `dateModified` 與 sitemap `lastmod` 對齊（有畫面「最後更新」日期的以它為準，
  其餘取兩者較新），首頁改 2026-10-01。新工具 `sitemap/sync-dates.py`（`--check` 不一致離場碼 1）

## v1.6.1（2026-10-01）

首頁巡覽人物照改用 AI 示意圖。

- 巡覽 5 景（關於我們、服務項目、成功案例、網站效果、常見問題）依標題生成示意圖（`tour-ai-*.webp`），
  聯絡我們維持公司門口真實照。v1.6.0 的 2018 認證體驗班照片是老闆本人且年代太久，撤下
- 每景底部加小字「為保護隱私，此為示意圖」（網頁文字疊在圖上，不燒進圖裡；`landing.css` 的 `.ai-note`，手機版靠左避開浮動按鈕）
- 生圖不上傳真實照片當參考圖（避免 AI 照抄真人的臉），改用文字描述構圖
- 活動剪影（研習花絮）維持真實照片，不改

## v1.6.0（2026-10-01）

首頁加動態特效，巡覽照片換成真實研習照片。

- **平滑捲動（Lenis 1.3.26）**：自架 `assets/lenis.min.js`（gzip 後約 5KB），只接管滑鼠滾輪，手機觸控維持原生捲動；
  使用者系統設定「減少動態效果」時不啟用。搜尋框、手機選單內部自己捲，不被接管
- **巡覽改成鏡頭推進**：看過的那景放大淡出飛過鏡頭，下一景從稍遠處推近；下一景先在底下完整顯示，
  交接時不再兩張都半透明發灰
- **巡覽前 5 景換真實研習照片**（`tour-real-*.webp`，480／768／1024／1600 四種寬度）：Google 認證教育家體驗班、
  聖功女中、Google 101 學習之旅結業、樹人醫專、苗栗行動學習會議。第 6 景公司門口維持不變
- 選型理由：Vanta.js、ShaderGradient 要載 three.js（約 600KB），React Bits、ShaderGradient 要 React，
  與 v1.5.0 的速度改善衝突；GSAP 要重寫現有捲動程式。Lenis 最輕，且最能放大既有的捲動巡覽效果

## v1.5.0（2026-10-01）

全站體檢（Lighthouse 手機版、線上實測）後的速度與觸控舒適度改善。5 個代表頁平均效能分數 88 → 93：
首頁 81 → 92、服務頁 77 → 93、新文章 94 → 98、知識庫 93 → 92（持平）、關於 95 → 89（模擬分數，見下）。

- **字型改按需載入**：罕見字 `rest` 一整包 252KB 改依「出現在幾頁」切成 32 片（`hunglun-notosanstc-rest-NN.woff2`），
  各自宣告 `unicode-range`，頁面只抓用到字的那幾片。原因：單頁只用到其中約 9 個字也要整包下載，
  本機模擬手機網路，首頁 FCP 2.25 → 1.35 秒。每頁字型平均 545KB → 407KB
- **首屏 300 字進核心片**：每頁 `<main>` 開頭 300 字的用字一律放進 core（365KB，仍 preload），切片只負責首屏以下。
  先前純切片時首屏段落含冷僻字要等切片，模擬 LCP 被拖慢
- `build-font.py` 改寫成切片制（`REST_SLICES`、`FOLD_CHARS`），`--check` 驗證所有切片與 CSS `unicode-range` 一致；
  `bump-asset-version.py` 支援 `main`（main.js）並認得 `rest-NN` 檔名
- **首屏 `.reveal` 不再等淡入**：`main.js` 對載入時已在視窗內的元素直接顯示、略過 0.6 秒過場，
  服務頁首屏文字的「元素渲染延遲」約 1.1 秒
- 首頁第一張輪播圖改由 CSS 預設可見，不必等 `landing.js` 才顯示
- **手機觸控與小字**（`pointer:coarse`）：頁首選單／搜尋／深淺色鈕、頁尾複製鈕、浮動聯絡鈕、頁尾連結、
  麵包屑與服務頁錨點連結補到 44px；字級低於 12px 的頁尾標籤、日期、分類計數改 12px
- 頁尾複製鈕 `aria-label` 改成以畫面上的字「複製 ID」開頭（WCAG 2.5.3 Label in Name）
- 證書圖加 `object-fit: contain`，等高排列時不再被拉伸
- 已知量測假象：「關於」頁模擬 LCP 偏高，是因 core 字型剛好在首次繪製前抵達而被 Lighthouse 算進依賴，
  真實（不降速）LCP 約 1.0 到 1.1 秒，與改版前相同

## v1.4.0（2026-10-01）

- 新增科技觀察文章「Gemini 4 Argon 發表：先給網路防禦者，學校現在先看看就好」
  （`/insights/gemini-4-argon`）：整理 Google 9 月 30 日公告的規格、評測、價格與開放順序，
  判讀重點是目前只開給 Fairwind 計畫的網路防禦者，教育版完全沒有時程。含 NewsArticle／FAQPage／BreadcrumbList
- 科技觀察列表、sitemap、llms.txt、llms-full.txt、搜尋索引同步，新增專屬 og 圖
- 字型子集補「稅」，字型 v32、CSS v59

## v1.3.0（2026-09-29）

效能最佳化：首屏關鍵路徑從 543.9 KB 降到 309.0 KB（省 43%）。

- **自架字型拆成兩片**，這是全站唯一的效能瓶頸：原本單一 538 KB 的檔掛著 `preload`，
  佔首屏傳輸量的 96%，還會跟 CSS／JS 搶頻寬（首頁 HTML 壓縮後只有 7.8 KB、CSS 8.2 KB）。
  改成依「出現在多少頁」拆分：出現在 5% 以上頁面的 1126 個字進 core 片（293 KB，維持 preload），
  其餘 850 個罕見字進 rest 片（252 KB，只靠 `unicode-range` 宣告，不 preload、不阻擋算繪）。
  單頁落在核心外的字中位數只有 9 個，所以絕大多數頁面首屏只需要 core 片
- 新增 `assets/fonts.css`：只含兩條 `@font-face`，給 `tools/` 底下自成一套版型的
  獨立工具頁引用，它們不能套主站 `style.css` 但一樣該吃自架字型。由 `build-font.py`
  與 `style.css` 一起產生，`unicode-range` 不會兩邊分岔
- 4 個內部工具頁（ceu、flex-deploy、兩份部署手冊）移除 Google Fonts 外連，改用自架字型；
  JetBrains Mono 一併移除，退回系統等寬字（Cascadia Mono／Consolas）
- 修正 `font-weight: 800/900`（7 處）：字重軸只裁到 200–700，瀏覽器本來就把它們夾成 700，
  改成 700 只是讓程式碼說實話，畫面沒有任何變化
- `check-structure.py` 新增 `STANDALONE` 豁免：獨立版型的工具頁不再被要求套主站
  header／footer／skip-link（那 24 條是永遠不會修的假警報），但字型檢查照常適用。
  必修項目從 36 條降到 0
- `build-font.py --check` 加驗「`style.css` 的 `unicode-range` 與 rest 字型檔一致」：
  字型重建了但 CSS 沒跟著改的話，罕見字會被送去抓一個沒有那個字的檔，
  畫面上靜靜退回系統字型，肉眼幾乎看不出來
- `bump-asset-version.py` 補上 landing／tour／effects 三支 CSS 的版號目標

## v1.2.0（2026-09-25）
- 新增科技觀察文章「教育部 115 年數位與 AI 指引出爐：學校這學期先做這三件事」
  （`/insights/moe-ai-guidelines-115`）：整理教育部 115 年 9 月 10 日函公布的三份指引與
  三份學生手冊、跟 2024 年版的差別、與《中小學使用生成式人工智慧注意事項》2.1 版的分工，
  以及學校這學期可以先做的三件事。含 NewsArticle、FAQPage、BreadcrumbList 結構化資料與專屬分享圖
- 科技觀察列表、sitemap、llms.txt、llms-full.txt、搜尋索引同步收錄
- 字型子集補 7 個新字（詐、騙、霸、凌、孩、爐、舟），字型 v26 → v27、CSS v55 → v56

## v1.1.2（2026-09-25）
- 全站頁尾與內文的信箱加上 `<!--email_off-->`：Cloudflare 的信箱混淆會在邊緣把
  `mailto:` 與信箱文字改成 `/cdn-cgi/l/email-protection#…` 亂碼，不執行 JS 的爬蟲與
  AI 讀不到聯絡方式。9/20 只修了知識庫的寄信按鈕，這次補齊頁尾、聯絡頁、常見問題等
  149 頁共 158 處。新增 `sitemap/wrap-email-off.py`（冪等，`--check` 可接進交付前檢查）
- 知識庫 77 篇文章的麵包屑補上主題層（首頁 › 知識庫 › 主題 › 文章），畫面與
  BreadcrumbList 結構化資料同步；`knowledge/classroom` 原本沒有 BreadcrumbList，一併補上。
  新增 `sitemap/add-topic-breadcrumb.py`（主題對應直接讀 `gen-knowledge-topics.py`）
- `llms.txt` 補齊 sitemap 有但沒收錄的網址（6 個主題頁、3 個在地美食頁、21 個採購子頁），
  現在 145 個網址全數收錄；修正兩處過期敘述（知識庫「41 篇、四組」「25 篇」改為 76 篇、6 個主題）
- 5 個過長的標題縮短到約 35 個中文字以內，避免在搜尋結果被截斷
- 3 個主題頁的 description 補到 80 字以上；修正「資安與個資法遵」主題描述寫了
  不在該主題裡的「兩步驟驗證」
- `seo-audit.py` 修正誤報：noindex 頁（密碼保護的內部工具與講義）不列入體檢、
  `/api/` 路徑不算壞連結、主題頁改檢查 CollectionPage 而不是 Article

## v1.1.1（2026-09-20）
- 修正一處簡體字：科技觀察文章裡的「校園场景」改為「校園場景」
- 新增 `sitemap/check-simplified.py`：用簡繁逐字比對掃描全站有沒有混到簡體字，
  「一簡對多繁」而繁體本來就合法的字（核准、划算、占用、苗栗、虱目魚、濃郁）列入白名單，
  刻意保留的簡體字（照原樣引用軟體介面上的簡體瑕疵）用註解標記略過。有問題時離場碼 1
- 字型子集補上 27 個先前遺漏的字（傷、懸、揮、潔、籠、聆、錦、鎮等）。這些字原本會
  退回系統字型顯示，跟周圍文字的字形不一致；字型由 528KB 變為 536KB
- 把站上用到但 Noto Sans TC 本來就沒有的 emoji 列入字型檢查白名單，
  不再每次檢查都誤報成漏字
- 新增 `sitemap/bump-asset-version.py`：一次升全站的字型與 CSS 快取版號，
  不用一頁一頁手改（字型 v25 → v26、CSS v54 → v55）

## v1.1.0（2026-09-20）
- 知識庫主題分類從「假多頁」改成真正的多頁：原本 76 篇文章全塞在同一個網址，
  靠 JS 把不符分類的區塊設成 hidden、網址只改 `#hash`，搜尋引擎看到的永遠是同一頁。
  現在每個主題有自己的獨立網址（`/knowledge/topic/<主題>`），各自有 title、
  description、canonical、Open Graph、JSON-LD（CollectionPage 與 BreadcrumbList）
  與 h1，也都寫進 sitemap
- 主題從原本 7 類整併為 6 類（把 Gemini 教育版與 Gemini Notebook 併成同一主題）：
  Google 與 AI 導入 23 篇、Gemini 教育版與 Notebook 20 篇、數位學習軟體與網站 15 篇、
  Google Classroom 10 篇、設備選型與採購 4 篇、資安與個資法遵 4 篇
- 分頁列改用一般連結，沒有 JavaScript 也能切換主題；觸控高度 44px、字級 16px，
  手機版可左右滑動
- 新增產生器 `sitemap/gen-knowledge-topics.py`，可重複執行：文章清單直接讀
  `knowledge.html` 既有區塊，新增文章後重跑就會更新各主題頁與篇數
- 全站頁尾開始顯示版本號

## v1.0.0（2026-09-20 追認）
- 這是導入版本號之前的線上版本，內容涵蓋官網既有的 145 個頁面：公司介紹、
  Google 解決方案、服務項目、知識庫、科技觀察、台灣銀行共同供應契約採購頁、
  研習專區與各式工具頁
