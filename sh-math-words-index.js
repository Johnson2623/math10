/* ==========================================================================
   高中數學概念圖解索引 — Senior High 1–3 Grade (Grades 10–12) 36-Unit Index,
   7–12 Cross-Stage Spiral Prerequisite Ladder, 12 SH Twin-Word Comparisons,
   and 34+ High School GSAT / AST Exam Sentence Traps
   Unit IDs: 200–235 (zero collision with Junior High 100–135)
   ========================================================================== */
(function () {
  'use strict';

  const SH_UNITS = [
    // ======================== 高一（十年級：200–211） ========================
    {
      id: 200, grade: 10, title: '實數、絕對值不等式與算幾不等式',
      summary: '|x - a| ≤ r 代表數線上到 a 距離不超過 r；正數 a, b 滿足 (a+b)/2 ≥ √(ab)，等號成立於 a = b',
      misconception: '套用算幾不等式必須「a, b 皆為正數」，且求極值時一定要驗證等號條件 a = b 是否能成立！',
      example: 'x > 0 時，求 x + 9/x 的最小值與等號成立條件',
      keywords: ['算幾不等式', '絕對值不等式', '實數', '有理數', '無理數', '等號成立', '算術平均', '幾何平均', '分點公式'],
      prereqs: [100, 101, 105], next: [201, 216]
    },
    {
      id: 201, grade: 10, title: '指數與常用對數（log）',
      summary: 'aˣ = b 等價於 x = logₐ b；常用對數 log₁₀ N 把巨大乘除化為加減，首數決定位數、尾數決定最高位數字',
      misconception: '對數真數必須大於 0、底數須大於 0 且不等於 1；log(a + b) 絕不等於 log a + log b！',
      example: '用 log 2 ≈ 0.3010 估算 2¹⁰⁰ 是幾位數',
      keywords: ['常用對數', '對數', 'log', '指數', '首數', '尾數', '科學記號', '換底公式', '真數', '分數指數'],
      prereqs: [102, 114], next: [214, 224]
    },
    {
      id: 202, grade: 10, title: '直線斜率與點到直線距離',
      summary: '斜率 m = Δy/Δx；平行直線斜率相等，垂直直線斜率乘積為 -1；點到直線距離 d = |ax₀+by₀+c|/√(a²+b²)',
      misconception: '鉛直線 x = k「沒有斜率」（分母為 0）；套兩平行線距離公式時，兩式 x、y 係數必須先化為相同！',
      example: '求點 (1, 2) 到直線 3x + 4y - 1 = 0 的垂直距離',
      keywords: ['斜率', '點斜式', '截距式', '點到直線距離', '兩平行線距離', '垂直斜率', '法向量', '直線方程式'],
      prereqs: [107, 108, 115], next: [203, 215, 219]
    },
    {
      id: 203, grade: 10, title: '圓的方程式與圓與直線關係',
      summary: '標準式 (x-h)²+(y-k)² = r²；比較圓心到直線距離 d 與半徑 r：d < r 兩交點、d = r 相切、d > r 不相交',
      misconception: '一般式 x²+y²+Dx+Ey+F=0 配方後右邊 r² 必須 > 0 才是圓（=0 是一點，<0 無圖形）；過圓外一點有「兩條」切線！',
      example: '判斷直線 3x + 4y = 10 與圓 (x-1)²+(y-2)² = 4 的交點個數',
      keywords: ['圓方程式', '圓的標準式', '圓的一般式', '相切', '割線', '切線方程式', '圓心到直線距離', '弦長'],
      prereqs: [115, 126, 202], next: [232, 233, 234]
    },
    {
      id: 204, grade: 10, title: '多項式除法、餘式定理與因式定理',
      summary: 'f(x) 除以 (ax - b) 的餘式即為 f(b/a)；若 f(c) = 0 則 (x - c) 為 f(x) 的因式',
      misconception: '餘式次數必「嚴格小於」除式次數（除式為二次時，餘式須設為 ax + b 而非單純常數）！',
      example: '已知 f(1) = 3、f(2) = 5，求 f(x) 除以 (x-1)(x-2) 的餘式',
      keywords: ['餘式定理', '因式定理', '綜合除法', '多項式除法', '除法原理', '餘式', '因式', '插值多項式'],
      prereqs: [113, 116], next: [205, 231]
    },
    {
      id: 205, grade: 10, title: '三次函數圖形與對稱中心',
      summary: '任意三次函數配立方可寫成 f(x) = a(x-h)³ + p(x-h) + k，圖形對稱於點 (h, k)，在 (h, k) 附近近似直線 y = p(x-h)+k',
      misconception: '三次函數不一定有波峰波谷！當 a 與 p 同號時圖形嚴格遞增或遞減；只有 a·p < 0 時才會出現局部極值！',
      example: '觀察 f(x) = x³ - 3x 與 f(x) = x³ + 3x 的波峰差異',
      keywords: ['三次函數', '對稱中心', '配立方', '廣域特徵', '局部特徵', '多項式函數', '高次不等式'],
      prereqs: [129, 204], next: [226, 227, 231]
    },
    {
      id: 206, grade: 10, title: '數列遞迴關係與數學歸納法',
      summary: '遞迴式由首項 a₁ 與前後項關係定義整條數列；數學歸納法需先證 n=1 成立，再由 n=k 推得 n=k+1 成立',
      misconception: '數學歸納法不能省略第一步「檢驗基底 n=1」，且第二步必須真的用到「假設 n=k 成立」來推出 n=k+1！',
      example: '由 a₁ = 1、aₙ₊₁ = 2aₙ + 1 推導一般項 aₙ = 2ⁿ - 1',
      keywords: ['遞迴數列', '遞迴關係', '數學歸納法', '一般項', 'Σ', '級數求和', '費氏數列', '累加法'],
      prereqs: [118, 119], next: [224]
    },
    {
      id: 207, grade: 10, title: '數據分析：標準差與相關係數',
      summary: '標準差 σ 衡量資料離散程度；線性平移 y = ax + b 時 σ_y = |a|σ_x；相關係數 r ∈ [-1, 1] 衡量線性相關強弱',
      misconception: '全班同加 10 分時，平均數加 10 但「標準差不變」！且相關係數 r 接近 0 只代表無「線性」相關，不代表無曲線關係！',
      example: '平移縮放資料與最小平方法迴歸直線 y - μ_y = r(σ_y/σ_x)(x - μ_x)',
      keywords: ['標準差', '變異數', '相關係數', '迴歸直線', '最小平方法', '散布圖', '數據標準化', '離散程度'],
      prereqs: [132, 133], next: [235]
    },
    {
      id: 208, grade: 10, title: '排列組合（P 與 C、重複組合）',
      summary: '有順序差用排列 P(n,k)；無順序差用組合 C(n,k) = P(n,k)/k!；相同物分給不同人用重複組合 H(n,k) = C(n+k-1,k)',
      misconception: '最大陷阱是把「選組長＋副組長（有順序用 P）」與「選 2 位代表（無順序用 C）」搞混；分堆若堆人數相同要除以堆數階乘！',
      example: '從 6 人中選 3 人排隊（P）vs 選 3 人組隊（C）vs 6 顆相同球分 3 盒（H）',
      keywords: ['排列', '組合', 'P', 'C', '重複組合', 'H', '二項式定理', '巴斯卡三角形', '取捨原理', '階乘'],
      prereqs: [134], next: [209, 235]
    },
    {
      id: 209, grade: 10, title: '古典機率、條件機率與貝氏定理',
      summary: '條件機率 P(B|A) = P(A∩B)/P(A) 代表「樣本空間縮小到事件 A 內」；貝氏定理用於已知結果反推各原因機率',
      misconception: 'P(A|B) 與 P(B|A) 完全不同（如篩檢陽性且患病 ≠ 患病且陽性）；別把「互斥事件」和「獨立事件」混為一談！',
      example: '快篩偽陽性與貝氏定理樹狀圖反推真實患病機率',
      keywords: ['條件機率', '貝氏定理', '機率', '樣本空間', '交集', '聯集', 'P(B|A)', '分割事件'],
      prereqs: [134, 208], next: [223, 235]
    },
    {
      id: 210, grade: 10, title: '廣義角三角比與單位圓',
      summary: '單位圓上終邊點 P(x, y) 滿足 x = cosθ、y = sinθ、斜率 = tanθ；四象限正負號記住「一全、二正、三切、四餘」',
      misconception: '廣義角的 sinθ、cosθ 可以是負數！「奇變偶不變、符號看象限」判斷正負時要把 θ 一律先視為銳角來看原函數象限！',
      example: '旋轉單位圓角度 θ，即時讀出 (cosθ, sinθ) 與各象限正負號',
      keywords: ['三角比', '廣義角', '單位圓', 'sin', 'cos', 'tan', '同界角', '極坐標', '奇變偶不變', '象限角'],
      prereqs: [107, 115, 125], next: [211, 212, 213]
    },
    {
      id: 211, grade: 10, title: '正弦定理與餘弦定理',
      summary: '正弦定理 a/sinA = b/sinB = c/sinC = 2R（R 為外接圓半徑）；餘弦定理 c² = a²+b²-2ab cosC 為畢氏定理推廣',
      misconception: '正弦定理等於「2R（直徑）」不是 R！已知兩邊與夾角（SAS）或三邊（SSS）要立刻用餘弦定理；SSA 用正弦定理可能出現兩解！',
      example: '調整兩邊與夾角 C，觀察 c² = a² + b² - 2ab cosC 如何退化為畢氏定理',
      keywords: ['正弦定理', '餘弦定理', '外接圓半徑', '三角形面積', '海龍公式', '2R', '解三角形', '測量'],
      prereqs: [115, 128, 210], next: [212, 213, 215]
    },

    // ======================== 高二（十一年級：212–223） ========================
    {
      id: 212, grade: 11, title: '弧度制與三角函數圖形（振幅週期）',
      summary: '1 弧度＝弧長等於半徑的圓心角（π rad = 180°）；y = A sin(ωx + φ) + k 的振幅為 |A|、週期為 2π/|ω|',
      misconception: 'sin(2x) 的週期是 2π/2 = π（水平壓縮變快），不是乘以 2 變 4π！計算扇形弧長 s = rθ 時 θ 必須是「弧度」而非度數！',
      example: '動態調整振幅 A 與角頻率 ω，觀察波形週期 2π/|ω| 的變化',
      keywords: ['弧度', '弳度量', '三角函數圖形', '振幅', '週期', '相位', '扇形弧長', 'sin圖形', 'cos圖形'],
      prereqs: [210, 211], next: [213, 226]
    },
    {
      id: 213, grade: 11, title: '三角函數和角、倍角與疊合',
      summary: 'sin(α±β) = sinαcosβ ± cosαsinβ；疊合 a sinθ + b cosθ = √(a²+b²) sin(θ + φ)，極值直接等於 ±√(a²+b²)',
      misconception: 'cos(α + β) = cosαcosβ「−」sinαsinβ（中間要變號！）；疊合若限制 θ 區間，極值不一定能取到 ±√(a²+b²)，必畫單位圓檢驗！',
      example: '用向量合成圓看懂 3 sinθ + 4 cosθ 的最大振幅為何是 5',
      keywords: ['和角公式', '差角公式', '倍角公式', '半角公式', '三角疊合', '疊合', '正餘弦疊合'],
      prereqs: [210, 212], next: [222, 230]
    },
    {
      id: 214, grade: 11, title: '指數函數與對數函數圖形',
      summary: 'y = aˣ 與 y = logₐ x 互為反函數，圖形對稱於直線 y = x；底數 a > 1 嚴格遞增，0 < a < 1 嚴格遞減',
      misconception: '解對數不等式 log_a(x) > log_a(y) 時：底數 0 < a < 1「必須變號」，且永遠要檢查真數 > 0 的定義域限制！',
      example: '同步切換底數 a = 2 與 a = 0.5，觀察兩曲線對稱於 y = x',
      keywords: ['指數函數', '對數函數', '反函數', 'y=x對稱', '漸近線', '底數大於1', '對數不等式', '凹口'],
      prereqs: [120, 201], next: [224, 226]
    },
    {
      id: 215, grade: 11, title: '平面向量加減、分點公式與內積',
      summary: '向量具大小與方向；內積 a·b = |a||b|cosθ = x₁x₂ + y₁y₂ 是「純量」；兩非零向量垂直 ⇔ a·b = 0',
      misconception: '求兩向量夾角時必須「起點對齊起點」！若頭尾相接（如三角形邊向量 AB·BC），夾角是外角 180°-∠B，內積會差一個負號！',
      example: '拖曳夾角 θ，即時觀察內積 |a||b|cosθ 由正轉 0 再轉負',
      keywords: ['平面向量', '向量內積', '內積', '分點公式', '線性組合', '向量夾角', '垂直內積為0', '純量'],
      prereqs: [107, 115, 211], next: [216, 217, 218]
    },
    {
      id: 216, grade: 11, title: '正射影與柯西不等式',
      summary: 'a 在 b 上的正射影為 [(a·b)/|b|²] b；柯西不等式 (a₁²+a₂²)(b₁²+b₂²) ≥ (a₁b₁+a₂b₂)² 源自 |a·b| ≤ |a||b|',
      misconception: '「正射影」是向量（分母是 |b|² 且乘上 b），而「正射影長」才是純量 |a·b|/|b|；柯西等號成立於兩向量平行（成比例）！',
      example: '幾何投影示範向量 a 垂直投影到 b 上，並驗證柯西等號條件',
      keywords: ['正射影', '正射影長', '柯西不等式', '投影向量', '垂足', '向量平行', '極值'],
      prereqs: [200, 215], next: [219]
    },
    {
      id: 217, grade: 11, title: '二階行列式與三角形面積',
      summary: '二階行列式 |ad - bc| 等於兩向量張成的平行四邊形面積，三角形面積為其一半 ½|ad - bc|；克拉瑪公式解聯立方程',
      misconception: '行列式值本身「有正負號」，求面積務必加絕對值！克拉瑪公式若 Δ = 0 時，需額外檢查 Δx、Δy 才能區分無限多解或無解！',
      example: '調整兩向量坐標，觀察平行四邊形面積與 Δ = ad - bc 變號',
      keywords: ['二階行列式', '行列式', '平行四邊形面積', '三角形面積', '克拉瑪公式', '聯立方程組'],
      prereqs: [106, 215], next: [219, 221, 222]
    },
    {
      id: 218, grade: 11, title: '空間直角坐標與空間向量',
      summary: '三維空間點 P(x,y,z) 遵循右手定則；兩點距離 √(Δx²+Δy²+Δz²)；三垂線定理處理空間垂直投影',
      misconception: '點 P(x, y, z) 到「x 軸」的距離是 √(y² + z²)（看另外兩軸！），到 xy 平面的距離才是 |z|！',
      example: '在 3D 等角投影方盒中觀察點 P 到各軸與各坐標平面的垂直距離',
      keywords: ['空間坐標', '空間向量', '三垂線定理', '空間距離', '右手定則', '對稱點', '投影點'],
      prereqs: [115, 215], next: [219, 220]
    },
    {
      id: 219, grade: 11, title: '空間向量外積與平面方程式',
      summary: '外積 a × b 是同時垂直 a 與 b 的「向量」，大小為平行四邊形面積；平面法向量 n=(a,b,c) 對應 ax+by+cz=d',
      misconception: '內積得到「純量（數字）」，外積得到「向量」，且外積不滿足交換律：a × b = -(b × a)！兩平面夾角要取法向量夾角（含補角）！',
      example: '由兩不平行向量計算外積法向量 n，進而決定空間平面方向',
      keywords: ['外積', '法向量', '平面方程式', '三階行列式', '平行六面體體積', '兩面角', '點到平面距離'],
      prereqs: [202, 217, 218], next: [220]
    },
    {
      id: 220, grade: 11, title: '空間中直線與平面的位置關係',
      summary: '空間兩直線有平行、相交、重合與「歪斜」四種關係；直線參數式 (x₀+at, y₀+bt, z₀+ct) 是求交點與距離的萬用鑰匙',
      misconception: '空間中兩直線「沒有交點」不一定平行，也可能是「歪斜線」！求點到空間直線距離請先設參數式垂足再令內積為 0！',
      example: '在立方體中辨識平行、相交與歪斜線，並用參數 t 移動直線上動點',
      keywords: ['歪斜線', '參數式', '比例式', '空間直線', '直線與平面', '交點', '兩面角', '公垂線'],
      prereqs: [218, 219], next: [221]
    },
    {
      id: 221, grade: 11, title: '矩陣運算與馬可夫轉移矩陣',
      summary: '矩陣乘法列乘行，一般不具交換律（AB ≠ BA）；轉移矩陣每「行」元素和為 1 且非負，長期趨近穩定狀態向量',
      misconception: '矩陣沒有消去律（AB = AC 不保證 B = C），AB = O 也不代表 A = O 或 B = O；二階反方陣存在條件為 det(A) ≠ 0！',
      example: '模擬品牌市佔率轉移矩陣 A 乘以狀態向量，觀察迭代收斂到穩定態',
      keywords: ['矩陣', '矩陣乘法', '反方陣', '轉移矩陣', '馬可夫鏈', '穩定狀態', '高斯消去法', '增廣矩陣'],
      prereqs: [106, 217], next: [222]
    },
    {
      id: 222, grade: 11, title: '線性變換矩陣（旋轉／鏡射／伸縮）',
      summary: '二階矩陣把單位正方形映成平行四邊形，面積放大倍率等於 |det(A)|；旋轉矩陣 det = +1，鏡射矩陣 det = -1',
      misconception: '先做變換 A 再做變換 B 時，合成矩陣是「BA」（由右往左作用於向量 x），千萬別寫反成 AB！',
      example: '切換旋轉、鏡射、推移與伸縮矩陣，即時觀察單位方格變形與 det(A)',
      keywords: ['線性變換', '旋轉矩陣', '鏡射矩陣', '伸縮矩陣', '推移矩陣', '面積倍率', 'det'],
      prereqs: [213, 217, 221], next: [230]
    },
    {
      id: 223, grade: 11, title: '條件機率與獨立事件進階判別',
      summary: '兩事件獨立定義為 P(A∩B) = P(A)P(B)；互斥代表 A∩B = ∅（不能同時發生），兩正機率事件不可能既互斥又獨立',
      misconception: '大考最常考陷阱：「互斥」不等於「獨立」！事實上只要 P(A)>0、P(B)>0，互斥事件必然「不獨立」（發生 A 就讓 B 變 0）！',
      example: '在文氏圖調整交集面積，即時檢驗 P(A∩B) 是否等於 P(A)·P(B)',
      keywords: ['獨立事件', '互斥事件', '文氏圖', '條件機率', '貝氏', '相關事件', '乘法定律'],
      prereqs: [209], next: [235]
    },

    // ======================== 高三（十二年級・選修數甲／數乙：224–235） ========================
    {
      id: 224, grade: 12, title: '數列極限與無窮等比級數收斂',
      summary: '無窮等比數列 rⁿ 收斂於 -1 < r ≤ 1；無窮等比級數收斂條件為 |r| < 1（不含 r = 1），收斂和 S = a₁ / (1 - r)',
      misconception: '數列 rⁿ 在 r = 1 時收斂，但「級數」∑rⁿ 在 r = 1 時發散（無限個 1 相加）！套公式 a₁/(1-r) 前必先確認 |r| < 1！',
      example: '調整公比 r（含負公比振盪），觀察部分和 Sₙ 逼近 a₁/(1-r)',
      keywords: ['數列極限', '無窮等比級數', '收斂', '發散', '夾擠定理', '循環小數', '部分和'],
      prereqs: [119, 206, 214], next: [225, 228]
    },
    {
      id: 225, grade: 12, title: '函數極限與連續性（左右極限）',
      summary: 'lim_{x→a} f(x) 存在 ⇔ 左極限＝右極限；在 x = a 連續須同時滿足：f(a) 有定義、極限存在、且極限等於 f(a)',
      misconception: '函數在 x = a 的極限「只看 a 附近逼近的值」，跟 f(a) 本身有沒有定義（空心洞）無關；但「連續」就必須補上那個洞！',
      example: '調整分段函數跳躍高度，檢驗左極限、右極限與函數值是否吻合',
      keywords: ['函數極限', '左極限', '右極限', '連續', '不連續', '中間值定理', '0/0不定型'],
      prereqs: [120, 224], next: [226, 231]
    },
    {
      id: 226, grade: 12, title: '導數定義與切線斜率（微分幾何意義）',
      summary: '導數 f\'(a) = lim_{h→0} [f(a+h)-f(a)]/h，幾何意義就是曲線 y=f(x) 在點 (a, f(a)) 處的切線斜率與瞬時變化率',
      misconception: '可微分必定連續，但「連續不一定可微分」（例如 y = |x| 在 x = 0 的尖點連續但不可微）！',
      example: '把割線間距 h 慢慢縮小趨近 0，親眼看到割線轉成切線',
      keywords: ['導數', '微分', '切線斜率', '割線', '瞬時變化率', '可微分', '導函數', '切線方程式'],
      prereqs: [202, 205, 225], next: [227, 228]
    },
    {
      id: 227, grade: 12, title: '微分求函數極值、反曲點與凹凸性',
      summary: 'f\'(x) 正負決定遞增／遞減；f\'\'(x) 正負決定凹向上／凹向下；反曲點是凹凸性改變的位置（f\'\' 變號）',
      misconception: 'f\'(c) = 0「不保證」x = c 是極值（例如 f(x) = x³ 在 x = 0 是反曲點不是極值！）；求閉區間最值還必須比對兩端點！',
      example: '同步顯示 f(x)、f\'(x) 與 f\'\'(x) 曲線，標出極大、極小與反曲點',
      keywords: ['極大值', '極小值', '反曲點', '凹凸性', '一階導數', '二階導數', '臨界點', '切線'],
      prereqs: [130, 205, 226], next: [228]
    },
    {
      id: 228, grade: 12, title: '黎曼和與定積分（微積分基本定理）',
      summary: '把曲邊區域切成 n 塊矩形（上和與下和），n → ∞ 的極限即定積分 ∫ₐᵇ f(x)dx = F(b) - F(a)',
      misconception: '定積分是「有號面積」：曲線落在 x 軸下方時積分值為「負數」！微積分基本定理把微分與積分串成互逆運算！',
      example: '增加分割數 n，觀察黎曼上和與下和夾擠逼近精確定積分值',
      keywords: ['黎曼和', '上和', '下和', '定積分', '不定積分', '微積分基本定理', '反導函數', '積分'],
      prereqs: [224, 226, 227], next: [229]
    },
    {
      id: 229, grade: 12, title: '定積分求曲線面積與旋轉體體積',
      summary: '兩曲線圍成面積 = ∫(上曲線 - 下曲線)dx；繞 x 軸旋轉體體積（圓盤法）V = π ∫ₐᵇ [f(x)]² dx',
      misconception: '求「面積」遇到函數跨越 x 軸時必須「拆段加絕對值」，直接從頭積到尾會正負抵銷！旋轉體體積常漏掉前面的 π 或平方！',
      example: '比較有號定積分 vs 真實面積（x 軸下方取絕對值），並視覺化旋轉圓盤切片',
      keywords: ['定積分面積', '曲線圍成面積', '旋轉體體積', '圓盤法', '有號面積', '切片體積'],
      prereqs: [131, 228], next: []
    },
    {
      id: 230, grade: 12, title: '複數平面、極式與隸美弗定理',
      summary: '複數 z = a + bi = r(cosθ + i sinθ) 對應複數平面一點；相乘＝「長度相乘、主輻角相加」；zⁿ = rⁿ(cos nθ + i sin nθ)',
      misconception: '兩虛數「不能比較大小」（如 2+i > 1+i 無意義）；使用極式時模長 r 必須為正數，且 cos 在前、+i sin 在後！',
      example: '在複數平面調整主輻角 θ 與次方 n，看點 zⁿ 沿螺旋旋轉',
      keywords: ['複數', '複數平面', '高斯平面', '極式', '主輻角', '隸美弗定理', 'n次方根', '共軛複數'],
      prereqs: [210, 213, 222], next: [231]
    },
    {
      id: 231, grade: 12, title: '多項式方程式虛根成對與勘根定理',
      summary: '「實係數」多項式若有虛根 a+bi，必有共軛虛根 a-bi；勘根定理：f(a)·f(b) < 0 時 (a, b) 內至少有一個實根',
      misconception: '虛根成對定理的前提是「實係數」多項式！而 f(a)·f(b) > 0 只能說區間內可能有「偶數個實根（含 0 個）」，不能斷言沒實根！',
      example: '移動區間端點 [a, b] 檢查 f(a)·f(b) 異號必穿越 x 軸的幾何意義',
      keywords: ['勘根定理', '虛根成對', '共軛虛根', '實係數', '有理根檢驗法', '根與係數', '代數基本定理'],
      prereqs: [117, 204, 225, 230], next: []
    },
    {
      id: 232, grade: 12, title: '拋物線標準式與焦點準線',
      summary: '拋物線是到「焦點 F」與「準線 L」等距的點集合；標準式 y² = 4cx（或 x² = 4cy），焦距 |c|，正焦弦長 |4c|',
      misconception: '焦距 c 決定開口方向與大小，正焦弦長是「|4c|」不是 c！看哪個變數是一次項就知道對稱軸與開口方向！',
      example: '移動拋物線上點 P，即時驗證 PF 距離永遠等於點到準線距離 PM',
      keywords: ['拋物線', '焦點', '準線', '焦距', '正焦弦', '頂點', '4c', '圓錐曲線'],
      prereqs: [129, 203], next: [233, 234]
    },
    {
      id: 233, grade: 12, title: '橢圓標準式與長短軸焦距',
      summary: '橢圓上任一點到兩焦點距離「和」為定值 2a；x²/a² + y²/b² = 1，滿足 a² = b² + c²（a 最大），正焦弦長 2b²/a',
      misconception: '大考最易搞混：橢圓是「a 最大（a² = b² + c²）」，誰的分母大長軸就在哪一軸上！動點距離和 2a 必須大於兩焦點距 2c！',
      example: '拖曳橢圓上點 P，驗證 PF₁ + PF₂ 恆等於長軸長 2a',
      keywords: ['橢圓', '長軸', '短軸', '焦點', 'a²=b²+c²', '2a', '正焦弦', '離心率'],
      prereqs: [115, 203, 232], next: [234]
    },
    {
      id: 234, grade: 12, title: '雙曲線標準式與漸近線',
      summary: '雙曲線上點到兩焦點距離「差的絕對值」為 2a；x²/a² - y²/b² = 1，滿足 c² = a² + b²（c 最大），漸近線 y = ±(b/a)x',
      misconception: '雙曲線是「c 最大（c² = a² + b²）」！開口方向看「誰前面是正號」，不是看分母誰比較大！若少了絕對值只剩單支！',
      example: '調整 a 與 b，觀察漸近線斜率 ±b/a 與焦點距離差 |PF₁ - PF₂| = 2a',
      keywords: ['雙曲線', '漸近線', '貫軸', '共軛軸', 'c²=a²+b²', '等軸雙曲線', '焦點'],
      prereqs: [115, 203, 233], next: []
    },
    {
      id: 235, grade: 12, title: '隨機變數、期望值與二項／常態分布',
      summary: '期望值 E(X) = ∑xᵢpᵢ；二項分布 B(n, p) 滿足 E = np、Var = np(1-p)；常態分布 68-95-99.7 經驗法則',
      misconception: '線性變換 Y = aX + b 時，E(Y) = aE(X) + b，但變異數 Var(Y) =「a²」Var(X)（常數 b 消失、a 要平方）！',
      example: '調整試驗次數 n 與成功機率 p，觀察二項分布長條圖如何逼近常態鐘形曲線',
      keywords: ['隨機變數', '期望值', '二項分布', '幾何分布', '常態分布', '信賴區間', '68-95-99.7', '標準誤'],
      prereqs: [207, 208, 209, 223], next: []
    }
  ];

  // 12 High-Frequency Senior High GSAT / AST Easily Confused Twin Pairs
  const SH_TWINS = [
    {
      id: 'sh_perm_comb', band: 'g10', gradeLabel: '高一',
      title: '排列 P(n,k) vs 組合 C(n,k)（順序差在哪？）',
      left: {
        label: '排列 P(n,k)：講究順序', tag: '排座位／選正副職', unitId: 208, term: '排列',
        desc: 'AB 與 BA 算「不同」結果（例如班長甲＋副班長乙 ≠ 班長乙＋副班長甲）。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="16" y="8" width="66" height="22" rx="6" fill="#eaeefc" stroke="#3b4cc0" stroke-width="1.6"/><text x="49" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#2d3b9e">甲 → 乙</text><text x="90" y="23" text-anchor="middle" font-size="13" font-weight="800" fill="#c73e3a">≠</text><rect x="98" y="8" width="66" height="22" rx="6" fill="#fdeceb" stroke="#c73e3a" stroke-width="1.6"/><text x="131" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">乙 → 甲</text><text x="90" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b4cc0">P(n,k) ＝ n! / (n-k)!</text></svg>'
      },
      right: {
        label: '組合 C(n,k)：不計順序', tag: '選代表／挑卡片', unitId: 208, term: '組合',
        desc: '{甲, 乙} 與 {乙, 甲} 是同一組，須把重複順序除以 k!。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="16" y="8" width="66" height="22" rx="6" fill="#e0f3f8" stroke="#0e7490" stroke-width="1.6"/><text x="49" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0a5a70">{甲, 乙}</text><text x="90" y="23" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">＝</text><rect x="98" y="8" width="66" height="22" rx="6" fill="#e0f3f8" stroke="#0e7490" stroke-width="1.6"/><text x="131" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="#0a5a70">{乙, 甲}</text><text x="90" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e7490">C(n,k) ＝ P(n,k) ÷ k!</text></svg>'
      },
      mantra: '問自己「互換位置算不算新情況」？算不同用 P，算同一組就用 C！',
      misconception: '排列與組合最大差別在順序；相同物分配則改用重複組合 H'
    },
    {
      id: 'sh_log_rules', band: 'g10', gradeLabel: '高一',
      title: 'log(a·b) vs log(a + b)（對數運算地雷）',
      left: {
        label: 'log(a·b) ＝ log a + log b', tag: '真數相乘 → 對數相加', unitId: 201, term: '對數',
        desc: '對數把「乘除」降階成「加減」，例如 log(2×5) = log 2 + log 5 = 1。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="12" y="8" width="156" height="24" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/><text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">log(ab) ＝ log a ＋ log b</text><text x="90" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">真數乘除可拆（且 a, b > 0）</text></svg>'
      },
      right: {
        label: 'log(a + b) ≠ log a + log b', tag: '真數相加「不能」拆！', unitId: 201, term: '常用對數',
        desc: 'log(10+10)=log 20≈1.301，絕不等於 log 10+log 10=2！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="12" y="8" width="156" height="24" rx="6" fill="#fdeceb" stroke="#c73e3a" stroke-width="1.6"/><text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">log(a+b) ≠ log a + log b</text><text x="90" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">括號內加減號無法直接拆開</text></svg>'
      },
      mantra: '對數口訣：真數「乘變加、除變減、次方搬前面」，真數加減千萬不能拆！',
      misconception: 'log(a+b) 不等於 log a + log b，且解對數方程式必檢驗真數大於 0'
    },
    {
      id: 'sh_amgm_cond', band: 'g10', gradeLabel: '高一',
      title: '算幾不等式：一般成立 vs 等號極值成立',
      left: {
        label: '(a+b)/2 ≥ √(ab)（恆成立）', tag: '前提：a > 0 且 b > 0', unitId: 200, term: '算幾不等式',
        desc: '只要兩數皆正，算術平均必大於等於幾何平均，用於求「和的最小」或「積的最大」。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0e7490">(a + b) / 2  ≥  √(ab)</text><text x="90" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0a5a70">必先確認兩項都是「正數」</text></svg>'
      },
      right: {
        label: '等號成立 ⇔ a = b（必驗！）', tag: '漏驗等號會算錯極值', unitId: 200, term: '等號成立',
        desc: '若題目限制範圍使 a = b 無法發生，則算幾給的只是下界而非真實最小值！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="16" y="8" width="148" height="24" rx="6" fill="#fef1e1" stroke="#c86b0d" stroke-width="1.6"/><text x="90" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#9a5008">極值發生於 a ＝ b</text><text x="90" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c86b0d">一正、二定、三相等缺一不可</text></svg>'
      },
      mantra: '算幾三口訣：「一正（皆正）、二定（和或積固定）、三相等（必驗 a = b）」！',
      misconception: '套算幾不等式若忘記確認兩項為正或未檢驗等號條件 a=b 是否在定義域內，會得到錯誤極值'
    },
    {
      id: 'sh_sin_cos_law', band: 'g10', gradeLabel: '高一',
      title: '正弦定理（2R）vs 餘弦定理（SAS/SSS）',
      left: {
        label: '正弦定理：a/sinA = 2R', tag: '邊對角・外接圓半徑 R', unitId: 211, term: '正弦定理',
        desc: '看到「外接圓半徑 R」或「兩角一邊（AAS/ASA）」立刻用正弦定理（注意是 2R！）。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><circle cx="40" cy="28" r="20" fill="none" stroke="#0e7490" stroke-width="1.8" stroke-dasharray="3 2"/><polygon points="40,10 24,38 56,38" fill="#e0f3f8" stroke="#0e7490" stroke-width="1.5"/><text x="122" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0a5a70">a / sin A ＝ 2R</text><text x="122" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0e7490">邊長比＝sin A : sin B : sin C</text></svg>'
      },
      right: {
        label: '餘弦定理：c²=a²+b²-2ab cosC', tag: 'SAS / SSS 秒殺公式', unitId: 211, term: '餘弦定理',
        desc: '已知三邊求角（SSS）或兩邊一夾角求對邊（SAS），餘弦定理最穩不漏解！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#3b4cc0">c² = a² + b² - 2ab cos C</text><text x="90" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d3b9e">C = 90° 時退化為畢氏定理</text></svg>'
      },
      mantra: '有外接圓或對邊對角用正弦（記 2R）；有三邊或兩邊夾角立刻上餘弦！',
      misconception: '正弦定理等於外接圓直徑 2R（常漏乘 2），而 SSA 用正弦定理要注意鈍角／銳角雙解'
    },
    {
      id: 'sh_dot_cross', band: 'g11', gradeLabel: '高二',
      title: '向量內積（a·b 純量）vs 外積（a×b 向量）',
      left: {
        label: '內積 a·b ＝ |a||b|cosθ', tag: '結果是「數字」・判垂直', unitId: 215, term: '內積',
        desc: '用來算夾角與正射影；a·b = 0 代表兩向量垂直，具交換律 a·b = b·a。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="23" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0e7490">a · b ＝ |a||b|cosθ（純量）</text><text x="90" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0a5a70">垂直 ⇔ a·b = 0（起點要對齊）</text></svg>'
      },
      right: {
        label: '外積 a×b（空間限定）', tag: '結果是「法向量」・反交換', unitId: 219, term: '外積',
        desc: '同時垂直 a 與 b，長度等於平行四邊形面積 |a||b|sinθ，且 a×b = -(b×a)！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="23" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3b4cc0">a × b ⊥ a, b（空間向量）</text><text x="90" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d3b9e">大小＝面積，交換會變負號！</text></svg>'
      },
      mantra: '內積「點出純量、算夾角垂直」；外積「叉出法向量、算面積且交換變號」！',
      misconception: '內積是純量、外積是向量且只定義在三維空間，並注意 a×b = -(b×a)'
    },
    {
      id: 'sh_proj_len', band: 'g11', gradeLabel: '高二',
      title: '正射影（向量）vs 正射影長（純量）',
      left: {
        label: '正射影 ＝ [(a·b)/|b|²] b', tag: '是「向量」・分母有平方', unitId: 216, term: '正射影',
        desc: 'a 投影在 b 上的向量，方向與 b 同向或反向，分母是 |b|² 再乘上向量 b！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="22" y1="42" x2="156" y2="42" stroke="#94a3b8" stroke-width="2"/><line x1="28" y1="42" x2="96" y2="12" stroke="#3b4cc0" stroke-width="2.4"/><line x1="96" y1="12" x2="96" y2="42" stroke="#c86b0d" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="28" y1="42" x2="96" y2="42" stroke="#15803d" stroke-width="3.6"/><text x="132" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">向量 (a·b/|b|²)b</text></svg>'
      },
      right: {
        label: '正射影長 ＝ |a·b| / |b|', tag: '是「非負長度」・分母無平方', unitId: 216, term: '正射影長',
        desc: '只問投影的長度大小，必為非負實數，分子記得加絕對值、分母是一次方 |b|！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="18" y="8" width="144" height="24" rx="6" fill="#fef1e1" stroke="#c86b0d" stroke-width="1.6"/><text x="90" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a5008">長度 ＝ |a · b| / |b|</text><text x="90" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c86b0d">別把平方 |b|² 與一次 |b| 寫反</text></svg>'
      },
      mantra: '問「正射影」要答向量（除 |b|² 乘 b）；問「正射影長」要答正數（|a·b| 除 |b|）！',
      misconception: '計算正射影向量與正射影長度時，常把分母的 |b|² 與 |b| 或絕對值漏寫'
    },
    {
      id: 'sh_mutually_indep', band: 'g11', gradeLabel: '高二',
      title: '互斥事件 vs 獨立事件（大考最高頻陷阱）',
      left: {
        label: '互斥：A ∩ B = ∅（圖不相交）', tag: '不能同時發生', unitId: 223, term: '互斥事件',
        desc: '文氏圖兩個圓完全分開：P(A∩B) = 0，P(A∪B) = P(A) + P(B)。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><circle cx="58" cy="24" r="16" fill="#fdeceb" stroke="#c73e3a" stroke-width="1.8"/><text x="58" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">A</text><circle cx="122" cy="24" r="16" fill="#eaeefc" stroke="#3b4cc0" stroke-width="1.8"/><text x="122" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#2d3b9e">B</text><text x="90" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#c73e3a">P(A∩B) = 0（正機率必不獨立！）</text></svg>'
      },
      right: {
        label: '獨立：P(A∩B) = P(A)·P(B)', tag: '發生 A 不影響 B 機率', unitId: 223, term: '獨立事件',
        desc: '兩個圓必須有適當交集！知道 A 發生後，P(B|A) 依然等於 P(B)。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><circle cx="76" cy="24" r="16" fill="rgba(14,116,144,0.18)" stroke="#0e7490" stroke-width="1.8"/><circle cx="104" cy="24" r="16" fill="rgba(59,76,192,0.18)" stroke="#3b4cc0" stroke-width="1.8"/><text x="68" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0a5a70">A</text><text x="112" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2d3b9e">B</text><text x="90" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#0e7490">P(A∩B) ＝ P(A) × P(B)</text></svg>'
      },
      mantra: '互斥看「沒交集（P=0）」；獨立看「交集等於乘積」；兩非空互斥事件必不獨立！',
      misconception: '常誤以為互斥事件就是互不影響（獨立），實際上正機率的互斥事件必然相依（不獨立）'
    },
    {
      id: 'sh_skew_parallel', band: 'g11', gradeLabel: '高二',
      title: '空間平行線 vs 歪斜線（都沒交點！）',
      left: {
        label: '平行線（共平面・同方向）', tag: '方向向量成比例', unitId: 220, term: '空間直線',
        desc: '兩條線落在同一個平面上且方向向量平行，彼此距離處處相等。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><polygon points="24,44 52,14 156,14 128,44" fill="#e0f3f8" stroke="#94a3b8"/><line x1="48" y1="36" x2="122" y2="20" stroke="#0e7490" stroke-width="2.4"/><line x1="58" y1="42" x2="132" y2="26" stroke="#0e7490" stroke-width="2.4"/><text x="90" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#0a5a70">共平面且不相交</text></svg>'
      },
      right: {
        label: '歪斜線（不共平面・不相交）', tag: '立體空間獨有！', unitId: 220, term: '歪斜線',
        desc: '如高架橋與下方垂直馬路：既不平行也不相交，無法用單一平面同時包住！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="26" y1="38" x2="154" y2="38" stroke="#3b4cc0" stroke-width="2.8"/><rect x="82" y="32" width="16" height="12" fill="#fff"/><line x1="90" y1="8" x2="90" y2="48" stroke="#c86b0d" stroke-width="2.8"/><text x="142" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#c86b0d">一上一下</text><text x="90" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#2d3b9e">不平行也不相交（不共面）</text></svg>'
      },
      mantra: '平面上不相交必平行；但空間裡不相交可能是「平行」或「歪斜（不共面）」！',
      misconception: '空間中兩直線沒有交點不能直接推論兩直線平行，必須先排除歪斜線'
    },
    {
      id: 'sh_crit_inflect', band: 'g12', gradeLabel: '高三',
      title: '臨界點 f\'(c)=0 vs 極值／反曲點',
      left: {
        label: 'f\'(c) = 0 且「左右變號」→ 極值', tag: '斜率由＋轉－或－轉＋', unitId: 227, term: '極大值',
        desc: '切線變水平，且切線斜率在 c 左右真的改變正負號，才是局部極大或極小值。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><path d="M26 44 Q90 -4 154 44" fill="none" stroke="#3b4cc0" stroke-width="2.4"/><line x1="56" y1="20" x2="124" y2="20" stroke="#15803d" stroke-width="1.8" stroke-dasharray="4 2"/><circle cx="90" cy="20" r="4" fill="#15803d"/><text x="90" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">f\' 由＋變－ ⇒ 局部極大</text></svg>'
      },
      right: {
        label: 'f\'(c) = 0 但「沒變號」→ 反曲點', tag: '如 y = x³ 在 x = 0', unitId: 227, term: '反曲點',
        desc: '在 x = 0 處切線水平，但左右斜率都 ≥ 0 持續上升，沒有極值而是反曲點！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><path d="M30 46 C70 46, 75 26, 90 26 C105 26, 110 6, 150 6" fill="none" stroke="#c86b0d" stroke-width="2.4"/><line x1="60" y1="26" x2="120" y2="26" stroke="#c73e3a" stroke-width="1.6" stroke-dasharray="4 2"/><circle cx="90" cy="26" r="4" fill="#c73e3a"/><text x="90" y="53" text-anchor="middle" font-size="10" font-weight="700" fill="#c73e3a">y = x³：f\'(0)=0 卻無極值！</text></svg>'
      },
      mantra: 'f\'(c)=0 只是候選人！要看 f\' 變號才是極值；看 f\'\' 變號才是反曲點！',
      misconception: '誤以為只要 f\'(c)=0 就必為極值，忽略了如 f(x)=x³ 在 x=0 處 f\'(0)=0 卻無極值'
    },
    {
      id: 'sh_int_area', band: 'g12', gradeLabel: '高三',
      title: '定積分（有號面積）vs 曲線真實面積',
      left: {
        label: '定積分 ∫ f(x)dx（可正可負）', tag: 'x 軸下方算負值', unitId: 228, term: '定積分',
        desc: '曲線在 x 軸上方貢獻正值、下方貢獻負值，直接相積會彼此抵銷！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="16" y1="26" x2="164" y2="26" stroke="#475569" stroke-width="1.5"/><path d="M26 26 Q58 4 90 26 Z" fill="#bfdbfe"/><path d="M90 26 Q122 48 154 26 Z" fill="#fecaca"/><text x="58" y="21" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">+A</text><text x="122" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">-B</text><text x="90" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">直接定積分 ＝ A − B</text></svg>'
      },
      right: {
        label: '圍成面積 ＝ ∫ |f(x)|dx（必 ≥ 0）', tag: '先找交點分段取正！', unitId: 229, term: '定積分面積',
        desc: '求面積務必先解 f(x)=0 切開區間，把 x 軸下方那段加上負號轉正再相加！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="16" y1="26" x2="164" y2="26" stroke="#475569" stroke-width="1.5"/><path d="M26 26 Q58 4 90 26 Z" fill="#bbf7d0"/><path d="M90 26 Q122 48 154 26 Z" fill="#bbf7d0"/><text x="58" y="21" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">+A</text><text x="122" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">+B</text><text x="90" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">真實面積 ＝ A ＋ B</text></svg>'
      },
      mantra: '問「定積分」照正負相消；問「面積」一定要先找交點、上減下或加絕對值！',
      misconception: '求曲線與 x 軸所圍面積時，若未針對 x 軸下方區間加負號，會與上方區域正負相消'
    },
    {
      id: 'sh_ellipse_hyperbola', band: 'g12', gradeLabel: '高三',
      title: '橢圓（a²=b²+c²）vs 雙曲線（c²=a²+b²）',
      left: {
        label: '橢圓：x²/a² + y²/b² = 1', tag: 'a 最大・看誰分母大', unitId: 233, term: '橢圓',
        desc: '焦點在內部，所以 a > c（a² = b² + c²）；長軸方向看分母誰比較大！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><ellipse cx="90" cy="24" rx="52" ry="18" fill="#e0f3f8" stroke="#0e7490" stroke-width="2"/><circle cx="56" cy="24" r="3" fill="#c86b0d"/><circle cx="124" cy="24" r="3" fill="#c86b0d"/><text x="90" y="28" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0a5a70">a² = b² + c²</text><text x="90" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e7490">PF₁ + PF₂ = 2a（焦點在內）</text></svg>'
      },
      right: {
        label: '雙曲線：x²/a² - y²/b² = 1', tag: 'c 最大・看誰前面為正', unitId: 234, term: '雙曲線',
        desc: '焦點在兩支外側，所以 c > a（c² = a² + b²）；開口方向看正號項，不看分母大小！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><path d="M56 8 Q74 24 56 40" fill="none" stroke="#3b4cc0" stroke-width="2.2"/><path d="M124 8 Q106 24 124 40" fill="none" stroke="#3b4cc0" stroke-width="2.2"/><circle cx="42" cy="24" r="3" fill="#c73e3a"/><circle cx="138" cy="24" r="3" fill="#c73e3a"/><text x="90" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="#2d3b9e">c²=a²+b²</text><text x="90" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b4cc0">|PF₁ - PF₂| = 2a（焦點在外）</text></svg>'
      },
      mantra: '橢圓「加號、a 最大、比大小」；雙曲線「減號、c 最大、看正負」！',
      misconception: '常將橢圓的 a²=b²+c² 與雙曲線的 c²=a²+b² 搞混，或誤以分母大小判斷雙曲線開口方向'
    },
    {
      id: 'sh_var_sd_scale', band: 'g12', gradeLabel: '高三',
      title: '線性變換：標準差 |a|σ vs 變異數 a²Var',
      left: {
        label: '標準差 σ(aX+b) = |a|σ(X)', tag: '只乘 |a|・平移 b 無感', unitId: 207, term: '標準差',
        desc: '全班分數乘以 0.8 再加 15 分，標準差只變 0.8 倍，加 15 分完全不影響離散度！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="14" y="8" width="152" height="24" rx="6" fill="#eaeefc" stroke="#3b4cc0" stroke-width="1.6"/><text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2d3b9e">σ(aX + b) ＝ |a| · σ(X)</text><text x="90" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#3b4cc0">加常數 b 不改標準差（記得加絕對值）</text></svg>'
      },
      right: {
        label: '變異數 Var(aX+b) = a²Var(X)', tag: 'a 要平方！常數 b 消失', unitId: 235, term: '隨機變數',
        desc: '期望值 E(aX+b) = aE(X)+b 照著走，但變異數是平方單位，倍率一定要乘 a²！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="14" y="8" width="152" height="24" rx="6" fill="#fef1e1" stroke="#c86b0d" stroke-width="1.6"/><text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a5008">Var(aX + b) ＝ a² · Var(X)</text><text x="90" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#c86b0d">注意是 a² 倍，不是 a 倍！</text></svg>'
      },
      mantra: '期望值「跟乘又跟加」；標準差「只乘 |a| 不理加」；變異數「要乘 a² 不理加」！',
      misconception: '計算 Var(aX+b) 常忘記把係數 a 平方，或誤把常數 b 加進標準差與變異數裡'
    }
  ];

  // 34 High School GSAT / AST Exam Traps for Section 7 Auto Sentence Highlighter
  const SH_TRAPS = [
    { phrase: '算幾不等式', unitId: 200, twinId: 'sh_amgm_cond', note: '大考陷阱：需「一正、二定、三相等」，必驗等號 a = b！' },
    { phrase: '等號成立', unitId: 200, twinId: 'sh_amgm_cond', note: '極值關鍵：算幾等號成立於 a=b；柯西等號成立於兩向量平行！' },
    { phrase: 'log', unitId: 201, twinId: 'sh_log_rules', note: '對數陷阱：真數必 > 0、底數 > 0 且 ≠ 1，log(a+b) 不可拆！' },
    { phrase: '對數不等式', unitId: 214, twinId: 'sh_log_rules', note: '高頻陷阱：底數 0 < a < 1 時去對數必變號，且要檢查真數 > 0！' },
    { phrase: '斜率', unitId: 202, twinId: null, note: '重點詞：鉛直線無斜率；兩線垂直時 m₁·m₂ = -1！' },
    { phrase: '餘式定理', unitId: 204, twinId: null, note: '陷阱詞：餘式次數必嚴格小於除式次數（除式二次則餘式設 ax+b）！' },
    { phrase: '三次函數', unitId: 205, twinId: null, note: '重點詞：配立方看對稱中心 (h, k)，a·p < 0 才有波峰波谷！' },
    { phrase: '數學歸納法', unitId: 206, twinId: null, note: '證明必檢：第一步 n=1 與第二步假設 n=k 推 n=k+1 缺一不可！' },
    { phrase: '標準差', unitId: 207, twinId: 'sh_var_sd_scale', note: '統計陷阱：全體同加常數 b 時平均數加 b，但標準差完全不變！' },
    { phrase: '相關係數', unitId: 207, twinId: null, note: '陷阱詞：r = 0 只代表無「線性」相關，仍可能有拋物線等曲線關係！' },
    { phrase: '排列', unitId: 208, twinId: 'sh_perm_comb', note: '易混詞：講究順序用 P(n,k)，與不計順序的組合 C(n,k) 不同！' },
    { phrase: '組合', unitId: 208, twinId: 'sh_perm_comb', note: '易混詞：不計順序用 C(n,k)，相同物分配則用重複組合 H！' },
    { phrase: '條件機率', unitId: 209, twinId: 'sh_mutually_indep', note: '高頻陷阱：P(B|A) 與 P(A|B) 不同，分母是已知條件事件！' },
    { phrase: '貝氏定理', unitId: 209, twinId: null, note: '大考重點：用樹狀圖列出所有導致該結果的分支，再求目標分支佔比！' },
    { phrase: '正弦定理', unitId: 211, twinId: 'sh_sin_cos_law', note: '陷阱詞：a/sinA = 2R 是外接圓「直徑」不是半徑 R！' },
    { phrase: '餘弦定理', unitId: 211, twinId: 'sh_sin_cos_law', note: '重點詞：已知 SAS 或 SSS 優先套用 c² = a²+b²-2ab cosC！' },
    { phrase: '弧度', unitId: 212, twinId: null, note: '單位陷阱：套扇形弧長 s=rθ 與面積 ½r²θ 時，θ 必用弧度制！' },
    { phrase: '三角函數疊合', unitId: 213, twinId: null, note: '陷阱詞：若題目限制角度範圍，極值不一定能取到 ±√(a²+b²)！' },
    { phrase: '疊合', unitId: 213, twinId: null, note: '重點詞：a sinθ + b cosθ = √(a²+b²) sin(θ+φ)，有範圍時要畫單位圓！' },
    { phrase: '向量內積', unitId: 215, twinId: 'sh_dot_cross', note: '易混詞：內積是純量且起點要對齊（頭尾相接會差負號）！' },
    { phrase: '正射影', unitId: 216, twinId: 'sh_proj_len', note: '易混詞：正射影是向量 [(a·b)/|b|²]b；正射影長才是純量 |a·b|/|b|！' },
    { phrase: '柯西不等式', unitId: 216, twinId: 'sh_amgm_cond', note: '重點詞：等號成立條件為兩向量平行（對應分量成比例）！' },
    { phrase: '外積', unitId: 219, twinId: 'sh_dot_cross', note: '空間限定：結果是同時垂直兩者的法向量，且 a×b = -(b×a)！' },
    { phrase: '歪斜線', unitId: 220, twinId: 'sh_skew_parallel', note: '空間陷阱：兩直線不相交不代表平行，也可能是歪斜線！' },
    { phrase: '轉移矩陣', unitId: 221, twinId: null, note: '重點詞：每「行（直行）」元素皆非負且總和等於 1！' },
    { phrase: '獨立事件', unitId: 223, twinId: 'sh_mutually_indep', note: '大考必考：獨立是 P(A∩B)=P(A)P(B)，與互斥（交集為空）完全不同！' },
    { phrase: '互斥事件', unitId: 223, twinId: 'sh_mutually_indep', note: '大考必考：兩正機率事件若互斥，則必然「不獨立」！' },
    { phrase: '無窮等比級數', unitId: 224, twinId: null, note: '收斂陷阱：必須滿足 |r| < 1（不含 r = 1）才能套 S = a₁/(1-r)！' },
    { phrase: '導數', unitId: 226, twinId: 'sh_crit_inflect', note: '幾何意義：曲線在該點的切線斜率；連續不一定可微（尖點不可微）！' },
    { phrase: '反曲點', unitId: 227, twinId: 'sh_crit_inflect', note: '陷阱詞：f\'(c)=0 不一定是極值，f\'\'(x) 左右變號才是反曲點！' },
    { phrase: '定積分面積', unitId: 229, twinId: 'sh_int_area', note: '大考陷阱：x 軸下方定積分為負值，求面積務必分段加絕對值！' },
    { phrase: '勘根定理', unitId: 231, twinId: null, note: '邏輯陷阱：f(a)f(b) < 0 必有實根，但 f(a)f(b) > 0 不能說沒實根！' },
    { phrase: '橢圓', unitId: 233, twinId: 'sh_ellipse_hyperbola', note: '易混詞：橢圓是「a 最大（a²=b²+c²）」，長軸方向看分母誰大！' },
    { phrase: '雙曲線', unitId: 234, twinId: 'sh_ellipse_hyperbola', note: '易混詞：雙曲線是「c 最大（c²=a²+b²）」，開口方向看正號項！' }
  ];

  // Taiwan 108 Curriculum Exam Track Mapping per Unit (mathA / mathB / mathJia / mathYi)
  const ALL_TRACKS = ['mathA', 'mathB', 'mathJia', 'mathYi'];
  const SH_UNIT_TRACKS = {
    200: ALL_TRACKS, 201: ALL_TRACKS, 202: ALL_TRACKS, 203: ALL_TRACKS,
    204: ALL_TRACKS, 205: ALL_TRACKS, 206: ALL_TRACKS, 207: ALL_TRACKS,
    208: ALL_TRACKS, 209: ALL_TRACKS, 210: ALL_TRACKS, 211: ALL_TRACKS,
    212: ['mathA', 'mathB', 'mathJia'],
    213: ['mathA', 'mathJia'],
    214: ALL_TRACKS,
    215: ALL_TRACKS,
    216: ['mathA', 'mathJia', 'mathYi'],
    217: ['mathA', 'mathJia', 'mathYi'],
    218: ['mathA', 'mathB', 'mathJia'],
    219: ['mathA', 'mathJia'],
    220: ['mathA', 'mathJia'],
    221: ALL_TRACKS,
    222: ['mathA', 'mathJia'],
    223: ALL_TRACKS,
    224: ['mathJia', 'mathYi'],
    225: ['mathJia', 'mathYi'],
    226: ['mathJia', 'mathYi'],
    227: ['mathJia', 'mathYi'],
    228: ['mathJia', 'mathYi'],
    229: ['mathJia', 'mathYi'],
    230: ['mathJia'],
    231: ['mathJia', 'mathYi'],
    232: ['mathJia'],
    233: ['mathJia'],
    234: ['mathJia'],
    235: ['mathJia', 'mathYi'],
  };
  SH_UNITS.forEach((u) => {
    u.tracks = SH_UNIT_TRACKS[u.id] || ALL_TRACKS;
  });

  // 8 Cross-Chapter High School Math Problem-Solving Decision Trees (破題決策樹)
  const SH_STRATEGY_TREES = [
    {
      id: 'tree_extrema',
      category: 'extrema',
      categoryLabel: '極值問題',
      title: '看到「求最大值／最小值（極值）」→ 5 路破題分流',
      trigger: '題目關鍵詞：最大值、最小值、極大值、極小值、最高利潤、最短距離',
      tracks: ALL_TRACKS,
      branches: [
        { cond: '二次函數（開口拋物線）', method: '配方法求頂點 (h, k)', formula: 'y = a(x-h)² + k', trap: '有限制範圍時，頂點若不在區間內必改代端點！', unitId: 130 },
        { cond: '兩正數「和」與「積」互求', method: '算幾不等式', formula: '(a+b)/2 ≥ √(ab)', trap: '一正、二定、三相等（必驗 a = b 可成立！）', unitId: 200 },
        { cond: '「平方和」配「一次式」', method: '柯西不等式', formula: '(a₁²+a₂²)(b₁²+b₂²) ≥ (a₁b₁+a₂b₂)²', trap: '等號成立條件為兩向量平行（成比例）', unitId: 216 },
        { cond: '同角 a sinθ + b cosθ', method: '三角函數疊合', formula: '√(a²+b²) sin(θ+φ)', trap: '若限制 θ 區間，必畫單位圓檢驗邊界！', unitId: 213 },
        { cond: '三次以上高次函數（數甲／數乙）', method: '一階導數 f\'(x) = 0', formula: '臨界點 ＋ 閉區間兩端點比大小', trap: 'f\'(c)=0 不一定是極值（如 x³ 在 0 是反曲點）', unitId: 227 }
      ]
    },
    {
      id: 'tree_triangle_area',
      category: 'geometry',
      categoryLabel: '幾何與空間',
      title: '看到「解三角形／求長度與面積」→ 4 路破題分流',
      trigger: '題目關鍵詞：外接圓半徑 R、兩邊夾角、三邊長、三角形面積、平行四邊形面積',
      tracks: ALL_TRACKS,
      branches: [
        { cond: '已知兩邊一夾角（SAS）或三邊（SSS）', method: '餘弦定理', formula: 'c² = a² + b² - 2ab cosC', trap: '已知三邊求角記得移項 cosC = (a²+b²-c²)/2ab', unitId: 211 },
        { cond: '已知兩角一邊或出現外接圓半徑 R', method: '正弦定理', formula: 'a/sinA = b/sinB = c/sinC = 2R', trap: '常漏乘 2（是直徑 2R 不是 R）；SSA 留意兩解！', unitId: 211 },
        { cond: '平面坐標三頂點或兩平面向量', method: '二階行列式面積公式', formula: '△ = ½ |ad - bc|', trap: '行列式有正負號，求面積必加絕對值並乘 ½', unitId: 217 },
        { cond: '空間三頂點或兩空間向量（數A／數甲）', method: '空間向量外積', formula: '△ = ½ |a × b|', trap: '向量須先共用同一起點（如 AB × AC）', unitId: 219 }
      ]
    },
    {
      id: 'tree_space',
      category: 'geometry',
      categoryLabel: '幾何與空間',
      title: '看到「空間距離／夾角／交點／歪斜線」→ 4 路破題分流',
      trigger: '題目關鍵詞：點到平面、點到空間直線、兩面角、垂足、歪斜線、投影點',
      tracks: ['mathA', 'mathJia'],
      branches: [
        { cond: '點到平面距離', method: '點到平面距離公式', formula: 'd = |ax₀+by₀+cz₀-d| / √(a²+b²+c²)', trap: '平面方程式常數項移到同一側再代入！', unitId: 219 },
        { cond: '點到空間直線距離／求垂足', method: '設直線參數式 P(t)', formula: 'P(t) 滿足 向量QP · 方向向量v = 0', trap: '參數式是空間直線最萬用的鑰匙，解出 t 即得垂足', unitId: 220 },
        { cond: '求兩平面夾角（兩面角）', method: '兩法向量內積求夾角', formula: 'cosθ = (n₁·n₂) / (|n₁||n₂|)', trap: '兩平面有銳角與鈍角兩組夾角（互補），依題意取捨', unitId: 219 },
        { cond: '判斷空間兩直線關係', method: '比對方向向量＋解參數聯立', formula: '不成比例且聯立無解 ⇒ 歪斜線', trap: '空間中不相交不一定平行，必須先排除歪斜線！', unitId: 220 }
      ]
    },
    {
      id: 'tree_roots',
      category: 'algebra',
      categoryLabel: '代數與微積分',
      title: '看到「求實根個數／餘式／因式分解」→ 4 路破題分流',
      trigger: '題目關鍵詞：幾個實根、重根、無實數解、除以某式的餘式、在區間 (a,b) 有根',
      tracks: ALL_TRACKS,
      branches: [
        { cond: '一元二次方程式判根', method: '判別式 D = b² - 4ac', formula: 'D > 0 兩異根；D = 0 重根；D < 0 無實根', trap: '係數含未知數時別忘檢查最高次項係數 ≠ 0', unitId: 117 },
        { cond: '多項式除以一次／二次式求餘式', method: '餘式定理與除法原理', formula: 'f(x) = (x-a)(x-b)Q(x) + (rx + s)', trap: '除式為二次時，餘式須設一次式 rx + s！', unitId: 204 },
        { cond: '判斷區間 (a, b) 內有無實根', method: '勘根定理（中間值定理）', formula: 'f(a)·f(b) < 0 ⇒ 必有奇數個實根', trap: 'f(a)·f(b) > 0 可能有偶數個實根（不能斷言無根！）', unitId: 231 },
        { cond: '三次以上方程式實根個數', method: '移項作圖＋微分找波峰波谷', formula: 'f(x) = k ⇔ 曲線與水平線交點數', trap: '先算極大值與極小值高度，再比較水平線 k 的位置', unitId: 227 }
      ]
    },
    {
      id: 'tree_counting',
      category: 'prob',
      categoryLabel: '機率與矩陣',
      title: '看到「排列組合／分球／條件機率」→ 4 路破題分流',
      trigger: '題目關鍵詞：選法、排法、分給不同人、相同球、已知發生求機率、獨立／互斥',
      tracks: ALL_TRACKS,
      branches: [
        { cond: '不同物選出後「有順序差」', method: '排列 P(n, k) 或先選再排', formula: 'P(n, k) = C(n, k) × k!', trap: '問自己「甲乙互換算不算不同結果」再決定 P 或 C', unitId: 208 },
        { cond: '不同物選出「無順序差」', method: '組合 C(n, k)', formula: 'C(n, k) = n! / [k!(n-k)!]', trap: '平分成人數相同的 k 堆，務必除以 k! 去重！', unitId: 208 },
        { cond: '「相同物」分給不同人／非負整數解', method: '重複組合 H(n, k)', formula: 'H(n, k) = C(n+k-1, k)', trap: '若每人「至少 1 個」，先每人發 1 個再套 H！', unitId: 208 },
        { cond: '已知結果反推原因（如快篩陽性）', method: '條件機率與貝氏樹狀圖', formula: 'P(A|B) = P(A∩B) / P(B)', trap: '分母是所有導致 B 的分支總和；互斥 ≠ 獨立！', unitId: 209 }
      ]
    },
    {
      id: 'tree_conics',
      category: 'geometry',
      categoryLabel: '幾何與空間',
      title: '看到「圓／拋物線／橢圓／雙曲線」→ 4 路破題分流',
      trigger: '題目關鍵詞：焦點、準線、正焦弦、長軸短軸、漸近線、相切弦長',
      tracks: ['mathA', 'mathB', 'mathJia'],
      branches: [
        { cond: '圓與直線交點、切線或弦長', method: '圓心距 d 與半徑 r 比大小', formula: '弦長 = 2√(r² - d²)', trap: '過圓外一點必有 2 條切線（小心漏掉鉛直切線！）', unitId: 203 },
        { cond: '到定點 F 與定直線 L 等距', method: '拋物線標準式（一次項定開口）', formula: 'y² = 4cx，正焦弦長 |4c|', trap: '4c 是正焦弦長、|c| 才是焦距！', unitId: 232 },
        { cond: '到兩焦點距離「和」固定（2a）', method: '橢圓標準式（分母大定長軸）', formula: 'x²/a² + y²/b² = 1，a² = b² + c²', trap: '橢圓焦點在內 ⇒ a 最大！且需滿足 2a > 2c', unitId: 233 },
        { cond: '到兩焦點距離「差」固定（2a）', method: '雙曲線標準式（正號項定開口）', formula: 'x²/a² - y²/b² = 1，c² = a² + b²', trap: '雙曲線焦點在外 ⇒ c 最大！看正負不看分母大小', unitId: 234 }
      ]
    },
    {
      id: 'tree_calculus',
      category: 'algebra',
      categoryLabel: '代數與微積分',
      title: '看到「極限／切線／反曲點／曲邊面積」→ 4 路破題分流',
      trigger: '題目關鍵詞：無窮等比、切線方程式、遞增遞減、反曲點、所圍面積、旋轉體',
      tracks: ['mathJia', 'mathYi'],
      branches: [
        { cond: '無窮等比級數求和', method: '檢驗公比收斂區間', formula: 'S = a₁ / (1 - r)（限 |r| < 1）', trap: 'r = 1 時數列收斂但級數發散，必先檢查 |r| < 1！', unitId: 224 },
        { cond: '求曲線某點切線或過外點切線', method: '導數斜率 f\'(t) ＋ 點斜式', formula: 'y - f(t) = f\'(t)(x - t)', trap: '題目若給「曲線外」一點，必先設切點 (t, f(t))！', unitId: 226 },
        { cond: '求凹凸區間與反曲點', method: '二階導數 f\'\'(x) 正負表', formula: 'f\'\' > 0 凹向上；f\'\' 變號 ⇒ 反曲點', trap: '不只算 f\'\'(c)=0，還要確認左右真的變號！', unitId: 227 },
        { cond: '求曲線與 x 軸或兩曲線圍成「面積」', method: '先解交點，分段定積分', formula: '面積 = ∫(上曲線 - 下曲線)dx', trap: 'x 軸下方定積分為負值，切勿直接從頭積到尾抵銷！', unitId: 229 }
      ]
    },
    {
      id: 'tree_matrix_seq',
      category: 'prob',
      categoryLabel: '機率與矩陣',
      title: '看到「遞迴數列／轉移矩陣／線性變換」→ 3 路破題分流',
      trigger: '題目關鍵詞：aₙ₊₁ 與 aₙ、數學歸納法、長期市佔率、穩定狀態、旋轉鏡射面積',
      tracks: ALL_TRACKS,
      branches: [
        { cond: '遞迴關係求一般項或證明通式', method: '列前 4 項找規律 ＋ 數學歸納法', formula: '基底 n=1 ＋ 假設 n=k 推 n=k+1', trap: '歸納法第二步務必明確代入 n=k 的假設！', unitId: 206 },
        { cond: '多期比例流轉求長期穩定態', method: '馬可夫轉移矩陣解 AX = X', formula: '每直行元素 ≥ 0 且總和 = 1', trap: '記得補上狀態總和 x + y = 1 才能解出唯一穩定態！', unitId: 221 },
        { cond: '二階矩陣旋轉／鏡射／伸縮與面積', method: '線性變換矩陣與行列式倍率', formula: '新面積 = |det(A)| × 原面積', trap: '先 A 後 B 的合成矩陣是 BA（由右往左乘向量）！', unitId: 222 }
      ]
    }
  ];

  // Expose dedicated Senior High globals
  window.SH_MATH_WORDS_INDEX = SH_UNITS;
  window.SH_MATH_WORDS_TWINS = SH_TWINS;
  window.SH_MATH_WORDS_TRAPS = SH_TRAPS;
  window.SH_MATH_STRATEGY_TREES = SH_STRATEGY_TREES;

  // Merge unified 7–12 Grade Spiral Ladder + Collections (SH 200–235 first, then JH 100–135)
  const jhUnits = Array.isArray(window.JH_MATH_WORDS_INDEX) ? window.JH_MATH_WORDS_INDEX : [];
  const unifiedMap = new Map();
  jhUnits.forEach((u) => unifiedMap.set(u.id, u));
  SH_UNITS.forEach((u) => unifiedMap.set(u.id, u));
  window.ALL_MATH_WORDS_INDEX = [...SH_UNITS, ...jhUnits];
  window.getMathUnitById = function (id) {
    return unifiedMap.get(Number(id)) || null;
  };

  // Build 7–12 Cross-Stage Spiral Prerequisite Ladder (bidirectionally linking JH 100–135 <-> SH 200–235)
  const mergedLadder = {};
  const baseLadder = window.MATH_WORDS_LADDER || {};
  Object.keys(baseLadder).forEach((k) => {
    const numK = Number(k);
    if (numK < 100) return;
    const entry = baseLadder[k];
    mergedLadder[numK] = {
      prereqs: Array.isArray(entry.prereqs) ? entry.prereqs.filter((pid) => pid >= 100) : [],
      next: Array.isArray(entry.next) ? entry.next.filter((nid) => nid >= 100) : [],
    };
  });
  SH_UNITS.forEach((u) => {
    mergedLadder[u.id] = {
      prereqs: (u.prereqs || []).filter((pid) => pid >= 100),
      next: (u.next || []).filter((nid) => nid >= 100),
    };
    // Back-link Junior High prerequisites -> Senior High next challenges
    (u.prereqs || []).forEach((pid) => {
      if (pid >= 100 && pid < 200 && mergedLadder[pid] && !mergedLadder[pid].next.includes(u.id)) {
        mergedLadder[pid].next.push(u.id);
      }
    });
  });
  window.MATH_WORDS_LADDER = mergedLadder;

  // Prepend Senior High Twins & Traps so High School appears first while preserving all Junior High entries
  const jhTwins = Array.isArray(window.JH_MATH_WORDS_TWINS) ? window.JH_MATH_WORDS_TWINS : [];
  window.MATH_WORDS_TWINS = [...SH_TWINS, ...jhTwins];

  const jhTraps = Array.isArray(window.JH_MATH_WORDS_TRAPS) ? window.JH_MATH_WORDS_TRAPS : [];
  window.MATH_WORDS_TRAPS = [...SH_TRAPS, ...jhTraps];
})();
