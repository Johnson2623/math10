/* ==========================================================================
   國中數學概念圖解索引 — Junior High 7–9 Grade 36-Unit Index,
   1–9 Cross-Stage Spiral Prerequisite Ladder, 12 JH Twin-Word Comparisons,
   and 30+ Junior High CAP Exam Sentence Traps
   Unit IDs: 100–135 (zero collision with Elementary 0–71)
   ========================================================================== */
(function () {
  'use strict';

  const JH_UNITS = [
    // ======================== 國一（七年級：100–111） ========================
    {
      id: 100, grade: 7, title: '正負數與數線',
      summary: '數線往右變大、往左變小，正負數代表相反方向的量',
      misconception: '負數數字越大其實值越小（例如 -5 < -2）',
      example: '在數線上比較 -5 與 -2 的大小',
      keywords: ['正負數', '負數', '數線', '原點', '單位長', '正數', '相反方向', '負整數', '同號數', '異號數', '加減法'],
      prereqs: [1, 4, 5], next: [101, 104, 105]
    },
    {
      id: 101, grade: 7, title: '絕對值與距離',
      summary: '絕對值表示數線上某點到原點的距離，恆大於等於 0',
      misconception: '絕對值內可正可負，但去掉絕對值後絕不可能是負數；|a-b| 是兩點距離',
      example: '|x - 3| = 5 表示 x 到 3 的距離是 5',
      keywords: ['絕對值', '相反數', '距離', '中點', '|x|', '非負數', '原點距離'],
      prereqs: [100], next: [105, 107]
    },
    {
      id: 102, grade: 7, title: '指數律與科學記號',
      summary: '底數相同相乘指數相加；科學記號寫成 a×10^n（1 ≤ a < 10）',
      misconception: '(-3)² = 9 與 -3² = -9 不同；科學記號前項 a 不能 ≥10 或 <1',
      example: '0.00045 = 4.5 × 10⁻⁴；(-3)² vs -3²',
      keywords: ['指數律', '科學記號', '次方', '乘方', '底數', '指數', '負指數', '零次方', '(-3)²', '-3²', '10的次方'],
      prereqs: [14, 32, 38], next: [103, 113]
    },
    {
      id: 103, grade: 7, title: '質因數分解與標準分解式',
      summary: '把合數拆成質數的連乘積，用標準分解式秒求最大公因數與最小公倍數',
      misconception: '1 不是質數也不是合數；求最大公因數取共同質因數「較小」次方，最小公倍數取全部「較大」次方',
      example: '36 = 2² × 3²，48 = 2⁴ × 3',
      keywords: ['標準分解式', '質因數分解', '短除法', '互質', '公因數', '公倍數', '最大公因數', '最小公倍數', '質數', '合數'],
      prereqs: [45, 57, 58], next: [116]
    },
    {
      id: 104, grade: 7, title: '一元一次方程式（等量公理）',
      summary: '把等號想像成天平，左右同加減乘除同一非零數仍保持平衡',
      misconception: '移項不是憑空變號，而是等號兩邊同加或同減；去分母時常數項也要同乘',
      example: '3x + 5 = 20 → 3x = 15 → x = 5',
      keywords: ['一元一次方程式', '等量公理', '移項', '解方程式', '未知數', '列式', '驗算', '同乘分母', '倒數'],
      prereqs: [6, 13, 33], next: [105, 106, 117]
    },
    {
      id: 105, grade: 7, title: '一元一次不等式與數線',
      summary: '用空心／實心圓點在數線表示範圍；兩邊同乘除負數時不等號必反轉',
      misconception: '「至少／不小於」是 ≥（實心），「超過／大於」是 >（空心）；乘除負數常忘記變號',
      example: '-2x ≤ 6 → 兩邊同除以 -2 得 x ≥ -3',
      keywords: ['不等式', '一元一次不等式', '變號', '空心', '實心', '至少', '超過', '未滿', '不超過', '不小於', '不大於', '範圍'],
      prereqs: [100, 104], next: [108, 130]
    },
    {
      id: 106, grade: 7, title: '二元一次聯立方程式',
      summary: '兩個條件、兩個未知數，利用代入消去法或加減消去法消掉一個未知數',
      misconception: '加減消去時整條方程式每一項都要同乘倍率，且兩式相減時注意負負得正',
      example: 'x + y = 18 且 45x + 35y = 710',
      keywords: ['二元一次', '聯立方程式', '代入消去法', '加減消去法', '消去', '聯立解', '二元一次聯立'],
      prereqs: [70, 104], next: [108, 117]
    },
    {
      id: 107, grade: 7, title: '直角坐標平面與象限',
      summary: '橫軸為 x 軸、縱軸為 y 軸，(x, y) 的正負號決定所在象限',
      misconception: '座標順序固定「先 x 後 y」；落在 x 軸或 y 軸上的點不屬於任何象限',
      example: '點 (-3, 4) 在第二象限，到 x 軸距離為 4',
      keywords: ['直角坐標', '坐標平面', '象限', '第一象限', '第二象限', '第三象限', '第四象限', 'x軸', 'y軸', '數對', '平移'],
      prereqs: [100, 101], next: [108, 120, 129]
    },
    {
      id: 108, grade: 7, title: '二元一次方程式圖形',
      summary: 'ax + by = c 在坐標平面是一條直線，兩直線交點即為聯立方程式的解',
      misconception: '平行兩直線無交點（無解）；重合有無限多解；x = k 是鉛直線、y = k 是水平線',
      example: 'y = 2x - 1 與 y = -x + 5 交於 (2, 3)',
      keywords: ['直線方程式', '交點', '截距', '鉛直線', '水平線', '二元一次方程式圖形', '斜直線', '平行無解'],
      prereqs: [106, 107], next: [120, 129]
    },
    {
      id: 109, grade: 7, title: '比例式與連比',
      summary: 'a : b = c : d 可用內項積＝外項積（ad = bc），連比需把共同項化為最小公倍數',
      misconception: 'a : b = 2 : 3 只代表比例關係，應設 a = 2r、b = 3r，不可直接當成 a = 2、b = 3',
      example: 'x : y = 2 : 3 且 y : z = 4 : 5 → x : y : z = 8 : 12 : 15',
      keywords: ['比例式', '連比', '內項積', '外項積', '設r', '比與比例', '最簡整數比'],
      prereqs: [58, 62], next: [110, 124, 125]
    },
    {
      id: 110, grade: 7, title: '正比與反比',
      summary: '正比是 y = kx（商固定、過原點直線）；反比是 xy = k（積固定、雙曲線）',
      misconception: '「x 增加 y 也增加」不一定是正比（例如 y = x + 5 不過原點）；「x 增 y 減」也不一定是反比',
      example: '固定路程 120 km，速率與時間成反比（vt = 120）',
      keywords: ['正比', '反比', '成正比', '成反比', 'y=kx', 'xy=k', '比例常數', '雙曲線'],
      prereqs: [63, 65, 109], next: [120, 124]
    },
    {
      id: 111, grade: 7, title: '三視圖與線對稱圖形',
      summary: '從前視、上視、右視三個方向還原立體積木；線對稱軸垂直平分對應點連線',
      misconception: '畫視圖只看該方向的輪廓格數，不可把深度重疊算兩次；平行四邊形一般不是線對稱圖形',
      example: '由前視圖與上視圖判斷最少／最多需要幾個小正方體',
      keywords: ['三視圖', '前視圖', '上視圖', '右視圖', '線對稱', '對稱軸', '垂直平分線', '中垂線'],
      prereqs: [42, 55], next: [123, 131]
    },

    // ======================== 國二（八年級：112–123） ========================
    {
      id: 112, grade: 8, title: '乘法公式（面積拼塊）',
      summary: '(a+b)² = a²+2ab+b²、(a-b)² = a²-2ab+b²、(a+b)(a-b) = a²-b²',
      misconception: '(a+b)² 絕不等於 a²+b²，一定有中間項 +2ab；(a-b)² 尾項是 +b² 不是 -b²',
      example: '用正方形四塊面積拼圖看懂 (a+b)² = a² + 2ab + b²',
      keywords: ['乘法公式', '和的平方', '差的平方', '平方差', '(a+b)²', '(a-b)²', 'a²-b²', '展開'],
      prereqs: [34, 41], next: [113, 116, 117]
    },
    {
      id: 113, grade: 8, title: '多項式四則與降冪排列',
      summary: '同次方項才能合併加減；多項式除法需依降冪排列、缺項補 0',
      misconception: 'x 在分母或絕對值／根號內都不是多項式；除法遇到缺項沒補 0 最容易對錯位',
      example: '(2x² + 3x - 5) ÷ (x - 1) 商與餘式',
      keywords: ['多項式', '降冪', '升冪', '同類項', '係數', '常數項', '缺項補0', '商式', '餘式', '分離係數'],
      prereqs: [102, 112], next: [116, 117]
    },
    {
      id: 114, grade: 8, title: '平方根與十分逼近法',
      summary: '正數 a 有兩個平方根 ±√a；根號 √a 專指正的算術平方根',
      misconception: '「9 的平方根」是 ±3，但「√9」只等於 +3；√(a+b) 絕不等於 √a + √b',
      example: '用夾擠法估計 √10 介於 3.1 與 3.2 之間',
      keywords: ['平方根', '根號', '算術平方根', '十分逼近法', '有理化', '最簡根式', '同類方根', '√'],
      prereqs: [41, 102], next: [115, 117]
    },
    {
      id: 115, grade: 8, title: '畢氏定理（商高定理）',
      summary: '直角三角形兩股平方和等於斜邊平方：a² + b² = c²',
      misconception: '必須先確認哪條是「斜邊」（對著 90° 的最長邊），不可無腦把已知兩邊直接平方相加',
      example: '常見畢氏數 (3,4,5)、(5,12,13)、(8,15,17) 與坐標兩點距離',
      keywords: ['畢氏定理', '商高定理', '勾股定理', '斜邊', '股', '直角三角形', '兩點距離', 'a²+b²=c²'],
      prereqs: [41, 52, 114], next: [125, 126]
    },
    {
      id: 116, grade: 8, title: '因式分解（十字交乘法）',
      summary: '把多項式拆回多個因式相乘：先提公因式，再套乘法公式或十字交乘',
      misconception: '展開與因式分解方向相反；十字交乘要同時檢查「頭尾乘積」與「交叉相加＝中間項」',
      example: 'x² + 5x + 6 = (x + 2)(x + 3)',
      keywords: ['因式分解', '十字交乘', '十字交乘法', '提公因式', '公因式', '分組分解', '因式'],
      prereqs: [103, 112, 113], next: [117]
    },
    {
      id: 117, grade: 8, title: '一元二次方程式（配方法與判別式）',
      summary: 'ax²+bx+c=0 可用因式分解、配方法或公式解；判別式 D = b²-4ac 決定實根個數',
      misconception: '兩邊不可隨便同除以未知數 x（會漏掉 x = 0 的解！）；D > 0 兩相異實根、D = 0 重根、D < 0 無實數解',
      example: 'x² - 6x + 5 = 0 → (x-1)(x-5) = 0 → x = 1 或 5',
      keywords: ['一元二次方程式', '配方法', '公式解', '判別式', 'b²-4ac', '重根', '無實數解', '兩相異實根'],
      prereqs: [104, 114, 116], next: [129, 130]
    },
    {
      id: 118, grade: 8, title: '等差數列與等差級數',
      summary: '相鄰兩項差固定為公差 d：aₙ = a₁ + (n-1)d，級數和 Sₙ = n(a₁ + aₙ) / 2',
      misconception: '第 n 項中間只有 (n-1) 個間隔不是 n 個；等差中項是前後兩項平均數',
      example: '首項 3、公差 4，求第 10 項與前 10 項總和',
      keywords: ['等差數列', '等差級數', '公差', '首項', '末項', '項數', '等差中項', '梯形公式'],
      prereqs: [34, 52], next: [119]
    },
    {
      id: 119, grade: 8, title: '等比數列',
      summary: '相鄰兩項比值固定為公比 r：aₙ = a₁ × r^(n-1)',
      misconception: '公比可以是負數（正負交錯）或分數；求等比中項時有正負兩個 ±√(ac)',
      example: '首項 2、公比 3 → 2, 6, 18, 54…',
      keywords: ['等比數列', '公比', '等比中項', '倍率', '指數成長'],
      prereqs: [102, 118], next: [134]
    },
    {
      id: 120, grade: 8, title: '線型函數與圖形',
      summary: '每個輸入 x 唯一對應一個輸出 y；一次函數 f(x)=ax+b 圖形為斜直線，常數函數為水平線',
      misconception: '函數允許「多對一」（如水平線），但絕不允許「一對多」（鉛直線不是函數！）',
      example: 'f(x) = 2x + 3，當 x 增 1 時 f(x) 固定增 2',
      keywords: ['函數', '線型函數', '一次函數', '常數函數', 'f(x)', '函數值', '自變數', '應變數', '一對多'],
      prereqs: [107, 108, 110], next: [129, 130]
    },
    {
      id: 121, grade: 8, title: '三角形內外角與全等性質',
      summary: '三角形內角和 180°、外角＝兩內對角和；五大判定 SSS/SAS/ASA/AAS/RHS',
      misconception: 'SSA 與 AAA 都「不能」保證三角形全等！SAS 的角必須夾在兩已知邊中間',
      example: '用動態轉臂驗證為何 SSA 會畫出兩個不同三角形',
      keywords: ['全等', '全等三角形', 'SSS', 'SAS', 'ASA', 'AAS', 'RHS', 'SSA', '外角定理', '內角和', '中垂線性質', '角平分線性質'],
      prereqs: [39, 40], next: [122, 125, 128]
    },
    {
      id: 122, grade: 8, title: '平行線與截角關係',
      summary: '兩平行線被一直線所截：同位角相等、內錯角相等、同側內角互補（和 180°）',
      misconception: '同側內角是「互補（相加 180°）」不是相等；鋸齒折線題常在轉折點畫平行輔助線',
      example: 'L1 // L2，已知 ∠1 = 65°，求內錯角與同側內角',
      keywords: ['平行線', '截角', '同位角', '內錯角', '同側內角', '互補', '輔助線', '平行判定'],
      prereqs: [39, 40, 121], next: [123, 124]
    },
    {
      id: 123, grade: 8, title: '特殊四邊形與對角線性質',
      summary: '以對角線「是否平分、等長、垂直」一眼區分平行四邊形、矩形、菱形、正方形、箏形與梯形',
      misconception: '平行四邊形對角線互相平分但不一定等長或垂直；梯形中線長＝(上底+下底)/2',
      example: '比較長方形、菱形與正方形對角線性質表',
      keywords: ['平行四邊形', '長方形', '矩形', '菱形', '正方形', '箏形', '等腰梯形', '梯形中線', '對角線'],
      prereqs: [40, 52, 122], next: [124, 125]
    },

    // ======================== 國三（九年級・會考衝刺：124–135） ========================
    {
      id: 124, grade: 9, title: '平行線截比例線段',
      summary: 'DE // BC 時，AD : DB = AE : EC，且 AD : AB = DE : BC（上比全＝中比底）',
      misconception: '求中間平行線段 DE 時要用「上比全（AD : AB）」，絕不可誤用「上比下（AD : DB）」！',
      example: 'AD = 6、DB = 4、BC = 15 → DE = 15 × 6/10 = 9',
      keywords: ['平行線截比例線段', '比例線段', '上比下', '上比全', '中點連線', '截線'],
      prereqs: [109, 122, 123], next: [125]
    },
    {
      id: 125, grade: 9, title: '相似三角形判定（AA / SAS / SSS）',
      summary: '對應角相等、對應邊成比例；邊長比為 k 時，周長比為 k，面積比為 k²',
      misconception: '相似形面積比是「對應邊長比的平方（k²）」，不是直接等於邊長比！',
      example: '△ADE ~ △ABC 且邊長比 3 : 5 → 面積比為 9 : 25',
      keywords: ['相似', '相似三角形', 'AA相似', 'SAS相似', 'SSS相似', '邊長比', '面積比', '周長比', '縮放'],
      prereqs: [68, 109, 121, 124], next: [127, 135]
    },
    {
      id: 126, grade: 9, title: '圓的弦心距與切線性質',
      summary: '弦心距垂直平分弦；圓心到切點的半徑必垂直切線；圓外一點到圓兩切線等長',
      misconception: '遇到弦長與弦心距題目，立刻連半徑形成直角三角形套畢氏定理！',
      example: '半徑 10、弦心距 6 → 半弦長 8、全弦長 16',
      keywords: ['弦心距', '切線', '切點', '切線長', '兩圓位置', '連心線', '公切線', '垂徑定理'],
      prereqs: [66, 115], next: [127, 128]
    },
    {
      id: 127, grade: 9, title: '圓心角、圓周角與弦切角',
      summary: '圓心角度數＝所對弧度數；圓周角與弦切角＝所對弧度數的一半；半圓圓周角必 90°',
      misconception: '先看頂點在「圓心」還是「圓周」；圓內接四邊形是「對角互補（180°）」不是相等',
      example: '弧 AB = 100° → 圓心角 100°、所對圓周角 50°',
      keywords: ['圓心角', '圓周角', '弦切角', '圓內接四邊形', '對角互補', '半圓圓周角', '弧度數', '圓內角', '圓外角'],
      prereqs: [67, 126], next: [128]
    },
    {
      id: 128, grade: 9, title: '三角形三心（外心／內心／重心）',
      summary: '外心（中垂線交點、到三頂點等距）、內心（角平分線交點、到三邊等距）、重心（中線交點、2:1 與面積六等分）',
      misconception: '直角三角形外心在斜邊中點；鈍角三角形外心在外部；內心與重心永遠在三角形內部',
      example: '△ABC 面積 = r × s / 2（內切圓半徑 r、周長 s）',
      keywords: ['外心', '內心', '重心', '三心', '外接圓', '內切圓', '中垂線', '角平分線', '中線', '2:1'],
      prereqs: [121, 126, 127], next: [135]
    },
    {
      id: 129, grade: 9, title: '二次函數圖形與頂點平移',
      summary: 'y = a(x - h)² + k 的頂點為 (h, k)、對稱軸 x = h；a 決定開口方向與寬窄',
      misconception: '頂點橫坐標是「讓括號內為 0 的 x = h」（左加右減！），|a| 越大開口越窄而不是越寬',
      example: 'y = 2(x - 3)² + 1 開口向上、頂點 (3, 1)',
      keywords: ['二次函數', '拋物線', '頂點', '頂點式', '對稱軸', '開口方向', '平移', '左加右減'],
      prereqs: [107, 117, 120], next: [130]
    },
    {
      id: 130, grade: 9, title: '二次函數最大值與最小值',
      summary: 'a > 0 開口向上在頂點有最小值；a < 0 開口向下在頂點有最大值；有範圍時需比對端點',
      misconception: '題目若限制 x 的範圍（如 0 ≤ x ≤ 2），頂點不一定在範圍內，必須代入邊界檢查！',
      example: '定價漲價與收益最大化的二次函數建模',
      keywords: ['最大值', '最小值', '極值', '配方法求頂點', '二次函數應用', '收益最大'],
      prereqs: [105, 117, 129], next: [135]
    },
    {
      id: 131, grade: 9, title: '立體圖形展開與表面積',
      summary: '柱體表面積＝2×底面積＋底周長×高；圓錐展開側面是扇形，弧長＝底圓周長',
      misconception: '算表面積常漏掉底面或誤把圓錐母線當成垂直高度',
      example: '圓柱展開側面長方形寬＝2πr；圓錐側面扇形圓心角＝360°×(r/R)',
      keywords: ['立體圖形', '展開圖', '圓錐', '角錐', '圓柱', '角柱', '側面積', '表面積', '母線'],
      prereqs: [66, 67, 69, 111], next: [135]
    },
    {
      id: 132, grade: 9, title: '集中趨勢（平均數／中位數／眾數）',
      summary: '平均數易受極端值拉扯；中位數先由小到大排序取正中間；眾數看出現最多次',
      misconception: '求中位數前一定要先「由小到大排序」！偶數筆資料中位數是中間兩數的平均',
      example: '薪資 3, 3, 4, 5, 50 萬：平均 13 萬但中位數只有 4 萬',
      keywords: ['平均數', '中位數', '眾數', '極端值', '集中趨勢', '統計量', '次數分配表'],
      prereqs: [31, 44], next: [133]
    },
    {
      id: 133, grade: 9, title: '四分位距與盒狀圖',
      summary: '盒狀圖呈現最小值、Q1（25%）、Q2（50% 中位數）、Q3（75%）、最大值；IQR = Q3 - Q1',
      misconception: '盒狀圖每個區間都佔「25% 的人數」，格子越寬只代表分數分散，不代表人數比較多！',
      example: '比較兩班段考盒狀圖的中位數與四分位距 IQR',
      keywords: ['四分位距', 'IQR', '盒狀圖', 'Q1', 'Q2', 'Q3', '百分位數', '全距', '盒鬚圖'],
      prereqs: [132], next: [134]
    },
    {
      id: 134, grade: 9, title: '機率與樹狀圖／列聯表',
      summary: '機率＝符合事件數 ÷ 全部等可能結果數，善用樹狀圖或表格列出不遺漏',
      misconception: '「取後放回」每次機率獨立不變；「取後不放回」分母會少 1，分子也要依前次結果調整',
      example: '同時擲兩顆骰子點數和為 7 的機率＝ 6/36 = 1/6',
      keywords: ['機率', '樹狀圖', '列聯表', '取後放回', '不放回', '樣本空間', '抽球', '擲骰子'],
      prereqs: [71, 119], next: [135]
    },
    {
      id: 135, grade: 9, title: '會考非選題破題模型',
      summary: '四步解題流：圈出條件與單位 → 設未知數或畫輔助線 → 完整寫出推論依據 → 驗算合理性',
      misconception: '會考非選不只看最終答案，更重「說明理由與算式過程」；幾何證明每一步需註明依據（如 AA 相似）',
      example: '生活素養情境（折價方案、場地規劃或測量旗杆高度）完整列式說明',
      keywords: ['會考非選', '非選擇題', '素養題', '幾何證明', '說明理由', '合理性', '破題'],
      prereqs: [125, 128, 130, 134], next: []
    }
  ];

  // 12 High-Frequency Junior High Easily Confused Twin Pairs
  const JH_TWINS = [
    {
      id: 'jh_power_neg', band: 'g7', gradeLabel: '國一',
      title: '(-3)² vs -3²（括號與負號次方）',
      left: {
        label: '(-3)² ＝ +9', tag: '括號連負號一起乘', unitId: 102, term: '(-3)²',
        desc: '次方在括號外面，代表 (-3) × (-3)，負負得正等於 +9！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="14" y="8" width="152" height="24" rx="6" fill="#e0f3f8" stroke="#0e7490" stroke-width="1.8"/><text x="90" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#0a5a70">(-3) × (-3) ＝ +9</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">偶數次方把負號一起變正</text></svg>'
      },
      right: {
        label: '-3² ＝ -9', tag: '先次方再加負號', unitId: 102, term: '-3²',
        desc: '沒有括號包住負號！先算 3² = 9，再把前面負號放上去得 -9！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="14" y="8" width="152" height="24" rx="6" fill="#fdeceb" stroke="#c73e3a" stroke-width="1.8"/><text x="90" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">-(3 × 3) ＝ -9</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">次方只管緊貼它的 3</text></svg>'
      },
      mantra: '有括號 (-3)² 負號一起乘得正；沒括號 -3² 先算次方再補負號！',
      misconception: '(-3)² = 9 與 -3² = -9 完全不同，要注意負號有沒有被括號包起來'
    },
    {
      id: 'jh_opp_recip', band: 'g7', gradeLabel: '國一',
      title: '相反數 vs 倒數',
      left: {
        label: '相反數（相加為 0）', tag: '正負號互換', unitId: 101, term: '相反數',
        desc: 'a 的相反數是 -a（例如 2/3 的相反數是 -2/3），兩數相加＝0。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="18" y1="26" x2="162" y2="26" stroke="#475569" stroke-width="2"/><circle cx="90" cy="26" r="3.5" fill="#141f33"/><circle cx="48" cy="26" r="5" fill="#c73e3a"/><circle cx="132" cy="26" r="5" fill="#3b4cc0"/><text x="48" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c73e3a">-a</text><text x="90" y="16" text-anchor="middle" font-size="10" fill="#475569">0</text><text x="132" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#3b4cc0">+a</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#141f33">a ＋ (-a) ＝ 0（對稱原點）</text></svg>'
      },
      right: {
        label: '倒數（相乘為 1）', tag: '分子分母顛倒・符號不變', unitId: 104, term: '倒數',
        desc: '-2/3 的倒數是 -3/2（負號保留！），0 沒有倒數！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="16" y="8" width="148" height="24" rx="6" fill="#eaeefc" stroke="#3b4cc0" stroke-width="1.8"/><text x="90" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2d3b9e">(-2/3) × (-3/2) ＝ 1</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b4cc0">上下顛倒、負號不變（0 無倒數）</text></svg>'
      },
      mantra: '相反數「和為 0、改符號」；倒數「積為 1、上下倒、符號不變」！',
      misconception: '求負數的倒數時不可把負號去掉，且 0 沒有倒數'
    },
    {
      id: 'jh_ineq_flip', band: 'g7', gradeLabel: '國一',
      title: '不等式乘除負數（變號）vs 正數',
      left: {
        label: '同加減或乘除正數', tag: '方向不變', unitId: 105, term: '不等式',
        desc: '2x ≤ 6 同除以 +2 得 x ≤ 3；兩邊同減負數也不變號。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#0e7490">2x ≤ 6  →  x ≤ 3</text><text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0a5a70">÷(+2) 符號方向照舊</text></svg>'
      },
      right: {
        label: '同乘／同除「負數」', tag: '不等號必反轉！', unitId: 105, term: '變號',
        desc: '-2x ≤ 6 同除以 -2 → 不等號立刻反轉變成 x ≥ -3！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#c73e3a">-2x ≤ 6  →  x ≥ -3</text><text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">÷(-2) 方向翻轉（≤ 變 ≥）</text></svg>'
      },
      mantra: '不等式口訣：加減永遠不變號，乘除「負數」立刻掉頭轉向！',
      misconception: '解不等式兩邊同乘或同除以負數時，必須把不等號方向反轉'
    },
    {
      id: 'jh_direct_inverse', band: 'g7', gradeLabel: '國一',
      title: '正比（y = kx）vs 反比（xy = k）',
      left: {
        label: '正比：商固定（y/x = k）', tag: '過原點的直線', unitId: 110, term: '正比',
        desc: 'x 變 2 倍、y 也變 2 倍；圖形一定是通過 (0, 0) 的斜直線。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="36" y1="46" x2="144" y2="46" stroke="#94a3b8" stroke-width="1.5"/><line x1="48" y1="8" x2="48" y2="50" stroke="#94a3b8" stroke-width="1.5"/><line x1="48" y1="46" x2="132" y2="10" stroke="#0e7490" stroke-width="2.6"/><circle cx="48" cy="46" r="3" fill="#c86b0d"/><text x="115" y="38" font-size="11" font-weight="800" fill="#0e7490">y = kx</text></svg>'
      },
      right: {
        label: '反比：積固定（xy = k）', tag: '不相交坐標軸的曲線', unitId: 110, term: '反比',
        desc: 'x 變 2 倍、y 變 1/2 倍；兩數乘積永遠相等（如速率×時間）。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="36" y1="46" x2="144" y2="46" stroke="#94a3b8" stroke-width="1.5"/><line x1="48" y1="8" x2="48" y2="50" stroke="#94a3b8" stroke-width="1.5"/><path d="M56 10 Q64 38 136 42" fill="none" stroke="#3b4cc0" stroke-width="2.6"/><text x="108" y="24" font-size="11" font-weight="800" fill="#3b4cc0">xy = k</text></svg>'
      },
      mantra: '正比看「相除固定（過原點）」；反比看「相乘固定」，別只看變大變小！',
      misconception: 'y = x + 3 雖然一起增加但不過原點，不是正比；y = 10 - x 也不是反比'
    },
    {
      id: 'jh_square_sum', band: 'g8', gradeLabel: '國二',
      title: '(a + b)² vs a² + b²（別漏掉 2ab！）',
      left: {
        label: '(a + b)² ＝ a² + 2ab + b²', tag: '4 塊完整面積', unitId: 112, term: '(a+b)²',
        desc: '大正方形切開共有 4 塊：a²、b² 和「兩塊長方形 ab」！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="44" y="6" width="26" height="26" fill="#bfdbfe" stroke="#2563eb"/><text x="57" y="23" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">a²</text><rect x="70" y="6" width="16" height="26" fill="#fde68a" stroke="#d97706"/><text x="78" y="23" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">ab</text><rect x="44" y="32" width="26" height="16" fill="#fde68a" stroke="#d97706"/><text x="57" y="43" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">ab</text><rect x="70" y="32" width="16" height="16" fill="#bbf7d0" stroke="#15803d"/><text x="78" y="43" text-anchor="middle" font-size="8.5" font-weight="800" fill="#166534">b²</text><text x="132" y="31" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">多了 2ab！</text></svg>'
      },
      right: {
        label: 'a² + b²（只有 2 塊）', tag: '少了 2ab', unitId: 112, term: '乘法公式',
        desc: '例如 (3 + 4)² = 49，但 3² + 4² = 25，整整差了 2×3×4 = 24！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="23" text-anchor="middle" font-size="12.5" font-weight="800" fill="#c73e3a">(3+4)² = 49 ≠ 3²+4² = 25</text><text x="90" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">中間的 2ab 絕對不能省略</text></svg>'
      },
      mantra: '和的平方四塊磚：a²、b² 加中間兩塊 ab；差的平方減 2ab，尾巴仍是 +b²！',
      misconception: '(a+b)² ≠ a²+b²，展開時最常遺漏中間項 ±2ab'
    },
    {
      id: 'jh_expand_factor', band: 'g8', gradeLabel: '國二',
      title: '展開（乘法公式）vs 因式分解',
      left: {
        label: '展開（乘開變多項和）', tag: '括號相乘 → 加減項', unitId: 112, term: '展開',
        desc: '把 (x + 2)(x + 3) 乘開變成 x² + 5x + 6。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">(x+2)(x+3) ➜ x²+5x+6</text><text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0a5a70">把括號打開成各項相加</text></svg>'
      },
      right: {
        label: '因式分解（拆回乘積）', tag: '加減項 → 括號相乘', unitId: 116, term: '因式分解',
        desc: '把 x² + 5x + 6 拆成 (x + 2)(x + 3)，用來解方程式！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#3b4cc0">x²+5x+6 ➜ (x+2)(x+3)</text><text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d3b9e">打包回括號連乘（十字交乘）</text></svg>'
      },
      mantra: '展開是「拆包乘開」，因式分解是「逆向打包回括號相乘」，千萬別做反！',
      misconception: '題目要求因式分解時不可再把它展開，最終結果應為因式乘積形式'
    },
    {
      id: 'jh_sqrt_sign', band: 'g8', gradeLabel: '國二',
      title: '「a 的平方根（±√a）」vs「√a（正根）」',
      left: {
        label: '9 的平方根 ＝ ±3', tag: '問平方根有「兩個」', unitId: 114, term: '平方根',
        desc: '因為 (+3)² = 9 且 (-3)² = 9，所以 9 的平方根有 +3 和 -3！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="16" y="8" width="148" height="24" rx="6" fill="#eaeefc" stroke="#3b4cc0" stroke-width="1.8"/><text x="90" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2d3b9e">x² = 9  ⇒  x = ±3</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b4cc0">國字問「平方根」有正負兩個</text></svg>'
      },
      right: {
        label: '√9 ＝ +3（不是 ±3！）', tag: '根號符號只取正的', unitId: 114, term: '根號',
        desc: '符號 √a 專指正的算術平方根，所以 √9 = 3、-√9 = -3。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="16" y="8" width="148" height="24" rx="6" fill="#e0f3f8" stroke="#0e7490" stroke-width="1.8"/><text x="90" y="25" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0a5a70">√9 ＝ 3（只有正值）</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e7490">看到 √ 符號絕不自己加 ±</text></svg>'
      },
      mantra: '看到國字「的平方根」寫 ±；看到數學符號「√9」只取正數 3！',
      misconception: '√9 等於 3 而非 ±3；只有問「9 的平方根」或解 x²=9 時才是 ±3'
    },
    {
      id: 'jh_eq_func', band: 'g8', gradeLabel: '國二',
      title: '方程式 vs 函數（一對多不行！）',
      left: {
        label: '方程式（求特定解）', tag: '讓等號成立的 x', unitId: 104, term: '一元一次方程式',
        desc: '如 2x + 3 = 7，只問哪一個特定 x 能讓左右相等（x = 2）。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><text x="90" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#c86b0d">2x + 3 = 7  ⇒  x = 2</text><text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#a65508">目標：找出滿足條件的未知數</text></svg>'
      },
      right: {
        label: '函數（每個 x 唯一對應 y）', tag: '可多對一・不可一對多', unitId: 120, term: '函數',
        desc: '用鉛垂線掃描圖形：每條鉛直線最多交圖形 1 點才是函數！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="26" y="10" width="32" height="22" rx="5" fill="#e0f3f8" stroke="#0e7490"/><text x="42" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#0a5a70">x</text><text x="72" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">→</text><rect x="82" y="10" width="38" height="22" rx="5" fill="#3b4cc0"/><text x="101" y="25" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">f(x)</text><text x="132" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">→</text><rect x="142" y="10" width="24" height="22" rx="5" fill="#dcfce7" stroke="#15803d"/><text x="154" y="25" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">y</text><text x="90" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d3b9e">一個 x 只能吐出唯一一個 y</text></svg>'
      },
      mantra: '函數像自動販賣機：按一個按鈕 x 只能掉出唯一飲料 y（鉛直線交兩點就不是函數）！',
      misconception: '常數函數（多對一）是函數，但鉛直線（一對多）不是函數'
    },
    {
      id: 'jh_cong_sim', band: 'g9', gradeLabel: '國三',
      title: '全等（≅）vs 相似（~）',
      left: {
        label: '全等：形狀＋大小完全相同', tag: 'SSS/SAS/ASA/AAS/RHS', unitId: 121, term: '全等',
        desc: '對應角相等且對應邊「等長」，疊在一起完全重合（SSA 不行！）。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><polygon points="26,44 74,44 46,12" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><polygon points="104,44 152,44 124,12" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><text x="90" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">≅</text></svg>'
      },
      right: {
        label: '相似：形狀同・按比例縮放', tag: 'AA / SAS / SSS 相似', unitId: 125, term: '相似',
        desc: '對應角相等、對應邊「成比例」，兩組角相等（AA）就保證相似！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><polygon points="28,44 62,44 42,20" fill="#fde68a" stroke="#d97706" stroke-width="2"/><polygon points="96,46 156,46 121,6" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="80" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">~</text></svg>'
      },
      mantra: '全等是「影印 100%」、相似是「放大縮小」；記得全等不能用 AAA 或 SSA！',
      misconception: 'AAA 只能證明相似不能證明全等；SSA 一般無法判定全等'
    },
    {
      id: 'jh_sim_ratio_area', band: 'g9', gradeLabel: '國三',
      title: '相似形：邊長比 k vs 面積比 k²',
      left: {
        label: '對應邊長比＝周長比＝k', tag: '一維長度直接比', unitId: 124, term: '比例線段',
        desc: '若相似三角形邊長比是 2 : 3，高、中線、周長比通通都是 2 : 3。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><line x1="26" y1="22" x2="74" y2="22" stroke="#0e7490" stroke-width="4"/><line x1="96" y1="22" x2="168" y2="22" stroke="#0e7490" stroke-width="4"/><text x="50" y="15" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0a5a70">邊長 2</text><text x="132" y="15" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0a5a70">邊長 3</text><text x="90" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e7490">長度／周長比 ＝ 2 : 3</text></svg>'
      },
      right: {
        label: '面積比＝邊長比的平方 k²', tag: '二維面積要平方！', unitId: 125, term: '面積比',
        desc: '底變 3/2 倍、高也變 3/2 倍，面積比＝ 2² : 3² ＝ 4 : 9！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><rect x="28" y="12" width="24" height="24" fill="#eaeefc" stroke="#3b4cc0" stroke-width="2"/><text x="40" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="#2d3b9e">4</text><rect x="92" y="4" width="36" height="36" fill="#eaeefc" stroke="#3b4cc0" stroke-width="2"/><text x="110" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#2d3b9e">9</text><text x="90" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b4cc0">面積比 ＝ 2² : 3² ＝ 4 : 9</text></svg>'
      },
      mantra: '長度周長「照抄比」，面積記得「平方比」，體積則是「立方比」！',
      misconception: '相似形面積比是對應邊長比的平方（k²），不是直接等於邊長比'
    },
    {
      id: 'jh_circle_angles', band: 'g9', gradeLabel: '國三',
      title: '圓心角 vs 圓周角（2 倍關係）',
      left: {
        label: '圓心角＝所對弧度數', tag: '頂點在圓心 O', unitId: 127, term: '圓心角',
        desc: '頂點位在圓心 O，所對弧是 100°，圓心角就是 100°。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><circle cx="90" cy="28" r="22" fill="#fff" stroke="#94a3b8" stroke-width="1.8"/><path d="M90,28 L72,41 M90,28 L108,41" stroke="#c86b0d" stroke-width="2.4"/><circle cx="90" cy="28" r="3" fill="#c86b0d"/><text x="144" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#c86b0d">＝ 弧度</text><text x="144" y="41" text-anchor="middle" font-size="10" fill="#475569">頂點在圓心</text></svg>'
      },
      right: {
        label: '圓周角＝所對弧的「一半」', tag: '頂點在圓周上', unitId: 127, term: '圓周角',
        desc: '頂點拉到圓周上，角變尖成一半（100° ÷ 2 = 50°）；對半圓必 90°！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><circle cx="90" cy="28" r="22" fill="#fff" stroke="#94a3b8" stroke-width="1.8"/><path d="M90,6 L72,41 M90,6 L108,41" stroke="#3b4cc0" stroke-width="2.4"/><circle cx="90" cy="6" r="3" fill="#3b4cc0"/><text x="146" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#3b4cc0">＝ ½ 弧度</text><text x="146" y="41" text-anchor="middle" font-size="10" fill="#475569">頂點在圓周</text></svg>'
      },
      mantra: '先找角的頂點：坐圓心「等於弧」、靠圓周「切一半」；直徑所對圓周角必直角！',
      misconception: '圓周角度數是所對弧度數的一半，圓心角才等於所對弧度數'
    },
    {
      id: 'jh_three_centers', band: 'g9', gradeLabel: '國三',
      title: '外心 vs 內心 vs 重心（三心口訣）',
      left: {
        label: '外心（中垂線）・內心（角平分）', tag: '外到頂點・內到三邊', unitId: 128, term: '外心',
        desc: '外心到三「頂點」等距（外接圓）；內心到三「邊」等距（內切圓）。',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><circle cx="48" cy="28" r="20" fill="none" stroke="#0e7490" stroke-width="1.8" stroke-dasharray="3 2"/><polygon points="48,9 31,39 65,39" fill="none" stroke="#141f33" stroke-width="1.6"/><circle cx="48" cy="28" r="3" fill="#0e7490"/><polygon points="130,9 110,43 150,43" fill="none" stroke="#141f33" stroke-width="1.6"/><circle cx="130" cy="31" r="11" fill="none" stroke="#c86b0d" stroke-width="1.8"/><circle cx="130" cy="31" r="3" fill="#c86b0d"/><text x="48" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e7490">外心(外接圓)</text><text x="130" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c86b0d">內心(內切圓)</text></svg>'
      },
      right: {
        label: '重心（三條中線交點）', tag: '2 : 1 分割・面積 6 等分', unitId: 128, term: '重心',
        desc: '頂點到重心：重心到對邊中點 ＝ 2 : 1；三中線把面積平分成 6 塊！',
        svg: '<svg viewBox="0 0 180 56" width="180" height="56"><polygon points="62,8 30,46 94,46" fill="#eaeefc" stroke="#3b4cc0" stroke-width="1.8"/><line x1="62" y1="8" x2="62" y2="46" stroke="#3b4cc0" stroke-width="1.6"/><line x1="30" y1="46" x2="78" y2="27" stroke="#3b4cc0" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="62" cy="33" r="3.5" fill="#c73e3a"/><text x="134" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#3b4cc0">中線 2 : 1</text><text x="134" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#2d3b9e">面積六等分</text></svg>'
      },
      mantra: '外中垂到點（直角在斜邊中點）、內角平到邊（r×周長÷2）、重中線 2:1 面積六等分！',
      misconception: '容易混淆三心各自是哪種線的交點，以及外心到頂點等距、內心到三邊等距'
    }
  ];

  // 30 Junior High Exam Traps for Section 7 Auto Sentence Highlighter
  const JH_TRAPS = [
    { phrase: '(-3)²', unitId: 102, twinId: 'jh_power_neg', note: '陷阱詞：括號連負號一起平方＝+9！' },
    { phrase: '-3²', unitId: 102, twinId: 'jh_power_neg', note: '陷阱詞：沒括號先算 3² 再加負號＝-9！' },
    { phrase: '相反數', unitId: 101, twinId: 'jh_opp_recip', note: '易混詞：相加為 0（改符號），與倒數不同！' },
    { phrase: '倒數', unitId: 104, twinId: 'jh_opp_recip', note: '易混詞：相乘為 1（上下顛倒、負號不變；0 無倒數）！' },
    { phrase: '絕對值', unitId: 101, twinId: null, note: '重點詞：代表數線距離，結果恆 ≥ 0！' },
    { phrase: '科學記號', unitId: 102, twinId: null, note: '陷阱詞：a×10^n 前項必須滿足 1 ≤ a < 10！' },
    { phrase: '標準分解式', unitId: 103, twinId: null, note: '重點詞：底數必須全為質數（1 不是質數）！' },
    { phrase: '變號', unitId: 105, twinId: 'jh_ineq_flip', note: '高頻陷阱：不等式同乘除負數必反轉方向！' },
    { phrase: '超過', unitId: 105, twinId: 'jh_ineq_flip', note: '不等式陷阱：代表「大於 >」（空心圓點、不含等號）！' },
    { phrase: '未滿', unitId: 105, twinId: 'jh_ineq_flip', note: '不等式陷阱：代表「小於 <」（空心圓點、不含等號）！' },
    { phrase: '不超過', unitId: 105, twinId: 'jh_ineq_flip', note: '不等式陷阱：代表「小於等於 ≤」（實心圓點）！' },
    { phrase: '不小於', unitId: 105, twinId: 'jh_ineq_flip', note: '不等式陷阱：代表「大於等於 ≥」（實心圓點）！' },
    { phrase: '不大於', unitId: 105, twinId: 'jh_ineq_flip', note: '不等式陷阱：代表「小於等於 ≤」（實心圓點）！' },
    { phrase: '反比', unitId: 110, twinId: 'jh_direct_inverse', note: '易混詞：xy = k 乘積固定，不是只要變小就是反比！' },
    { phrase: '(a+b)²', unitId: 112, twinId: 'jh_square_sum', note: '高頻陷阱：展開有中間項 +2ab，不是 a²+b²！' },
    { phrase: '因式分解', unitId: 116, twinId: 'jh_expand_factor', note: '易混詞：要拆成括號乘積形式，不可又展開！' },
    { phrase: '平方根', unitId: 114, twinId: 'jh_sqrt_sign', note: '高頻陷阱：問「平方根」有 ± 兩個，符號 √ 只取正值！' },
    { phrase: '判別式', unitId: 117, twinId: null, note: '重點詞：D = b²-4ac 判斷兩相異根／重根／無實數解！' },
    { phrase: '無實數解', unitId: 117, twinId: null, note: '關鍵詞：對應判別式 b² - 4ac < 0！' },
    { phrase: '重根', unitId: 117, twinId: null, note: '關鍵詞：對應判別式 b² - 4ac = 0（兩相等實根）！' },
    { phrase: '函數', unitId: 120, twinId: 'jh_eq_func', note: '易混詞：每個 x 唯一對應一個 y（不可一對多）！' },
    { phrase: '全等', unitId: 121, twinId: 'jh_cong_sim', note: '易混詞：形狀大小都相同（注意 SSA 與 AAA 不能判定）！' },
    { phrase: '相似', unitId: 125, twinId: 'jh_cong_sim', note: '易混詞：對應角相等、對應邊成比例！' },
    { phrase: '面積比', unitId: 125, twinId: 'jh_sim_ratio_area', note: '會考必考陷阱：相似形面積比＝邊長比的平方（k²）！' },
    { phrase: '圓周角', unitId: 127, twinId: 'jh_circle_angles', note: '易混詞：頂點在圓周，等於所對弧度數的一半！' },
    { phrase: '圓心角', unitId: 127, twinId: 'jh_circle_angles', note: '易混詞：頂點在圓心，等於所對弧度數！' },
    { phrase: '外心', unitId: 128, twinId: 'jh_three_centers', note: '三心辨析：三中垂線交點，到三「頂點」等距！' },
    { phrase: '內心', unitId: 128, twinId: 'jh_three_centers', note: '三心辨析：三角平分線交點，到三「邊」等距！' },
    { phrase: '重心', unitId: 128, twinId: 'jh_three_centers', note: '三心辨析：三中線交點（2:1），面積六等分！' },
    { phrase: '中位數', unitId: 132, twinId: null, note: '陷阱詞：務必先「由小到大排序」再找中間位置！' },
    { phrase: '盒狀圖', unitId: 133, twinId: null, note: '陷阱詞：每段區間都是 25% 人數，格子寬不代表人多！' },
    { phrase: '取後放回', unitId: 134, twinId: null, note: '機率陷阱：放回分母不變，不放回分母要減 1！' },
    { phrase: '不放回', unitId: 134, twinId: null, note: '機率陷阱：第二次抽時總球數（分母）會少 1！' }
  ];

  // Expose dedicated Junior High globals (IDs 100–135; elementary IDs < 100 omitted)
  window.JH_MATH_WORDS_INDEX = JH_UNITS;
  window.JH_MATH_WORDS_TWINS = JH_TWINS;
  window.JH_MATH_WORDS_TRAPS = JH_TRAPS;

  // Initialize standalone Junior High collections (sh-math-words-index.js merges SH 200–235 on top)
  const unifiedMap = new Map();
  JH_UNITS.forEach((u) => unifiedMap.set(u.id, u));
  window.ALL_MATH_WORDS_INDEX = [...JH_UNITS];
  window.getMathUnitById = function (id) {
    return unifiedMap.get(Number(id)) || null;
  };

  const jhLadder = {};
  JH_UNITS.forEach((u) => {
    jhLadder[u.id] = {
      prereqs: (u.prereqs || []).filter((pid) => pid >= 100),
      next: (u.next || []).filter((nid) => nid >= 100),
    };
  });
  window.MATH_WORDS_LADDER = jhLadder;
  window.MATH_WORDS_TWINS = [...JH_TWINS];
  window.MATH_WORDS_TRAPS = [...JH_TRAPS];
})();
