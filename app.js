/* ==========================================================================
   高中全科圖解小幫手 — All-Subject Image Editor & Visual Tutor Prompt Engine
   Pure client-side JavaScript (GitHub Pages ready, zero backend dependencies)
   支援高中 1–3 年級全科，並完整保留「高三(含)以下各科」國小至高中全學段模式
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'sh_all_subject_tutor_prefs_v1';
  const MAX_CANVAS_SIDE = 1600;
  const MAX_HISTORY = 15;

  // --------------------------------------------------------------------------
  // Senior High Subject Catalog (Taiwan 108 Curriculum, Grade 10–12 + K–12)
  // --------------------------------------------------------------------------
  const SUBJECT_CATALOG = {
    auto: {
      name: '全科（由 AI 自動判斷）',
      fileTag: '全科',
      roleLabel: '高中全科視覺化互動家教老師',
      visualToolkit: [
        '• 若辨識為【數學（數A／數B／數甲／數乙）】：動態單位圓與三角函數波形、平面／空間向量合成與正射影、矩陣線性變換、微積分切線／黎曼和面積、圓錐曲線焦點準線或機率分布直方圖。',
        '• 若辨識為【自然（物理／化學／生物／地科）】：互動實驗與原理模擬（力圖分解與斜面／簡諧運動、電場磁場與光路干涉、化學平衡／酸鹼滴定曲線與反應粒子、分子生物／遺傳表現、地科板塊與天文星圖）。',
        '• 若辨識為【國文】：古文十五／文言文主詞脈絡與實虛詞高亮對照、現代文學結構與修辭對比、國寫知性／情意論證架構心智圖。',
        '• 若辨識為【英文】：長難句主詞／動詞／分詞構句與關係子句色塊拆解、假設語氣與時態時間軸、克漏字語意線索箭頭與閱讀推論圖卡。',
        '• 若辨識為【社會（歷史／地理／公民）】：互動地圖與氣候洋流／GIS 判讀、跨區域歷史因果時間軸、公民憲政法律流程與經濟供需彈性曲線。',
        '• 若辨識為【資訊科技／綜合】：演算法步驟與流程圖視覺化、遞迴／排序／搜尋陣列狀態追蹤表與資料結構動態模擬。',
      ].join('\n'),
      topics: [
        { value: 'auto', label: 'AI 看圖自動判斷（推薦）' },
        { value: 'choice', label: '單選／多選題（逐項檢驗與反例排除）' },
        { value: 'fill', label: '選填／計算題（分步列式與化簡）' },
        { value: 'open', label: '學測／分科混合題與非選證明（架構拆解）' },
      ],
    },
    math: {
      name: '數學',
      fileTag: '數學',
      roleLabel: '高中數學視覺化互動家教老師',
      visualToolkit:
        '請依題目選用最適合的高中數學動態圖解：單位圓與三角函數波形、平面／空間向量與正射影、二階矩陣線性變換、導數切線與黎曼和定積分面積、圓錐曲線（拋物線／橢圓／雙曲線）焦點準線，或排列組合與機率分布圖。',
      topics: [
        { value: 'auto', label: '由 AI 看圖自動判斷題型（推薦）' },
        { value: 'trig_vec', label: '三角函數、平面與空間向量（單位圓與投影圖）' },
        { value: 'poly_log', label: '多項式、指對數與數列級數（函數圖形與對稱）' },
        { value: 'calc_conic', label: '微積分、複數與圓錐曲線（切線／積分／焦點）' },
        { value: 'matrix_prob', label: '矩陣變換、排列組合與機率統計（分布與轉移）' },
        { value: 'gsat', label: '學測／分科混合與非選證明題（分步推理）' },
      ],
    },
    chinese: {
      name: '國文',
      fileTag: '國文',
      roleLabel: '高中國文視覺化互動家教老師',
      visualToolkit:
        '請優先使用高中國文視覺圖解與動畫：古文十五與文言文關鍵句逐句高亮語譯對照、實詞虛詞一詞多義圖卡、論證手法（對比／類比／設問）結構圖、現代文段旨與國寫立意心智圖。',
      topics: [
        { value: 'auto', label: '由 AI 看圖自動判斷題型（推薦）' },
        { value: 'classical', label: '古文十五與文言文賞析（逐句高亮與論證圖）' },
        { value: 'reading', label: '學測長文閱讀與混合題（論點脈絡心智圖）' },
        { value: 'idiom', label: '字音字形、詞義辨析與修辭（對比圖卡）' },
        { value: 'writing', label: '國寫知性／情意構思（論證層次架構圖）' },
      ],
    },
    english: {
      name: '英文',
      fileTag: '英文',
      roleLabel: '高中英文視覺化互動家教老師',
      visualToolkit:
        '請優先使用高中英文互動視覺教材：高階長難句（分詞構句／倒裝／關係子句／名詞子句）色塊拆解動畫、假設語氣與完成式時態時間軸、克漏字與文意選填上下語意箭頭高亮，並附精準中文觀念提示。',
      topics: [
        { value: 'auto', label: '由 AI 看圖自動判斷題型（推薦）' },
        { value: 'grammar', label: '分詞構句、假設語氣與子句（時間軸與積木）' },
        { value: 'cloze', label: '克漏字、文意選填與篇章結構（語意線索）' },
        { value: 'reading', label: '學測閱讀測驗與混合題（長難句色塊拆解）' },
        { value: 'writing', label: '中譯英與英文作文句型優化（結構對照）' },
      ],
    },
    science: {
      name: '自然（物理／化學／生物／地科）',
      fileTag: '自然',
      roleLabel: '高中自然（物理・化學・生物・地科）視覺化互動家教老師',
      visualToolkit:
        '請優先使用互動高中科學實驗與原理模擬動畫：例如斜面／圓周／簡諧運動受力向量分解、電磁感應與光學雙狹縫干涉、化學反應速率／平衡移動／酸鹼滴定 pH 曲線與分子軌域、DNA 轉錄轉譯與遺傳分析、天文星等與板塊地質剖面動畫！',
      topics: [
        { value: 'auto', label: '由 AI 看圖自動判斷題型（推薦）' },
        { value: 'physics', label: '物理（力學向量、動量能量、波動光學、電磁學）' },
        { value: 'chemistry', label: '化學（化學計量、酸鹼滴定、平衡、電化學、有機）' },
        { value: 'biology', label: '生物（細胞能量、分子遺傳、免疫神經、生態演化）' },
        { value: 'earth', label: '地球科學（天文星體、大氣環流、海洋洋流、地質）' },
        { value: 'experiment', label: '學測探究實作與圖表判讀（變因與數據分析）' },
      ],
    },
    social: {
      name: '社會（歷／地／公）',
      fileTag: '社會',
      roleLabel: '高中社會（歷史・地理・公民）視覺化互動家教老師',
      visualToolkit:
        '請優先使用高中社會科視覺圖解與動畫：互動地圖與氣候／洋流／GIS 圖層判讀、台灣／東亞／世界史跨時期因果時間軸、公民憲法權力分立與法規流程圖、經濟供需曲線與彈性／外部性視覺圖表。',
      topics: [
        { value: 'auto', label: '由 AI 看圖自動判斷題型（推薦）' },
        { value: 'geography', label: '地理、GIS 與空間圖表判讀（互動地圖標註）' },
        { value: 'history', label: '台灣／東亞／世界史因果比較（動態時間軸）' },
        { value: 'civics', label: '公民、憲政法律與經濟學（流程與供需曲線）' },
        { value: 'integrated', label: '學測／分科跨科混合素養題（線索交叉比對）' },
      ],
    },
    life: {
      name: '資訊科技／綜合',
      fileTag: '資訊',
      roleLabel: '高中資訊科技與演算法視覺化互動老師',
      visualToolkit:
        '請優先使用演算法與資料結構動畫：程式變數追蹤表、遞迴呼叫堆疊、排序／二分搜尋陣列步進高亮、圖論 BFS/DFS 走訪視覺化、邏輯閘與網路封包架構圖解。',
      topics: [
        { value: 'auto', label: '由 AI 看圖自動判斷題型（推薦）' },
        { value: 'coding', label: '程式設計與 APCS 追蹤（變數、迴圈與遞迴）' },
        { value: 'algo', label: '演算法、資料結構與複雜度（陣列／樹狀動畫）' },
        { value: 'tech', label: '數位系統、網路通訊與資訊安全（結構圖解）' },
      ],
    },
  };

  const KNOWLEDGE_CATALOG = {
    prereq: {
      title: '📘 先修觀念動畫',
      desc: '用生活化小動畫複習本題會用到的課本核心觀念，讓零基礎也能秒懂。',
    },
    formula: {
      title: '📐 公式／原理推導',
      desc: '用動態圖解演示「為什麼要這樣算／科學原理怎麼運作」，不叫學生死背。',
    },
    glossary: {
      title: '🔍 關鍵詞／名詞圖卡',
      desc: '把題目裡難懂的名詞、成語、英文單字或單位做成可點擊展開的圖解小卡。',
    },
    warmup: {
      title: '🎯 換數字暖身示範',
      desc: '改用另一組超簡單數字或生活情境，完整跑一遍解題動畫示範方法。',
    },
    trap: {
      title: '⚠️ 常見陷阱提醒',
      desc: '用紅綠對比圖標出本題最容易粗心的地方（例如單位換算、時間關鍵字、「剩下」或「一共」）。',
    },
  };

  const ERROR_TAG_CATALOG = {
    concept: '觀念斷鏈',
    approach: '不會破題',
    condition: '漏看條件／定義域',
    calc: '計算粗心',
    multi_trap: '多選陷阱',
  };

  const MATH_TRACK_PROFILES = {
    all: {
      label: '全部通用',
      short: '全部',
      guardrail: '',
    },
    mathA: {
      label: '學測 數A（高一二必修・理工／商管進階）',
      short: '數A',
      guardrail:
        '請嚴格限制在「台灣 108 課綱學測數A」範圍內解題（可使用平面與空間向量、外積、三角和角／疊合、二階矩陣線性變換、條件機率與數據分析）；**絕對禁止超綱使用微積分（導數／定積分）、羅必達法則、複數極式或圓錐曲線標準式！**',
    },
    mathB: {
      label: '學測 數B（高一二必修・人文社會與生活情境）',
      short: '數B',
      guardrail:
        '請嚴格限制在「台灣 108 課綱學測數B」範圍內解題（聚焦三角週期現象、指對數按比例成長、平面向量、球面經緯度／圓錐截痕與單點透視、轉移矩陣與條件機率）；**絕對禁止超綱使用三角和角／疊合、空間向量外積、空間平面方程式、線性變換矩陣或任何微積分！**',
    },
    mathJia: {
      label: '分科測驗 數甲（高三理工選修）',
      short: '數甲',
      guardrail:
        '請對齊「台灣 108 課綱分科數甲」理工選修深度（可使用數列／函數極限、多項式與三角微積分、複數極式與棣美弗定理、空間幾何、圓錐曲線與機率分布），引導時兼顧幾何直覺與嚴謹推導！',
    },
    mathYi: {
      label: '分科測驗 數乙（高三商管財經選修）',
      short: '數乙',
      guardrail:
        '請嚴格限制在「台灣 108 課綱分科數乙」商管財經選修範圍內（聚焦極限、多項式函數微積分與最佳化、機率分布與決策模型）；**絕對禁止超綱使用三角函數微積分、空間向量外積、複數極式或圓錐曲線標準式！**',
    },
  };

  // --------------------------------------------------------------------------
  // State
  // --------------------------------------------------------------------------
  const state = {
    hasImage: false,
    originalDataUrl: null,
    activeTool: null, // null | 'crop' | 'highlight' | 'mask'
    brushSize: 18,
    filters: {
      brightness: 100,
      contrast: 100,
      grayscale: 0,
      fineAngle: 0,
    },
    history: [],
    crop: { x: 0.08, y: 0.1, w: 0.84, h: 0.8 },
    usedHighlight: false,
    usedMask: false,
    cameraStream: null,
    cameraFacing: 'environment',
    recognition: null,
    voiceTarget: null,
    simpleMode: false,
    cropCount: 0,
    currentStage: 1,
    speakingTarget: null,
    activeAudio: null,
    autoVoiceCues: true,
    bgmEnabled: false,
    activeSampleKind: null,
    mistakes: [],
    nbFilter: 'all',
    nbErrorFilter: 'all',
    draftErrorTags: [],
    promptConfig: {
      subject: 'auto',
      aiTarget: 'gemini',
      grade: 'g11',
      mathTrack: 'all',
      solveMode: 'guide',
      topic: 'auto',
      guidance: 'strict',
      animMode: 'steplock',
      promptDensity: 'compact',
      interactiveAnim: true,
      noSpoilerAnim: true,
      bonusQuiz: true,
      rubricCheck: true,
      voiceReadAloud: false,
      knowledgeItems: ['prereq', 'formula', 'glossary', 'warmup'],
      selectedOptions: [],
      confusedPart: '',
      wantToKnow: '',
      linkedMathWord: null,
    },
    shMathWordsFrameLoaded: false,
    shMathWordsFrameReady: false,
    shMathWordsPendingSync: null,
    jhMathWordsFrameLoaded: false,
    jhMathWordsFrameReady: false,
    jhMathWordsPendingSync: null,
    activeMathWordsTab: 'sh',
    userEditedPrompt: false,
  };

  // Offscreen canvases: base photo layer + separate annotation layer
  const baseCanvas = document.createElement('canvas');
  const baseCtx = baseCanvas.getContext('2d');
  const overlayCanvas = document.createElement('canvas');
  const overlayCtx = overlayCanvas.getContext('2d');

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const dom = {
    stepNav1: document.getElementById('stepNav1'),
    stepNav2: document.getElementById('stepNav2'),
    stepNav3: document.getElementById('stepNav3'),

    subjectSelect: document.getElementById('subjectSelect'),
    subjectChips: document.getElementById('subjectChips'),

    fileInput: document.getElementById('fileInput'),
    cameraCaptureInput: document.getElementById('cameraCaptureInput'),
    uploadZone: document.getElementById('uploadZone'),
    pickFileBtn: document.getElementById('pickFileBtn'),
    openCameraBtn: document.getElementById('openCameraBtn'),
    changePhotoBtn: document.getElementById('changePhotoBtn'),

    editorShell: document.getElementById('editorShell'),
    debugEditorHint: document.getElementById('debugEditorHint'),
    editorCanvas: document.getElementById('editorCanvas'),
    canvasWrapper: document.getElementById('canvasWrapper'),
    cropOverlay: document.getElementById('cropOverlay'),
    cropBox: document.getElementById('cropBox'),

    toolCrop: document.getElementById('toolCrop'),
    toolHighlight: document.getElementById('toolHighlight'),
    toolMask: document.getElementById('toolMask'),
    toolRotateLeft: document.getElementById('toolRotateLeft'),
    toolRotateRight: document.getElementById('toolRotateRight'),
    undoBtn: document.getElementById('undoBtn'),
    resetImageBtn: document.getElementById('resetImageBtn'),

    cropSubbar: document.getElementById('cropSubbar'),
    applyCropBtn: document.getElementById('applyCropBtn'),
    cancelCropBtn: document.getElementById('cancelCropBtn'),

    drawSubbar: document.getElementById('drawSubbar'),
    drawTipText: document.getElementById('drawTipText'),
    brushSizeInput: document.getElementById('brushSizeInput'),
    finishDrawBtn: document.getElementById('finishDrawBtn'),

    brightnessSlider: document.getElementById('brightnessSlider'),
    contrastSlider: document.getElementById('contrastSlider'),
    grayscaleSlider: document.getElementById('grayscaleSlider'),
    fineAngleSlider: document.getElementById('fineAngleSlider'),
    brightnessVal: document.getElementById('brightnessVal'),
    contrastVal: document.getElementById('contrastVal'),
    grayscaleVal: document.getElementById('grayscaleVal'),
    fineAngleVal: document.getElementById('fineAngleVal'),
    examEnhanceBtn: document.getElementById('examEnhanceBtn'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),

    nextCropBar: document.getElementById('nextCropBar'),
    nextCropText: document.getElementById('nextCropText'),
    nextCropFromSheetBtn: document.getElementById('nextCropFromSheetBtn'),

    imageMeta: document.getElementById('imageMeta'),
    saveErrorTagBar: document.getElementById('saveErrorTagBar'),
    readSampleBtn: document.getElementById('readSampleBtn'),
    saveMistakeBtn: document.getElementById('saveMistakeBtn'),
    copyImageBtn: document.getElementById('copyImageBtn'),
    downloadImageBtn: document.getElementById('downloadImageBtn'),

    simpleModeBar: document.getElementById('simpleModeBar'),
    simpleModeTitle: document.getElementById('simpleModeTitle'),
    simpleModeDesc: document.getElementById('simpleModeDesc'),
    toggleSimpleModeBtn: document.getElementById('toggleSimpleModeBtn'),
    advancedSettingsGroup: document.getElementById('advancedSettingsGroup'),
    prefsSummaryBar: document.getElementById('prefsSummaryBar'),
    prefsSummaryChips: document.getElementById('prefsSummaryChips'),
    togglePrefsDrawerBtn: document.getElementById('togglePrefsDrawerBtn'),
    prefsDrawerBody: document.getElementById('prefsDrawerBody'),

    topicSelect: document.getElementById('topicSelect'),
    topicChips: document.getElementById('topicChips'),
    mathTrackBar: document.getElementById('mathTrackBar'),
    guidanceSelect: document.getElementById('guidanceSelect'),
    guidanceChips: document.getElementById('guidanceChips'),
    toggleInteractiveAnim: document.getElementById('toggleInteractiveAnim'),
    toggleNoSpoilerAnim: document.getElementById('toggleNoSpoilerAnim'),
    toggleBonusQuiz: document.getElementById('toggleBonusQuiz'),
    toggleRubricCheck: document.getElementById('toggleRubricCheck'),
    toggleVoiceReadAloud: document.getElementById('toggleVoiceReadAloud'),
    knowledgeChips: document.getElementById('knowledgeChips'),
    multiOptPills: document.getElementById('multiOptPills'),
    clearMultiOptBtn: document.getElementById('clearMultiOptBtn'),
    mathSymbolBar: document.getElementById('mathSymbolBar'),
    mathSymTabs: document.getElementById('mathSymTabs'),
    mathSymKeys: document.getElementById('mathSymKeys'),
    confusedPartInput: document.getElementById('confusedPartInput'),
    wantToKnowInput: document.getElementById('wantToKnowInput'),
    voiceConfusedBtn: document.getElementById('voiceConfusedBtn'),
    voiceWantBtn: document.getElementById('voiceWantBtn'),
    clearInquiryBtn: document.getElementById('clearInquiryBtn'),
    promptOutputCard: document.getElementById('promptOutputCard'),
    togglePromptPreviewBtn: document.getElementById('togglePromptPreviewBtn'),
    promptDensityToggle: document.getElementById('promptDensityToggle'),
    promptPreview: document.getElementById('promptPreview'),
    promptCharCount: document.getElementById('promptCharCount'),

    copyPromptBtn: document.getElementById('copyPromptBtn'),
    launchGeminiBtn: document.getElementById('launchGeminiBtn'),
    launchChatgptBtn: document.getElementById('launchChatgptBtn'),
    quickFixCanvasBtn: document.getElementById('quickFixCanvasBtn'),
    sharePresetBtn: document.getElementById('sharePresetBtn'),

    cameraModal: document.getElementById('cameraModal'),
    cameraVideo: document.getElementById('cameraVideo'),
    cameraStatus: document.getElementById('cameraStatus'),
    closeCameraBtn: document.getElementById('closeCameraBtn'),
    switchCameraBtn: document.getElementById('switchCameraBtn'),
    snapPhotoBtn: document.getElementById('snapPhotoBtn'),

    openManualBtn: document.getElementById('openManualBtn'),
    footerManualBtn: document.getElementById('footerManualBtn'),
    manualModal: document.getElementById('manualModal'),
    speakManualBtn: document.getElementById('speakManualBtn'),
    closeManualBtn: document.getElementById('closeManualBtn'),
    closeManualFootBtn: document.getElementById('closeManualFootBtn'),

    openNotebookBtn: document.getElementById('openNotebookBtn'),
    notebookCountBadge: document.getElementById('notebookCountBadge'),
    notebookModal: document.getElementById('notebookModal'),
    closeNotebookBtn: document.getElementById('closeNotebookBtn'),
    closeNotebookFootBtn: document.getElementById('closeNotebookFootBtn'),
    notebookRankBadge: document.getElementById('notebookRankBadge'),
    notebookTotalText: document.getElementById('notebookTotalText'),
    notebookMasteredText: document.getElementById('notebookMasteredText'),
    printMistakesBtn: document.getElementById('printMistakesBtn'),
    printHideNotesChk: document.getElementById('printHideNotesChk'),
    notebookTopErrorsBar: document.getElementById('notebookTopErrorsBar'),
    notebookTopErrorsChips: document.getElementById('notebookTopErrorsChips'),
    notebookFilters: document.getElementById('notebookFilters'),
    nbDueCountBadge: document.getElementById('nbDueCountBadge'),
    notebookErrorFilters: document.getElementById('notebookErrorFilters'),
    notebookEmptyState: document.getElementById('notebookEmptyState'),
    notebookGrid: document.getElementById('notebookGrid'),
    exportMistakesBtn: document.getElementById('exportMistakesBtn'),
    importMistakesBtn: document.getElementById('importMistakesBtn'),
    importMistakesInput: document.getElementById('importMistakesInput'),

    openQuickSearchBtn: document.getElementById('openQuickSearchBtn'),
    openMathWordsBtn: document.getElementById('openMathWordsBtn'),
    openMathWordsInlineBtn: document.getElementById('openMathWordsInlineBtn'),
    openMathTwinsInlineBtn: document.getElementById('openMathTwinsInlineBtn'),
    openMathStrategyInlineBtn: document.getElementById('openMathStrategyInlineBtn'),
    openScienceVisualInlineBtn: document.getElementById('openScienceVisualInlineBtn'),
    openMathWordsSmartMoreBtn: document.getElementById('openMathWordsSmartMoreBtn'),
    mathWordsModal: document.getElementById('mathWordsModal'),
    closeMathWordsBtn: document.getElementById('closeMathWordsBtn'),
    toggleMathTwinsBtn: document.getElementById('toggleMathTwinsBtn'),
    globalConceptSearchBar: document.getElementById('globalConceptSearchBar'),
    globalConceptSearchInput: document.getElementById('globalConceptSearchInput'),
    globalConceptSearchClear: document.getElementById('globalConceptSearchClear'),
    globalConceptSearchResults: document.getElementById('globalConceptSearchResults'),
    mathWordsModeTabs: document.getElementById('mathWordsModeTabs'),
    mathWordsOpenNewTabLink: document.getElementById('mathWordsOpenNewTabLink'),
    mathWordsLadderBar: document.getElementById('mathWordsLadderBar'),
    mathWordsPrereqGroup: document.getElementById('mathWordsPrereqGroup'),
    mathWordsNextGroup: document.getElementById('mathWordsNextGroup'),
    mathWordsTwinsView: document.getElementById('mathWordsTwinsView'),
    mathTwinsFilterGroup: document.getElementById('mathTwinsFilterGroup'),
    backToMathWordsIframeBtn: document.getElementById('backToMathWordsIframeBtn'),
    mathTwinsGrid: document.getElementById('mathTwinsGrid'),
    mathWordsStrategyView: document.getElementById('mathWordsStrategyView'),
    mathStrategyFilterGroup: document.getElementById('mathStrategyFilterGroup'),
    backFromStrategyBtn: document.getElementById('backFromStrategyBtn'),
    mathStrategyGrid: document.getElementById('mathStrategyGrid'),
    mathWordsScienceView: document.getElementById('mathWordsScienceView'),
    scienceFilterGroup: document.getElementById('scienceFilterGroup'),
    backFromScienceBtn: document.getElementById('backFromScienceBtn'),
    scienceUnitGrid: document.getElementById('scienceUnitGrid'),
    scienceStageCard: document.getElementById('scienceStageCard'),
    scienceStageBadge: document.getElementById('scienceStageBadge'),
    scienceStageTitle: document.getElementById('scienceStageTitle'),
    scienceSendGeminiBtn: document.getElementById('scienceSendGeminiBtn'),
    scienceSvgBox: document.getElementById('scienceSvgBox'),
    scienceReadout: document.getElementById('scienceReadout'),
    scienceControls: document.getElementById('scienceControls'),
    scienceSummary: document.getElementById('scienceSummary'),
    scienceMiscon: document.getElementById('scienceMiscon'),
    mathWordsIframeWrap: document.getElementById('mathWordsIframeWrap'),
    shMathWordsFrame: document.getElementById('shMathWordsFrame'),
    jhMathWordsFrame: document.getElementById('jhMathWordsFrame'),
    mathWordsSmartBox: document.getElementById('mathWordsSmartBox'),
    mathWordsSmartLabel: document.getElementById('mathWordsSmartLabel'),
    mathWordsSmartChips: document.getElementById('mathWordsSmartChips'),
    sentenceScanBox: document.getElementById('sentenceScanBox'),
    sentenceHighlightOut: document.getElementById('sentenceHighlightOut'),
    sentenceTrapNotes: document.getElementById('sentenceTrapNotes'),
    linkedMathWordPill: document.getElementById('linkedMathWordPill'),
    linkedMathWordTitle: document.getElementById('linkedMathWordTitle'),
    linkedMathWordMiscon: document.getElementById('linkedMathWordMiscon'),
    clearLinkedMathWordBtn: document.getElementById('clearLinkedMathWordBtn'),
    notebookTopWordsBar: document.getElementById('notebookTopWordsBar'),
    notebookTopWordsChips: document.getElementById('notebookTopWordsChips'),

    themeSwitcher: document.getElementById('themeSwitcher'),
    flowCueBar: document.getElementById('flowCueBar'),
    flowCueText: document.getElementById('flowCueText'),
    mascotOwlBtn: document.getElementById('mascotOwlBtn'),
    toolDemoHighlight: document.getElementById('toolDemoHighlight'),
    toolDemoMask: document.getElementById('toolDemoMask'),
    drawToolVoiceBtn: document.getElementById('drawToolVoiceBtn'),
    voiceMenuWrap: document.getElementById('voiceMenuWrap'),
    voiceMenuBtn: document.getElementById('voiceMenuBtn'),
    voiceMenuPopover: document.getElementById('voiceMenuPopover'),
    flowSpeakBtn: document.getElementById('flowSpeakBtn'),
    welcomeVoiceBtn: document.getElementById('welcomeVoiceBtn'),
    autoVoiceCueBtn: document.getElementById('autoVoiceCueBtn'),
    bgmToggleBtn: document.getElementById('bgmToggleBtn'),
    studyTimerWidget: document.getElementById('studyTimerWidget'),
    studyTimerToggleBtn: document.getElementById('studyTimerToggleBtn'),
    studyTimerModeSelect: document.getElementById('studyTimerModeSelect'),
    studyTimerResetBtn: document.getElementById('studyTimerResetBtn'),
    imagePanel: document.getElementById('imagePanel'),
    imagePanelBadge: document.getElementById('imagePanelBadge'),
    promptPanel: document.getElementById('promptPanel'),
    activeSubjectBadge: document.getElementById('activeSubjectBadge'),

    mobileQuickDock: document.getElementById('mobileQuickDock'),
    mobileDockSnapBtn: document.getElementById('mobileDockSnapBtn'),
    mobileDockSearchBtn: document.getElementById('mobileDockSearchBtn'),
    mobileDockGeminiBtn: document.getElementById('mobileDockGeminiBtn'),

    toast: document.getElementById('toast'),
  };

  const THEME_STORAGE_KEY = 'sh_tutor_color_theme_v1';
  const SIMPLE_STORAGE_KEY = 'sh_tutor_simple_mode_v1';
  const AUTO_CUE_STORAGE_KEY = 'sh_tutor_auto_voice_cues_v1';
  const BGM_STORAGE_KEY = 'sh_tutor_bgm_enabled_v1';
  const NOTEBOOK_FALLBACK_KEY = 'sh_tutor_mistakes_fallback_v1';

  // Reusable pre-generated MP3 cues (Senior High welcome/manuals/samples/math-words use
  // crisp live zh-TW Senior High tutor scripts until studio MP3s are regenerated via scripts/generate_voices.mjs)
  const VOICE_CLIPS = {
    stage_1: 'audio/stage_1.mp3',
    stage_2: 'audio/stage_2.mp3',
    stage_3: 'audio/stage_3.mp3',
    cue_crop_done: 'audio/cue_crop_done.mp3',
    cue_saved_mistake: 'audio/cue_saved_mistake.mp3',
    cue_mastered_star: 'audio/cue_mastered_star.mp3',
    cue_copied_prompt: 'audio/cue_copied_prompt.mp3',
    cue_rank_up: 'audio/cue_rank_up.mp3',
    guide_gemini_canvas: 'audio/guide_gemini_canvas.mp3',
    help_anim_mode: 'audio/help_anim_mode.mp3',
    help_knowledge: 'audio/help_knowledge.mp3',
    help_inquiry: 'audio/help_inquiry.mp3',
    help_rescue: 'audio/help_rescue.mp3',
    help_notebook: 'audio/help_notebook.mp3',
    tool_crop: 'audio/tool_crop.mp3',
    tool_highlight: 'audio/tool_highlight.mp3',
    tool_mask: 'audio/tool_mask.mp3',
  };

  const HIGH_SCHOOL_VOICE_TEXTS = {
    welcome:
      '歡迎來到高中全科圖解小幫手！不管遇到國文古文、高中數學、英文長難句、物理化學生物地科、社會還是資訊科技題目，只要先拍下題目照片、裁切重點並複製指令，就能讓 AI 老師用免費互動圖形動畫一步一步引導你掌握觀念！我們也完整保留高三含以下各科模式，國小到高中題目都能問。',
    help_math_words:
      '數學概念圖解中心內建高中一到三年級三十六單元，以及國中七到九年級三十六單元先修補底，總共七十二個離線互動動畫，並附二十四對國高中易混詞對比，看完一鍵帶回主畫面配考卷問 Gemini！',
  };

  const SAMPLE_VOICE_TEXTS = {
    math_trig:
      '這是一題高一數學三角比與正餘弦定理題：在三角形 ABC 中，已知線段 AB 等於七、線段 AC 等於八，且夾角角 A 等於六十度。第一小題，請利用餘弦定理求對邊 BC 的長度；第二小題，請求出三角形 ABC 的外接圓半徑大 R 與三角形面積。',
    math_calc:
      '這是一題高三選修數甲微積分題：已知三次函數 f(x) 等於 x 三次方減三 x 平方減九 x 加五。第一小題，請以一階導數求出遞增遞減區間與局部極大、極小值；第二小題，請求出曲線在 x 等於二處的切線斜率與反曲點坐標。',
    science_physics:
      '這是一題高二物理斜面受力題：一質量五公斤的木塊靜置於傾角三十七度的粗糙斜面上，動摩擦係數為零點二五，重力加速度取十。請問沿斜面下滑分力、正向力與動摩擦力各是多少牛頓？木塊下滑加速度又是多少？',
    science_chem:
      '這是一題高二化學酸鹼滴定題：取二十五毫升未知濃度的鹽酸溶液於錐形瓶中，以零點一零大 M 的氫氧化鈉標準液滴定，達當量點時共消耗三十毫升。請問原鹽酸的體積莫耳濃度是多少？若滴定前先加蒸餾水稀釋，達當量點所需氫氧化鈉體積會改變嗎？',
    chinese:
      '這是一題高二國文《師說》文言文閱讀題：古之學者必有師。師者，所以傳道、受業、解惑也。人非生而知之者，孰能無惑？惑而不從師，其為惑也，終不解矣。請問文中「所以」二字是原因還是用來？作者如何運用設問與頂真強化論點？',
    english:
      '這是一題高三學測英文文法模擬題：第一題，Blank in the mountains for three hours, the hikers finally spotted a wooden cabin，選項有 A Walking、B Walked、C Having walked、D To walk。第二題，Had she left ten minutes earlier, she blank the last express train，選項有 A would catch、B would have caught、C caught、D will catch。',
  };

  // --------------------------------------------------------------------------
  // 100% Procedural Copyright-Free Minimal Soft Piano / Lo-fi Study BGM Engine
  // Uses Web Audio API (zero external files, low unobtrusive volume, auto-ducks on narration)
  // --------------------------------------------------------------------------
  const studyLofiBgm = (() => {
    let ctx = null;
    let masterGain = null;
    let filterNode = null;
    let timer = null;
    let playing = false;
    let stepIdx = 0;

    const BASE_GAIN = 0.072;
    const DUCK_GAIN = 0.018;

    // Warm Lo-fi jazz-study chord progression: Cmaj9 -> Am9 -> Fmaj9 -> G6add9 (Hz)
    const CHORDS = [
      [261.63, 329.63, 392.0, 493.88, 587.33],
      [220.0, 261.63, 329.63, 392.0, 493.88],
      [174.61, 220.0, 261.63, 329.63, 392.0],
      [196.0, 246.94, 329.63, 440.0, 587.33],
    ];
    // Gentle minimalist pentatonic upper piano sparkles
    const MELODY = [659.25, 0, 587.33, 523.25, 0, 659.25, 783.99, 0, 659.25, 0, 523.25, 440.0, 0, 587.33, 523.25, 0];

    function ensureContext() {
      if (ctx) return ctx;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      filterNode = ctx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.value = 1150;
      filterNode.Q.value = 0.7;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      filterNode.connect(masterGain);
      masterGain.connect(ctx.destination);
      return ctx;
    }

    function playSoftPianoNote(freq, startTime, duration, peakGain, isPad = false) {
      if (!ctx || !filterNode || !freq) return;
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const env = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      harm.type = 'triangle';
      harm.frequency.setValueAtTime(isPad ? freq * 0.5 : freq * 2, startTime);

      const harmGain = ctx.createGain();
      harmGain.gain.value = isPad ? 0.14 : 0.09;

      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(peakGain, startTime + (isPad ? 0.45 : 0.035));
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(env);
      harm.connect(harmGain);
      harmGain.connect(env);
      env.connect(filterNode);

      osc.start(startTime);
      harm.start(startTime);
      osc.stop(startTime + duration + 0.05);
      harm.stop(startTime + duration + 0.05);
    }

    function tick() {
      if (!playing || !ctx) return;
      const now = ctx.currentTime + 0.03;
      const chordIdx = Math.floor(stepIdx / 4) % CHORDS.length;
      const beatInBar = stepIdx % 4;
      const chord = CHORDS[chordIdx];

      if (beatInBar === 0) {
        chord.forEach((f, idx) => {
          playSoftPianoNote(f, now + idx * 0.045, 3.1, idx === 0 ? 0.14 : 0.085, true);
        });
      } else if (beatInBar === 2) {
        playSoftPianoNote(chord[1], now, 1.5, 0.06, false);
        playSoftPianoNote(chord[3], now + 0.03, 1.5, 0.055, false);
      }

      const melFreq = MELODY[stepIdx % MELODY.length];
      if (melFreq) {
        playSoftPianoNote(melFreq, now + 0.02, 1.35, 0.075, false);
      }

      stepIdx = (stepIdx + 1) % 16;
    }

    return {
      start() {
        const c = ensureContext();
        if (!c) return false;
        if (c.state === 'suspended') {
          c.resume().catch(() => {});
        }
        if (playing) return true;
        playing = true;
        const target = state.speakingTarget ? DUCK_GAIN : BASE_GAIN;
        masterGain.gain.cancelScheduledValues(c.currentTime);
        masterGain.gain.setTargetAtTime(target, c.currentTime, 0.35);
        tick();
        timer = setInterval(tick, 820);
        return true;
      },
      stop() {
        playing = false;
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        if (ctx && masterGain) {
          masterGain.gain.cancelScheduledValues(ctx.currentTime);
          masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
        }
      },
      setVoiceDuck(isVoicePlaying) {
        if (!playing || !ctx || !masterGain) return;
        const target = isVoicePlaying ? DUCK_GAIN : BASE_GAIN;
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.2);
      },
      isPlaying() {
        return playing;
      },
    };
  })();

  // --------------------------------------------------------------------------
  // P2: GSAT / AST Practice Timer & Focus Pomodoro (Pure Client-Side + Chime)
  // --------------------------------------------------------------------------
  const studyTimer = (() => {
    let mode = 'stopwatch'; // 'stopwatch' | number (seconds countdown)
    let running = false;
    let elapsedSec = 0;
    let remainSec = 0;
    let intervalId = null;
    let warned3 = false;
    let warned5 = false;

    function formatClock(totalSec) {
      const s = Math.max(0, Math.floor(totalSec));
      const hrs = Math.floor(s / 3600);
      const mins = Math.floor((s % 3600) / 60);
      const secs = s % 60;
      const pad = (n) => String(n).padStart(2, '0');
      return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
    }

    function playChime() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const c = new AudioCtx();
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((freq, idx) => {
          const osc = c.createOscillator();
          const gain = c.createGain();
          const t = c.currentTime + idx * 0.16;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.14, t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
          osc.connect(gain);
          gain.connect(c.destination);
          osc.start(t);
          osc.stop(t + 0.58);
        });
      } catch (_) {}
    }

    function render() {
      if (!dom.studyTimerToggleBtn) return;
      const displaySec = mode === 'stopwatch' ? elapsedSec : remainSec;
      const prefix = running ? '⏸️' : mode === 1500 ? '🍅' : '⏱️';
      dom.studyTimerToggleBtn.textContent = `${prefix} ${formatClock(displaySec)}`;
      dom.studyTimerToggleBtn.setAttribute('aria-pressed', String(running));
      if (dom.studyTimerWidget) {
        dom.studyTimerWidget.classList.toggle('is-running', running);
      }
    }

    function stopInterval() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      running = false;
    }

    function tick() {
      elapsedSec += 1;
      if (mode === 'stopwatch') {
        if (elapsedSec === 180 && !warned3) {
          warned3 = true;
          showToast('⏱️ 本題已作答 3 分鐘！卡關可先打開「🧭 破題決策樹」快速選招');
        } else if (elapsedSec === 300 && !warned5) {
          warned5 = true;
          showToast('⏱️ 本題已作答 5 分鐘！建議切換「🔍 算式抓錯」拍手寫步驟讓 AI 抓漏');
        }
      } else {
        remainSec = Math.max(0, remainSec - 1);
        if (remainSec === 0) {
          stopInterval();
          playChime();
          if (dom.studyTimerWidget) {
            dom.studyTimerWidget.classList.add('is-alert');
            setTimeout(() => dom.studyTimerWidget && dom.studyTimerWidget.classList.remove('is-alert'), 4000);
          }
          showToast(
            mode === 1500
              ? '🍅 25 分鐘番茄鐘完成！站起來休息 5 分鐘再繼續衝刺！'
              : '🔔 計時時間到！檢視作答或將錯題存進錯題本吧！'
          );
        }
      }
      render();
    }

    return {
      setMode(val) {
        stopInterval();
        elapsedSec = 0;
        warned3 = false;
        warned5 = false;
        if (val === 'stopwatch') {
          mode = 'stopwatch';
          remainSec = 0;
        } else {
          const secs = Number(val) || 240;
          mode = secs;
          remainSec = secs;
        }
        if (dom.studyTimerWidget) dom.studyTimerWidget.classList.remove('is-alert');
        render();
      },
      toggle() {
        if (running) {
          stopInterval();
          render();
          showToast(`⏸️ 已暫停計時（目前已用 ${formatClock(elapsedSec)}）`);
          return;
        }
        if (mode !== 'stopwatch' && remainSec <= 0) {
          remainSec = mode;
          elapsedSec = 0;
        }
        running = true;
        if (dom.studyTimerWidget) dom.studyTimerWidget.classList.remove('is-alert');
        intervalId = setInterval(tick, 1000);
        render();
        if (mode === 1500) {
          showToast('🍅 已啟動 25 分鐘番茄鐘！可搭配「🎹 讀書配樂」專注刷題');
        } else if (mode === 'stopwatch') {
          showToast('⏱️ 已開始單題刷題計時（3 分／5 分自動配速提醒，存錯題會自動記錄耗時）');
        } else {
          showToast(`⏱️ 已啟動 ${Math.round(mode / 60)} 分鐘實戰倒數！`);
        }
      },
      reset() {
        stopInterval();
        elapsedSec = 0;
        warned3 = false;
        warned5 = false;
        remainSec = mode === 'stopwatch' ? 0 : mode;
        if (dom.studyTimerWidget) dom.studyTimerWidget.classList.remove('is-alert');
        render();
        showToast('↻ 計時器已歸零重設');
      },
      getSpentSeconds() {
        return elapsedSec >= 5 ? elapsedSec : 0;
      },
      formatClock,
      render,
    };
  })();

  const THEME_LABELS = {
    warm: '📘 學院藍白模式',
    mint: '🌿 護眼青瓷模式',
    dark: '🌙 深夜刷題深色模式',
    contrast: '👁️ 高對比清晰模式',
  };

  const editorCtx = dom.editorCanvas.getContext('2d');

  // --------------------------------------------------------------------------
  // Color Management: Eye-Care Theme Switcher & Live Flow Cues
  // --------------------------------------------------------------------------
  function applyTheme(themeKey, notify = false) {
    const valid = ['warm', 'mint', 'dark', 'contrast'].includes(themeKey) ? themeKey : 'warm';
    document.documentElement.dataset.theme = valid;
    if (dom.themeSwitcher) {
      dom.themeSwitcher.querySelectorAll('.theme-btn').forEach((btn) => {
        const active = btn.dataset.themeVal === valid;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, valid);
    } catch (_) {
      // Ignore storage errors
    }
    syncMathWordsIframe({ theme: valid });
    if (notify) {
      showToast(`已切換色彩模式：${THEME_LABELS[valid]}`);
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) applyTheme(saved, false);
    } catch (_) {
      // Ignore storage errors
    }
  }

  // --------------------------------------------------------------------------
  // UI Text Helper
  // --------------------------------------------------------------------------
  function setUiText(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  // --------------------------------------------------------------------------
  // Upgrade 1: Simple Focus Mode & UI Read-Aloud TTS (zh-TW)
  // --------------------------------------------------------------------------
  function applySimpleMode(enabled, notify = false) {
    state.simpleMode = !!enabled;
    document.documentElement.dataset.simple = state.simpleMode ? 'on' : 'off';
    if (dom.advancedSettingsGroup) {
      dom.advancedSettingsGroup.classList.toggle('is-collapsed', state.simpleMode);
    }
    if (dom.simpleModeBar) {
      dom.simpleModeBar.classList.toggle('is-simple-active', state.simpleMode);
    }
    if (dom.toggleSimpleModeBtn) {
      dom.toggleSimpleModeBtn.setAttribute('aria-expanded', String(!state.simpleMode));
      setUiText(
        dom.toggleSimpleModeBtn,
        state.simpleMode ? '⚙️ 展開進階設定' : '🎯 切換極簡模式'
      );
    }
    if (dom.simpleModeTitle) {
      setUiText(
        dom.simpleModeTitle,
        state.simpleMode ? '🎯 已開啟：極簡專注模式' : '🎯 極簡專注模式'
      );
    }
    if (dom.simpleModeDesc) {
      setUiText(
        dom.simpleModeDesc,
        state.simpleMode
          ? '已套用最佳防暴雷 Canvas 動畫與知識急救站設定，直接往下複製前往 Gemini 即可'
          : '收合進階設定，只留核心拍照與一鍵前往 Gemini 按鈕'
      );
    }
    try {
      localStorage.setItem(SIMPLE_STORAGE_KEY, state.simpleMode ? 'on' : 'off');
    } catch (_) {
      // Ignore storage errors
    }
    if (notify) {
      showToast(
        state.simpleMode
          ? '🎯 已切換極簡專注模式（進階選項已收合，隨時可展開）'
          : '⚙️ 已展開完整進階設定'
      );
    }
  }

  function loadSimpleMode() {
    try {
      const saved = localStorage.getItem(SIMPLE_STORAGE_KEY);
      state.simpleMode = saved === 'on';
    } catch (_) {
      state.simpleMode = false;
    }
  }

  function extractCleanText(el) {
    if (!el) return '';
    const clone = el.cloneNode(true);
    clone.querySelectorAll('rt, .zy-rt').forEach((n) => n.remove());
    return (clone.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function setVoicePlayingVisual(playing) {
    if (dom.flowCueBar) {
      dom.flowCueBar.classList.toggle('is-voice-playing', !!playing);
    }
    studyLofiBgm.setVoiceDuck(!!playing);
  }

  function applyBgmEnabled(enabled, notify = false) {
    state.bgmEnabled = !!enabled;
    if (state.bgmEnabled) {
      const ok = studyLofiBgm.start();
      if (!ok) state.bgmEnabled = false;
    } else {
      studyLofiBgm.stop();
    }
    if (dom.bgmToggleBtn) {
      dom.bgmToggleBtn.classList.toggle('is-bgm-on', state.bgmEnabled);
      dom.bgmToggleBtn.setAttribute('aria-pressed', String(state.bgmEnabled));
      setUiText(dom.bgmToggleBtn, state.bgmEnabled ? '🎹 讀書配樂：開' : '🎹 讀書配樂：關');
    }
    try {
      localStorage.setItem(BGM_STORAGE_KEY, state.bgmEnabled ? 'on' : 'off');
    } catch (_) {}
    if (notify) {
      showToast(
        state.bgmEnabled
          ? '🎹 已開啟極簡輕柔鋼琴／Lo-fi 讀書配樂（旁白播放時會自動降音）'
          : '🔇 已靜音讀書配樂'
      );
    }
  }

  function hopMascot() {
    if (!dom.mascotOwlBtn) return;
    if (state.promptConfig.grade === 'highschool') return;
    dom.mascotOwlBtn.classList.remove('is-hop');
    void dom.mascotOwlBtn.offsetWidth;
    dom.mascotOwlBtn.classList.add('is-hop');
  }

  // Non-blocking GPU star/confetti micro-celebration (pointer-events: none, auto-cleans in 820ms)
  function triggerStarBurst(anchorEl, variant = 'gold') {
    if (state.promptConfig.grade === 'highschool') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      const rect = anchorEl && typeof anchorEl.getBoundingClientRect === 'function'
        ? anchorEl.getBoundingClientRect()
        : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const palettes = {
        gold: ['⭐', '✨', '🌟', '🎉', '⭐', '✨', '🌟', '💫'],
        amber: ['✨', '✂️', '⭐', '🧡', '✨', '🌟', '⭐', '💫'],
        cobalt: ['🚀', '✨', '⭐', '💙', '🌟', '✨', '⭐', '💫'],
      };
      const icons = palettes[variant] || palettes.gold;

      const layer = document.createElement('div');
      layer.className = 'star-burst-layer';
      layer.setAttribute('aria-hidden', 'true');
      layer.style.left = `${Math.round(cx)}px`;
      layer.style.top = `${Math.round(cy)}px`;

      icons.forEach((glyph, idx) => {
        const angle = (Math.PI * 2 * idx) / icons.length + (Math.random() * 0.35 - 0.17);
        const dist = 36 + Math.random() * 34;
        const tx = Math.round(Math.cos(angle) * dist);
        const ty = Math.round(Math.sin(angle) * dist - 14);
        const rot = Math.round((Math.random() - 0.5) * 90);
        const span = document.createElement('span');
        span.className = 'star-particle';
        span.textContent = glyph;
        span.style.setProperty('--tx', `${tx}px`);
        span.style.setProperty('--ty', `${ty}px`);
        span.style.setProperty('--rot', `${rot}deg`);
        layer.appendChild(span);
      });

      document.body.appendChild(layer);
      setTimeout(() => {
        if (layer.parentNode) layer.parentNode.removeChild(layer);
      }, 820);
    } catch (_) {
      // Never disrupt user actions if celebration animation fails
    }
  }

  function stopSpeaking() {
    if (state.activeAudio) {
      try {
        state.activeAudio.pause();
        state.activeAudio.currentTime = 0;
      } catch (_) {
        // Ignore audio stop errors
      }
      state.activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {
        // Ignore cancel errors
      }
    }
    state.speakingTarget = null;
    setVoicePlayingVisual(false);
    if (dom.flowSpeakBtn) {
      dom.flowSpeakBtn.classList.remove('is-speaking');
      setUiText(dom.flowSpeakBtn, '🔊 步驟語音導覽');
    }
    if (dom.welcomeVoiceBtn) {
      dom.welcomeVoiceBtn.classList.remove('is-speaking');
      setUiText(dom.welcomeVoiceBtn, '🎧 歡迎導覽');
    }
    if (dom.speakManualBtn) {
      dom.speakManualBtn.classList.remove('is-speaking');
      setUiText(dom.speakManualBtn, '🔊 朗讀本頁說明');
    }
    if (dom.readSampleBtn) {
      dom.readSampleBtn.classList.remove('is-speaking');
      setUiText(dom.readSampleBtn, '🔊 語音讀題');
    }
    document.querySelectorAll('[data-voice-clip]').forEach((btn) => {
      btn.classList.remove('is-speaking');
      if (btn.dataset.voiceLabel) setUiText(btn, btn.dataset.voiceLabel);
    });
  }

  function applyAutoVoiceCues(enabled, notify = false) {
    state.autoVoiceCues = !!enabled;
    if (dom.autoVoiceCueBtn) {
      dom.autoVoiceCueBtn.classList.toggle('is-cue-on', state.autoVoiceCues);
      dom.autoVoiceCueBtn.setAttribute('aria-pressed', String(state.autoVoiceCues));
      setUiText(dom.autoVoiceCueBtn, state.autoVoiceCues ? '🔔 語音鼓勵：開' : '🔕 語音鼓勵：關');
    }
    try {
      localStorage.setItem(AUTO_CUE_STORAGE_KEY, state.autoVoiceCues ? 'on' : 'off');
    } catch (_) {
      // Ignore storage errors
    }
    if (notify) {
      showToast(state.autoVoiceCues ? '🔔 已開啟高中家教語音鼓勵' : '🔕 已暫停自動語音鼓勵（仍可手動點念給我聽）');
    }
  }

  function loadAutoVoiceCues() {
    try {
      const saved = localStorage.getItem(AUTO_CUE_STORAGE_KEY);
      state.autoVoiceCues = saved !== 'off';
    } catch (_) {
      state.autoVoiceCues = true;
    }
  }

  // Primary player: Plays embedded Gemini 3.8 Flash TTS studio MP3 with instant zero-API playback,
  // falling back gracefully to browser speechSynthesis if audio is unavailable.
  function playVoiceClip(clipId, { targetKey, btnEl, idleLabel, fallbackText = '' } = {}) {
    if (targetKey && state.speakingTarget === targetKey) {
      stopSpeaking();
      showToast('已停止語音朗讀');
      return;
    }
    stopSpeaking();

    const src = VOICE_CLIPS[clipId];
    if (!src) {
      if (fallbackText) speakCleanText(fallbackText, targetKey, btnEl, idleLabel);
      return;
    }

    try {
      const audio = new Audio(src);
      state.activeAudio = audio;
      state.speakingTarget = targetKey || clipId;
      setVoicePlayingVisual(true);
      if (btnEl) {
        btnEl.classList.add('is-speaking');
        setUiText(btnEl, '⏹️ 停止朗讀');
      }

      const cleanup = () => {
        if (state.activeAudio === audio) {
          state.activeAudio = null;
          state.speakingTarget = null;
          setVoicePlayingVisual(false);
        }
        if (btnEl) {
          btnEl.classList.remove('is-speaking');
          if (idleLabel) setUiText(btnEl, idleLabel);
        }
      };

      audio.addEventListener('ended', cleanup);
      audio.addEventListener('error', () => {
        cleanup();
        if (fallbackText) {
          speakCleanText(fallbackText, targetKey, btnEl, idleLabel);
        }
      });

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          cleanup();
          if (fallbackText) {
            speakCleanText(fallbackText, targetKey, btnEl, idleLabel);
          }
        });
      }
    } catch (_) {
      stopSpeaking();
      if (fallbackText) speakCleanText(fallbackText, targetKey, btnEl, idleLabel);
    }
  }

  function playEncourageCue(clipId) {
    if (!state.autoVoiceCues) return;
    // Do not interrupt an active manual/welcome narration
    if (state.speakingTarget && !String(state.speakingTarget).startsWith('cue_')) return;
    const src = VOICE_CLIPS[clipId];
    if (!src) return;
    try {
      if (state.activeAudio) {
        state.activeAudio.pause();
        state.activeAudio = null;
      }
      const audio = new Audio(src);
      state.activeAudio = audio;
      state.speakingTarget = clipId;
      setVoicePlayingVisual(true);
      audio.addEventListener('ended', () => {
        if (state.activeAudio === audio) {
          state.activeAudio = null;
          state.speakingTarget = null;
          setVoicePlayingVisual(false);
        }
      });
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (state.activeAudio === audio) {
            state.activeAudio = null;
            state.speakingTarget = null;
            setVoicePlayingVisual(false);
          }
        });
      }
    } catch (_) {
      // Ignore autoplay blocks gracefully
    }
  }

  function speakCleanText(text, targetKey, btnEl, idleLabel) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showToast('目前瀏覽器不支援中文語音朗讀，請直接閱讀畫面說明');
      return;
    }
    if (state.speakingTarget === targetKey) {
      stopSpeaking();
      showToast('已停止語音朗讀');
      return;
    }
    stopSpeaking();
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return;

    try {
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'zh-TW';
      utter.rate = 0.98;
      utter.pitch = 1.0;
      state.speakingTarget = targetKey;
      setVoicePlayingVisual(true);
      if (btnEl) {
        btnEl.classList.add('is-speaking');
        setUiText(btnEl, '⏹️ 停止朗讀');
      }
      utter.onend = () => {
        if (state.speakingTarget === targetKey) {
          state.speakingTarget = null;
          setVoicePlayingVisual(false);
          if (btnEl) {
            btnEl.classList.remove('is-speaking');
            setUiText(btnEl, idleLabel);
          }
        }
      };
      utter.onerror = () => {
        stopSpeaking();
      };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      stopSpeaking();
      showToast('無法啟動中文語音朗讀');
    }
  }

  function updateActiveSubjectBadge(subjectKey) {
    if (!dom.activeSubjectBadge) return;
    const info = SUBJECT_CATALOG[subjectKey] || SUBJECT_CATALOG.auto;
    setUiText(dom.activeSubjectBadge, subjectKey === 'auto' ? '✨ AI 自動判斷' : `科目：${info.name}`);
    dom.activeSubjectBadge.style.setProperty('--badge-color', `var(--subj-${subjectKey})`);
  }

  // --------------------------------------------------------------------------
  // Utilities: Toast & Color-Coded Stepper
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    setUiText(dom.toast, message);
    dom.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('is-visible');
    }, 2600);
  }

  const STAGE_GUIDANCE = {
    1: '步驟 1（深海青）：請選擇科目（或保持 AI 自動判斷）並上傳／拍下題目圖片',
    2: '步驟 2（琥珀橘）：裁切題目或用白筆遮答案後，點橘色「下載整理好的題目圖」',
    3: '步驟 3（學院靛藍）：準備完成！點靛藍色內定按鈕「複製並前往 Gemini ↗」，貼上圖片與指令開始學習',
  };

  function updateStepper(stage) {
    const prevStage = state.currentStage;
    state.currentStage = stage;
    const items = [dom.stepNav1, dom.stepNav2, dom.stepNav3];
    items.forEach((el, idx) => {
      const stepNum = idx + 1;
      el.classList.remove('is-active', 'is-done');
      const numBadge = el.querySelector('.step-num');
      if (stepNum < stage) {
        el.classList.add('is-done');
        if (numBadge) numBadge.textContent = '✓';
      } else if (stepNum === stage) {
        el.classList.add('is-active');
        if (numBadge) numBadge.textContent = String(stepNum);
      } else {
        if (numBadge) numBadge.textContent = String(stepNum);
      }
    });

    if (dom.flowCueBar) {
      dom.flowCueBar.dataset.stage = String(stage);
    }
    if (dom.flowCueText) {
      setUiText(dom.flowCueText, STAGE_GUIDANCE[stage] || STAGE_GUIDANCE[1]);
    }
    if (dom.imagePanel) {
      dom.imagePanel.classList.toggle('is-editing', stage >= 2);
    }
    if (dom.imagePanelBadge) {
      dom.imagePanelBadge.classList.toggle('is-amber', stage >= 2);
    }
    if (dom.promptPanel) {
      dom.promptPanel.classList.toggle('is-focus-stage', stage === 3);
    }

    // Single-focus gentle breathing glow on the 1 next recommended button
    if (dom.pickFileBtn) dom.pickFileBtn.classList.toggle('is-next-focus', stage === 1);
    if (dom.downloadImageBtn) dom.downloadImageBtn.classList.toggle('is-next-focus', stage === 2);
    if (dom.launchGeminiBtn) dom.launchGeminiBtn.classList.toggle('is-next-focus', stage === 3);

    if (stage !== prevStage) {
      hopMascot();
    }
  }

  // --------------------------------------------------------------------------
  // Subject & Dynamic Topic Selector (with 100% Bopomofo-annotated chips)
  // --------------------------------------------------------------------------
  function populateTopicOptions(subjectKey, keepTopic) {
    const info = SUBJECT_CATALOG[subjectKey] || SUBJECT_CATALOG.auto;
    dom.topicSelect.innerHTML = '';
    info.topics.forEach((opt) => {
      const el = document.createElement('option');
      el.value = opt.value;
      el.textContent = opt.label;
      dom.topicSelect.appendChild(el);
    });
    const hasMatch = keepTopic && info.topics.some((t) => t.value === keepTopic);
    state.promptConfig.topic = hasMatch ? keepTopic : 'auto';
    dom.topicSelect.value = state.promptConfig.topic;

    if (dom.topicChips) {
      dom.topicChips.innerHTML = '';
      info.topics.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-chip';
        btn.dataset.topic = opt.value;
        const selected = opt.value === state.promptConfig.topic;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
        setUiText(btn, opt.label);
        btn.addEventListener('click', () => {
          state.promptConfig.topic = opt.value;
          dom.topicSelect.value = opt.value;
          dom.topicChips.querySelectorAll('.option-chip').forEach((c) => {
            const on = c.dataset.topic === opt.value;
            c.classList.toggle('is-selected', on);
            c.setAttribute('aria-pressed', String(on));
          });
          state.userEditedPrompt = false;
          updatePromptOutput();
        });
        dom.topicChips.appendChild(btn);
      });
    }
  }

  function setSubject(subjectKey, showNotice = false) {
    if (!SUBJECT_CATALOG[subjectKey]) subjectKey = 'auto';
    state.promptConfig.subject = subjectKey;
    dom.subjectSelect.value = subjectKey;

    dom.subjectChips.querySelectorAll('.subject-chip').forEach((chip) => {
      const selected = chip.dataset.subject === subjectKey;
      chip.classList.toggle('is-selected', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });

    updateActiveSubjectBadge(subjectKey);
    populateTopicOptions(subjectKey, false);
    state.userEditedPrompt = false;
    updatePromptOutput();
    savePreferences();

    if (showNotice) {
      const label = SUBJECT_CATALOG[subjectKey].name;
      showToast(`已切換科目欄位：${label}`);
    }
  }

  // --------------------------------------------------------------------------
  // Image Loading (File, Drag & Drop, Paste, Camera, Multi-Subject Samples)
  // --------------------------------------------------------------------------
  function loadImageFromSource(src, label, sampleKind = null) {
    const img = new Image();
    img.onload = () => {
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      const scale = Math.min(1, MAX_CANVAS_SIDE / Math.max(w, h));
      w = Math.max(1, Math.round(w * scale));
      h = Math.max(1, Math.round(h * scale));

      baseCanvas.width = w;
      baseCanvas.height = h;
      baseCtx.clearRect(0, 0, w, h);
      baseCtx.drawImage(img, 0, 0, w, h);

      overlayCanvas.width = w;
      overlayCanvas.height = h;
      overlayCtx.clearRect(0, 0, w, h);

      state.hasImage = true;
      state.originalDataUrl = baseCanvas.toDataURL('image/png');
      state.history = [];
      state.usedHighlight = false;
      state.usedMask = false;
      state.cropCount = 0;
      state.activeSampleKind = sampleKind;
      if (dom.nextCropBar) dom.nextCropBar.classList.add('is-hidden');
      if (dom.readSampleBtn) {
        const hasAudio = !!(sampleKind && (VOICE_CLIPS[`sample_${sampleKind}`] || SAMPLE_VOICE_TEXTS[sampleKind]));
        dom.readSampleBtn.classList.toggle('is-hidden', !hasAudio);
      }
      resetFiltersState(false);
      setActiveTool(null);

      dom.uploadZone.classList.add('is-hidden');
      dom.editorShell.classList.remove('is-hidden');
      dom.changePhotoBtn.style.display = 'inline-flex';
      dom.changePhotoBtn.classList.remove('is-hidden');

      renderComposite();
      updateUndoButton();
      updateStepper(2);
      if (label) showToast(`已載入：${label}`);
    };
    img.onerror = () => {
      showToast('無法讀取這張圖片，請換一張再試試看');
    };
    img.src = src;
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('請選擇圖片檔案（JPG、PNG、WEBP 等）');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      loadImageFromSource(e.target.result, file.name || '題目照片');
    };
    reader.readAsDataURL(file);
  }

  // Dynamically draw realistic Taiwanese Senior High (10-12) multi-subject exam worksheets
  function generateSampleProblem(kind) {
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 680;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#eef3fa';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(42, 36, c.width - 84, c.height - 72);
    ctx.strokeStyle = '#c9d6e8';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 36, c.width - 84, c.height - 72);

    const drawLine = (text, x, y, fontSize, fontWeight, color) => {
      ctx.fillStyle = color;
      ctx.font = `${fontWeight} ${fontSize}px "Noto Sans TC", sans-serif`;
      ctx.fillText(text, x, y);
    };

    if (kind === 'math_trig') {
      drawLine('高中一年級數學段考練習 — 三角比與正弦／餘弦定理', 74, 96, 24, '700', '#141f33');
      ctx.strokeStyle = '#d7e0ee';
      ctx.beginPath(); ctx.moveTo(74, 118); ctx.lineTo(886, 118); ctx.stroke();

      drawLine('如右圖，在 △ABC 中，已知：', 74, 180, 21, '600', '#1e293b');
      drawLine('AB = 7、AC = 8，且夾角 ∠A = 60°。', 92, 232, 21, '500', '#1e293b');
      drawLine('請問：', 74, 304, 22, '700', '#141f33');
      drawLine('(1) 利用餘弦定理求對邊 BC 的長度。', 92, 360, 21, '600', '#141f33');
      drawLine('(2) 求 △ABC 的外接圓半徑 R。', 92, 416, 21, '600', '#141f33');
      drawLine('(3) 求 △ABC 的面積（以最簡根式表示）。', 92, 472, 21, '600', '#141f33');

      const Ax = 620, Ay = 485;
      const Cx = 860, Cy = 485;
      const Bx = Ax + 210 * Math.cos(Math.PI / 3), By = Ay - 210 * Math.sin(Math.PI / 3);
      ctx.fillStyle = '#eaeefc';
      ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Cx, Cy); ctx.lineTo(Bx, By); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3b4cc0'; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = '#c86b0d'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(Bx, By); ctx.lineTo(Cx, Cy); ctx.stroke();

      drawLine('A (60°)', Ax - 36, Ay + 30, 19, '700', '#141f33');
      drawLine('C', Cx + 10, Cy + 10, 21, '700', '#141f33');
      drawLine('B', Bx - 8, By - 14, 21, '700', '#141f33');
      drawLine('AB = 7', (Ax + Bx) / 2 - 72, (Ay + By) / 2, 19, '700', '#0e7490');
      drawLine('AC = 8', (Ax + Cx) / 2 - 28, Ay + 30, 19, '700', '#0e7490');
      drawLine('BC = ?', (Bx + Cx) / 2 + 12, (By + Cy) / 2, 19, '700', '#c86b0d');

      state.promptConfig.grade = 'g10';
      state.promptConfig.subject = 'math';
      loadImageFromSource(c.toDataURL('image/png'), '高一數學範例：三角比與正餘弦定理', 'math_trig');
    } else if (kind === 'math_calc') {
      drawLine('高中三年級選修數甲練習 — 導數切線與函數極值', 74, 96, 24, '700', '#141f33');
      ctx.strokeStyle = '#d7e0ee';
      ctx.beginPath(); ctx.moveTo(74, 118); ctx.lineTo(886, 118); ctx.stroke();

      drawLine('設三次函數 f(x) = x³ − 3x² − 9x + 5：', 74, 178, 22, '700', '#141f33');
      drawLine('(1) 請利用一階導數 f\'(x) 求遞增／遞減區間', 84, 238, 20, '600', '#1e293b');
      drawLine('    以及局部極大值與局部極小值。', 84, 276, 20, '600', '#1e293b');
      drawLine('(2) 求曲線在 x = 2 處的切線斜率與切線方程式。', 84, 336, 20, '600', '#1e293b');
      drawLine('(3) 利用二階導數 f\'\'(x) 求出反曲點坐標。', 84, 396, 20, '600', '#1e293b');

      const ox = 695, oy = 380;
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(540, oy); ctx.lineTo(860, oy); ctx.moveTo(ox, 170); ctx.lineTo(ox, 560); ctx.stroke();
      ctx.strokeStyle = '#3b4cc0'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const x = -2.4 + (6.6 * i) / 100;
        const y = (x * x * x - 3 * x * x - 9 * x + 5) * 6.5;
        const px = ox + x * 34, py = oy - y;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = '#c73e3a';
      ctx.beginPath(); ctx.arc(ox + 34, oy + 6 * 6.5, 6, 0, Math.PI * 2); ctx.fill();
      drawLine('反曲點 ?', ox + 46, oy + 46, 17, '700', '#c73e3a');
      drawLine('y = f(x)', 775, 208, 18, '700', '#3b4cc0');

      state.promptConfig.grade = 'g12';
      state.promptConfig.subject = 'math';
      loadImageFromSource(c.toDataURL('image/png'), '高三數甲範例：導數切線與函數極值', 'math_calc');
    } else if (kind === 'science_physics') {
      drawLine('高中二年級物理段考練習 — 斜面受力分析與牛頓第二定律', 74, 96, 24, '700', '#141f33');
      ctx.strokeStyle = '#d7e0ee';
      ctx.beginPath(); ctx.moveTo(74, 118); ctx.lineTo(886, 118); ctx.stroke();

      drawLine('質量 m = 5 kg 的木塊置於傾角 θ = 37° 的粗糙斜面上，', 74, 172, 20, '500', '#1e293b');
      drawLine('已知木塊與斜面間動摩擦係數 μₖ = 0.25，重力加速度 g = 10 m/s²', 74, 214, 20, '500', '#1e293b');
      drawLine('（sin 37° = 0.6，cos 37° = 0.8）。', 74, 254, 19, '600', '#0e7490');

      ctx.fillStyle = '#eef4ff';
      ctx.beginPath(); ctx.moveTo(520, 495); ctx.lineTo(860, 495); ctx.lineTo(860, 260); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#141f33'; ctx.lineWidth = 3; ctx.stroke();
      ctx.save();
      ctx.translate(705, 368);
      ctx.rotate(-34.6 * Math.PI / 180);
      ctx.fillStyle = '#fef1e1'; ctx.strokeStyle = '#c86b0d'; ctx.lineWidth = 2.8;
      ctx.fillRect(-36, -42, 72, 42); ctx.strokeRect(-36, -42, 72, 42);
      ctx.fillStyle = '#9a5008'; ctx.font = '700 18px "Noto Sans TC", sans-serif';
      ctx.fillText('5 kg', -18, -14);
      ctx.restore();
      ctx.strokeStyle = '#c73e3a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(695, 355); ctx.lineTo(695, 445); ctx.stroke();
      drawLine('mg', 704, 438, 18, '700', '#c73e3a');
      drawLine('37°', 575, 484, 18, '700', '#3b4cc0');

      drawLine('(1) 請畫出木塊力圖，求沿斜面下滑分力、', 74, 345, 20, '600', '#141f33');
      drawLine('    正向力 N 與動摩擦力 fₖ 各為多少牛頓？', 74, 385, 20, '600', '#141f33');
      drawLine('(2) 求木塊沿斜面下滑的加速度 a（m/s²）。', 74, 445, 20, '600', '#141f33');

      state.promptConfig.grade = 'g11';
      state.promptConfig.subject = 'science';
      loadImageFromSource(c.toDataURL('image/png'), '高二物理範例：斜面受力與牛頓第二定律', 'science_physics');
    } else if (kind === 'science_chem') {
      drawLine('高中二年級化學段考練習 — 酸鹼中和滴定與莫耳濃度', 74, 96, 24, '700', '#141f33');
      ctx.strokeStyle = '#d7e0ee';
      ctx.beginPath(); ctx.moveTo(74, 118); ctx.lineTo(886, 118); ctx.stroke();

      drawLine('取 25.0 mL 未知濃度的鹽酸（HCl）溶液於錐形瓶中，', 74, 174, 20, '500', '#1e293b');
      drawLine('以 0.10 M 氫氧化鈉（NaOH）標準溶液進行滴定，', 74, 218, 20, '500', '#1e293b');
      drawLine('達當量點（pH = 7）時共消耗 NaOH 溶液 30.0 mL。', 74, 262, 20, '600', '#0e7490');

      const gx = 560, gy = 475;
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, 180); ctx.lineTo(gx, gy); ctx.lineTo(860, gy); ctx.stroke();
      ctx.strokeStyle = '#3b4cc0'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(gx + 10, gy - 32);
      ctx.bezierCurveTo(gx + 115, gy - 38, gx + 135, gy - 55, gx + 145, gy - 145);
      ctx.bezierCurveTo(gx + 155, gy - 235, gx + 175, gy - 250, gx + 280, gy - 258);
      ctx.stroke();
      ctx.fillStyle = '#c86b0d';
      ctx.beginPath(); ctx.arc(gx + 145, gy - 145, 6, 0, Math.PI * 2); ctx.fill();
      drawLine('當量點 (30 mL, pH=7)', gx + 158, gy - 140, 15, '700', '#c86b0d');
      drawLine('pH', gx - 34, 195, 17, '700', '#475569');
      drawLine('V(NaOH) mL', gx + 175, gy + 28, 16, '700', '#475569');

      drawLine('(1) 請計算原鹽酸溶液的體積莫耳濃度（M）。', 74, 348, 20, '600', '#141f33');
      drawLine('(2) 若滴定前先在錐形瓶加入 50 mL 蒸餾水稀釋，', 74, 412, 20, '600', '#141f33');
      drawLine('    達當量點所需 NaOH 體積會改變嗎？為什麼？', 74, 452, 20, '600', '#141f33');

      state.promptConfig.grade = 'g11';
      state.promptConfig.subject = 'science';
      loadImageFromSource(c.toDataURL('image/png'), '高二化學範例：酸鹼滴定與莫耳濃度', 'science_chem');
    } else if (kind === 'chinese') {
      drawLine('高中二年級國文練習 — 古文十五《師說》文言文與論證', 74, 96, 24, '700', '#141f33');
      ctx.strokeStyle = '#d7e0ee';
      ctx.beginPath(); ctx.moveTo(74, 118); ctx.lineTo(886, 118); ctx.stroke();

      ctx.fillStyle = '#f8f9fc';
      ctx.fillRect(74, 140, 812, 186);
      ctx.strokeStyle = '#cbd5e1';
      ctx.strokeRect(74, 140, 812, 186);

      drawLine('古之學者必有師。師者，所以傳道、受業、解惑也。', 94, 194, 21, '500', '#141f33');
      drawLine('人非生而知之者，孰能無惑？惑而不從師，其為惑也，終不解矣。', 94, 250, 21, '500', '#141f33');
      drawLine('—— 韓愈《師說》', 670, 302, 18, '600', '#41516b');

      drawLine('（　）1. 文中「師者，所以傳道、受業、解惑也」的「所以」，意義最接近何者？', 74, 392, 20, '600', '#141f33');
      drawLine('(A) ……的原因　(B) 用來……的人　(C) 因此、結果　(D) 雖然如此', 96, 446, 19, '500', '#1e293b');
      drawLine('2. 請分析作者如何運用「設問」與「頂真」修辭，層層推論從師求學的必要性。', 74, 522, 20, '600', '#141f33');

      state.promptConfig.grade = 'g11';
      state.promptConfig.subject = 'chinese';
      loadImageFromSource(c.toDataURL('image/png'), '高二國文範例：《師說》文言文與論證', 'chinese');
    } else {
      ctx.fillStyle = '#141f33';
      ctx.font = 'bold 25px "Noto Sans TC", sans-serif';
      ctx.fillText('Senior High English (GSAT) — Participles & Subjunctive Mood', 74, 96);
      ctx.strokeStyle = '#d7e0ee';
      ctx.beginPath(); ctx.moveTo(74, 118); ctx.lineTo(886, 118); ctx.stroke();

      drawLine('Choose the Best Answer（學測文法精選）：', 74, 174, 22, '600', '#141f33');

      ctx.fillStyle = '#141f33';
      ctx.font = '500 22px "Noto Sans TC", sans-serif';
      ctx.fillText('1. ______ in the mountains for three hours, the hikers finally', 90, 240);
      ctx.fillText('   spotted a wooden cabin.', 114, 276);
      ctx.fillText('   (A) Walking    (B) Walked    (C) Having walked    (D) To walk', 114, 322);

      ctx.fillText('2. Had she left ten minutes earlier, she ______ the last', 90, 408);
      ctx.fillText('   express train.', 114, 444);
      ctx.fillText('   (A) would catch  (B) would have caught  (C) caught  (D) will catch', 114, 490);

      drawLine('提示：觀察第 1 題動作先後時序（完成分詞構句），與第 2 題與過去事實相反之倒裝假設語氣', 90, 574, 17.5, '500', '#687891');

      state.promptConfig.grade = 'g12';
      state.promptConfig.subject = 'english';
      loadImageFromSource(c.toDataURL('image/png'), '高三英文範例：分詞構句與假設語氣', 'english');
    }

    updateActiveSubjectBadge(state.promptConfig.subject);
    syncPromptControlsToState();
  }

  // --------------------------------------------------------------------------
  // Canvas Rendering, Filters, History (Undo / Reset)
  // --------------------------------------------------------------------------
  function getFilterString() {
    const { brightness, contrast, grayscale } = state.filters;
    return `brightness(${brightness}%) contrast(${contrast}%) grayscale(${grayscale}%)`;
  }

  function renderComposite(targetCanvas = dom.editorCanvas, targetCtx = editorCtx) {
    if (!state.hasImage) return;
    targetCanvas.width = baseCanvas.width;
    targetCanvas.height = baseCanvas.height;

    const rad = ((state.filters.fineAngle || 0) * Math.PI) / 180;

    targetCtx.save();
    targetCtx.fillStyle = '#ffffff';
    targetCtx.fillRect(0, 0, targetCanvas.width, targetCanvas.height);
    if (rad !== 0) {
      targetCtx.translate(targetCanvas.width / 2, targetCanvas.height / 2);
      targetCtx.rotate(rad);
      targetCtx.translate(-targetCanvas.width / 2, -targetCanvas.height / 2);
    }
    targetCtx.filter = getFilterString();
    targetCtx.drawImage(baseCanvas, 0, 0);
    targetCtx.restore();

    targetCtx.save();
    if (rad !== 0) {
      targetCtx.translate(targetCanvas.width / 2, targetCanvas.height / 2);
      targetCtx.rotate(rad);
      targetCtx.translate(-targetCanvas.width / 2, -targetCanvas.height / 2);
    }
    targetCtx.drawImage(overlayCanvas, 0, 0);
    targetCtx.restore();

    if (targetCanvas === dom.editorCanvas) {
      const angleTag = state.filters.fineAngle ? ` ｜ 微調 ${state.filters.fineAngle > 0 ? '+' : ''}${state.filters.fineAngle}°` : '';
      setUiText(dom.imageMeta, `尺寸 ${baseCanvas.width} × ${baseCanvas.height} px${angleTag}`);
      if (state.activeTool === 'crop') {
        renderCropBox();
      }
    }
  }

  // Bake fine angle into both layers before cropping, drawing, or 90° rotating so coordinates stay exact
  function bakeFineAngleIfNeeded() {
    const angle = state.filters.fineAngle || 0;
    if (!state.hasImage || angle === 0) return;
    pushHistory();
    const rad = (angle * Math.PI) / 180;
    const bakeLayer = (srcCanvas, fillBg) => {
      const tmp = document.createElement('canvas');
      tmp.width = srcCanvas.width;
      tmp.height = srcCanvas.height;
      const tCtx = tmp.getContext('2d');
      if (fillBg) {
        tCtx.fillStyle = '#ffffff';
        tCtx.fillRect(0, 0, tmp.width, tmp.height);
      }
      tCtx.translate(tmp.width / 2, tmp.height / 2);
      tCtx.rotate(rad);
      tCtx.drawImage(srcCanvas, -srcCanvas.width / 2, -srcCanvas.height / 2);
      const sCtx = srcCanvas.getContext('2d');
      sCtx.clearRect(0, 0, srcCanvas.width, srcCanvas.height);
      sCtx.drawImage(tmp, 0, 0);
    };
    bakeLayer(baseCanvas, true);
    bakeLayer(overlayCanvas, false);
    state.filters.fineAngle = 0;
    if (dom.fineAngleSlider) dom.fineAngleSlider.value = '0';
    if (dom.fineAngleVal) dom.fineAngleVal.textContent = '0°';
    renderComposite();
  }

  function pushHistory() {
    if (!state.hasImage) return;
    state.history.push({
      base: baseCanvas.toDataURL('image/png'),
      overlay: overlayCanvas.toDataURL('image/png'),
      width: baseCanvas.width,
      height: baseCanvas.height,
    });
    if (state.history.length > MAX_HISTORY) {
      state.history.shift();
    }
    updateUndoButton();
  }

  function updateUndoButton() {
    dom.undoBtn.disabled = state.history.length === 0;
  }

  function undoLastAction() {
    if (state.history.length === 0) return;
    const snap = state.history.pop();
    const imgBase = new Image();
    const imgOverlay = new Image();
    let loaded = 0;

    const done = () => {
      loaded += 1;
      if (loaded < 2) return;
      baseCanvas.width = snap.width;
      baseCanvas.height = snap.height;
      baseCtx.clearRect(0, 0, snap.width, snap.height);
      baseCtx.drawImage(imgBase, 0, 0);

      overlayCanvas.width = snap.width;
      overlayCanvas.height = snap.height;
      overlayCtx.clearRect(0, 0, snap.width, snap.height);
      overlayCtx.drawImage(imgOverlay, 0, 0);

      renderComposite();
      updateUndoButton();
      showToast('已復原上一步');
    };

    imgBase.onload = done;
    imgOverlay.onload = done;
    imgBase.src = snap.base;
    imgOverlay.src = snap.overlay;
  }

  function resetToOriginal() {
    if (!state.originalDataUrl) return;
    loadImageFromSource(state.originalDataUrl, '已還原為原始圖片');
  }

  function resetFiltersState(shouldRender = true) {
    state.filters = { brightness: 100, contrast: 100, grayscale: 0, fineAngle: 0 };
    dom.brightnessSlider.value = '100';
    dom.contrastSlider.value = '100';
    dom.grayscaleSlider.value = '0';
    if (dom.fineAngleSlider) dom.fineAngleSlider.value = '0';
    dom.brightnessVal.textContent = '100%';
    dom.contrastVal.textContent = '100%';
    dom.grayscaleVal.textContent = '0%';
    if (dom.fineAngleVal) dom.fineAngleVal.textContent = '0°';
    if (shouldRender) renderComposite();
  }

  function applyExamEnhancePreset() {
    state.filters.brightness = 114;
    state.filters.contrast = 138;
    state.filters.grayscale = 100;
    dom.brightnessSlider.value = '114';
    dom.contrastSlider.value = '138';
    dom.grayscaleSlider.value = '100';
    dom.brightnessVal.textContent = '114%';
    dom.contrastVal.textContent = '138%';
    dom.grayscaleVal.textContent = '100%';
    renderComposite();
    showToast('已套用考卷清晰模式（紅筆標記仍會保留彩色）');
  }

  // --------------------------------------------------------------------------
  // Rotate 90° Left / Right
  // --------------------------------------------------------------------------
  function rotateCanvas90(direction) {
    if (!state.hasImage) return;
    bakeFineAngleIfNeeded();
    setActiveTool(null);
    pushHistory();

    const rotateLayer = (srcCanvas) => {
      const tmp = document.createElement('canvas');
      tmp.width = srcCanvas.height;
      tmp.height = srcCanvas.width;
      const tCtx = tmp.getContext('2d');
      tCtx.translate(tmp.width / 2, tmp.height / 2);
      tCtx.rotate((direction * Math.PI) / 2);
      tCtx.drawImage(srcCanvas, -srcCanvas.width / 2, -srcCanvas.height / 2);
      srcCanvas.width = tmp.width;
      srcCanvas.height = tmp.height;
      srcCanvas.getContext('2d').drawImage(tmp, 0, 0);
    };

    rotateLayer(baseCanvas);
    rotateLayer(overlayCanvas);
    renderComposite();
    showToast(direction > 0 ? '已向右旋轉 90°' : '已向左旋轉 90°');
  }

  // --------------------------------------------------------------------------
  // Tool Modes (Crop, Red Pen Highlight, White Mask Eraser)
  // --------------------------------------------------------------------------
  function setActiveTool(tool) {
    if (tool) bakeFineAngleIfNeeded();
    state.activeTool = tool;

    dom.toolCrop.classList.toggle('is-active', tool === 'crop');
    dom.toolHighlight.classList.toggle('is-active', tool === 'highlight');
    dom.toolMask.classList.toggle('is-active', tool === 'mask');

    dom.cropSubbar.classList.toggle('is-hidden', tool !== 'crop');
    dom.cropOverlay.classList.toggle('is-hidden', tool !== 'crop');

    const isDraw = tool === 'highlight' || tool === 'mask';
    dom.drawSubbar.classList.toggle('is-hidden', !isDraw);
    dom.drawSubbar.classList.toggle('is-highlight-tint', tool === 'highlight');
    dom.drawSubbar.classList.toggle('is-mask-tint', tool === 'mask');
    if (dom.toolDemoHighlight) dom.toolDemoHighlight.classList.toggle('is-hidden', tool !== 'highlight');
    if (dom.toolDemoMask) dom.toolDemoMask.classList.toggle('is-hidden', tool !== 'mask');
    dom.editorCanvas.classList.toggle('cursor-draw', isDraw);

    if (tool === 'crop') {
      state.crop = { x: 0.08, y: 0.08, w: 0.84, h: 0.84 };
      renderCropBox();
    } else if (tool === 'highlight') {
      if (dom.drawToolVoiceBtn) dom.drawToolVoiceBtn.dataset.voiceClip = 'tool_highlight';
      setUiText(dom.drawTipText, '紅筆模式：在圖片上圈出想問的那一題或卡關處');
    } else if (tool === 'mask') {
      if (dom.drawToolVoiceBtn) dom.drawToolVoiceBtn.dataset.voiceClip = 'tool_mask';
      setUiText(dom.drawTipText, '白筆遮蓋模式：塗掉已經寫好的答案、草稿或姓名');
    }
  }

  // --------------------------------------------------------------------------
  // Interactive Crop Box (Mouse + Touch Pointer Events)
  // --------------------------------------------------------------------------
  function renderCropBox() {
    const { x, y, w, h } = state.crop;
    dom.cropBox.style.left = `${x * 100}%`;
    dom.cropBox.style.top = `${y * 100}%`;
    dom.cropBox.style.width = `${w * 100}%`;
    dom.cropBox.style.height = `${h * 100}%`;
  }

  let cropDrag = null;
  function onCropPointerDown(e) {
    if (state.activeTool !== 'crop') return;
    e.preventDefault();
    const handle = e.target.dataset.handle || 'move';
    const rect = dom.editorCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    cropDrag = {
      handle,
      startX: e.clientX,
      startY: e.clientY,
      rect,
      initial: { ...state.crop },
    };
    window.addEventListener('pointermove', onCropPointerMove);
    window.addEventListener('pointerup', onCropPointerUp);
  }

  function onCropPointerMove(e) {
    if (!cropDrag) return;
    const dx = (e.clientX - cropDrag.startX) / cropDrag.rect.width;
    const dy = (e.clientY - cropDrag.startY) / cropDrag.rect.height;
    const init = cropDrag.initial;
    const minSize = 0.08;

    let { x, y, w, h } = init;

    if (cropDrag.handle === 'move') {
      x = Math.min(Math.max(0, init.x + dx), 1 - init.w);
      y = Math.min(Math.max(0, init.y + dy), 1 - init.h);
    } else {
      if (cropDrag.handle.includes('w')) {
        const nextX = Math.min(Math.max(0, init.x + dx), init.x + init.w - minSize);
        w = init.w + (init.x - nextX);
        x = nextX;
      }
      if (cropDrag.handle.includes('e')) {
        w = Math.min(Math.max(minSize, init.w + dx), 1 - x);
      }
      if (cropDrag.handle.includes('n')) {
        const nextY = Math.min(Math.max(0, init.y + dy), init.y + init.h - minSize);
        h = init.h + (init.y - nextY);
        y = nextY;
      }
      if (cropDrag.handle.includes('s')) {
        h = Math.min(Math.max(minSize, init.h + dy), 1 - y);
      }
    }

    state.crop = { x, y, w, h };
    renderCropBox();
  }

  function onCropPointerUp() {
    cropDrag = null;
    window.removeEventListener('pointermove', onCropPointerMove);
    window.removeEventListener('pointerup', onCropPointerUp);
  }

  function applyCrop() {
    if (!state.hasImage) return;
    pushHistory();

    const sx = Math.round(state.crop.x * baseCanvas.width);
    const sy = Math.round(state.crop.y * baseCanvas.height);
    const sw = Math.max(24, Math.round(state.crop.w * baseCanvas.width));
    const sh = Math.max(24, Math.round(state.crop.h * baseCanvas.height));

    const cropLayer = (srcCanvas) => {
      const tmp = document.createElement('canvas');
      tmp.width = sw;
      tmp.height = sh;
      tmp.getContext('2d').drawImage(srcCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
      srcCanvas.width = sw;
      srcCanvas.height = sh;
      srcCanvas.getContext('2d').drawImage(tmp, 0, 0);
    };

    cropLayer(baseCanvas);
    cropLayer(overlayCanvas);
    setActiveTool(null);
    renderComposite();

    state.cropCount += 1;
    if (dom.nextCropBar && dom.nextCropText) {
      setUiText(
        dom.nextCropText,
        `✂️ 已從這張考卷裁出第 ${state.cropCount} 題！同一張考卷還有其他題目嗎？`
      );
      dom.nextCropBar.classList.remove('is-hidden');
    }
    showToast(`已完成第 ${state.cropCount} 題裁切！下載或存進錯題本後，可一鍵繼續裁下一題`);
    triggerStarBurst(dom.nextCropBar || dom.downloadImageBtn, 'amber');
    hopMascot();
    playEncourageCue('cue_crop_done');
  }

  // Upgrade 3: Return to the full original exam sheet (preserving clarity filters) and enter Crop immediately
  function continueNextCropFromSheet() {
    if (!state.originalDataUrl) {
      showToast('目前沒有可返回的原始考卷照片');
      return;
    }
    const img = new Image();
    img.onload = () => {
      baseCanvas.width = img.width;
      baseCanvas.height = img.height;
      baseCtx.clearRect(0, 0, img.width, img.height);
      baseCtx.drawImage(img, 0, 0);

      overlayCanvas.width = img.width;
      overlayCanvas.height = img.height;
      overlayCtx.clearRect(0, 0, img.width, img.height);

      state.usedHighlight = false;
      state.usedMask = false;
      state.history = [];
      updateUndoButton();
      renderComposite();
      setActiveTool('crop');
      updateStepper(2);
      state.userEditedPrompt = false;
      updatePromptOutput();
      showToast(`已回到完整考卷！請框出第 ${state.cropCount + 1} 題（已保留清晰度設定）`);
    };
    img.src = state.originalDataUrl;
  }

  // --------------------------------------------------------------------------
  // Freehand Drawing (Highlight Red Pen / White Mask Brush)
  // --------------------------------------------------------------------------
  let isDrawing = false;
  let lastDrawPt = null;

  function getCanvasPoint(e) {
    const rect = dom.editorCanvas.getBoundingClientRect();
    const scaleX = baseCanvas.width / rect.width;
    const scaleY = baseCanvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      scale: (scaleX + scaleY) / 2,
    };
  }

  function onCanvasPointerDown(e) {
    if (state.activeTool !== 'highlight' && state.activeTool !== 'mask') return;
    e.preventDefault();
    pushHistory();
    isDrawing = true;
    const pt = getCanvasPoint(e);
    lastDrawPt = pt;

    const strokeW = Math.max(4, state.brushSize * pt.scale * 0.75);
    overlayCtx.save();
    overlayCtx.lineCap = 'round';
    overlayCtx.lineJoin = 'round';
    overlayCtx.lineWidth = strokeW;

    if (state.activeTool === 'highlight') {
      overlayCtx.strokeStyle = 'rgba(220, 48, 38, 0.85)';
      state.usedHighlight = true;
    } else {
      overlayCtx.strokeStyle = '#ffffff';
      state.usedMask = true;
    }

    overlayCtx.beginPath();
    overlayCtx.moveTo(pt.x, pt.y);
    overlayCtx.lineTo(pt.x + 0.1, pt.y + 0.1);
    overlayCtx.stroke();
    overlayCtx.restore();

    dom.editorCanvas.setPointerCapture(e.pointerId);
    renderComposite();
  }

  function onCanvasPointerMove(e) {
    if (!isDrawing || !lastDrawPt) return;
    e.preventDefault();
    const pt = getCanvasPoint(e);
    const strokeW = Math.max(4, state.brushSize * pt.scale * 0.75);

    overlayCtx.save();
    overlayCtx.lineCap = 'round';
    overlayCtx.lineJoin = 'round';
    overlayCtx.lineWidth = strokeW;
    overlayCtx.strokeStyle =
      state.activeTool === 'highlight' ? 'rgba(220, 48, 38, 0.85)' : '#ffffff';

    overlayCtx.beginPath();
    overlayCtx.moveTo(lastDrawPt.x, lastDrawPt.y);
    overlayCtx.lineTo(pt.x, pt.y);
    overlayCtx.stroke();
    overlayCtx.restore();

    lastDrawPt = pt;
    renderComposite();
  }

  function onCanvasPointerUp(e) {
    if (!isDrawing) return;
    isDrawing = false;
    lastDrawPt = null;
    try {
      dom.editorCanvas.releasePointerCapture(e.pointerId);
    } catch (_) {
      // Ignore if pointer capture already released
    }
    if (!state.userEditedPrompt) {
      updatePromptOutput();
    }
  }

  // --------------------------------------------------------------------------
  // Export: Download PNG & Copy Image to Clipboard
  // --------------------------------------------------------------------------
  function buildExportCanvas() {
    const out = document.createElement('canvas');
    const outCtx = out.getContext('2d');
    renderComposite(out, outCtx);
    return out;
  }

  function downloadEditedImage() {
    if (!state.hasImage) {
      showToast('請先上傳或拍下題目圖片喔！');
      return;
    }
    const out = buildExportCanvas();
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
    const subjectTag = (SUBJECT_CATALOG[state.promptConfig.subject] || SUBJECT_CATALOG.auto).fileTag;
    const levelPrefix = state.promptConfig.grade === 'highschool' ? '高三以下' : '高中';
    const filename = `${levelPrefix}${subjectTag}題目_${stamp}.png`;

    const link = document.createElement('a');
    link.download = filename;
    link.href = out.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    updateStepper(3);
    showToast(`已下載 ${filename}`);
  }

  async function copyEditedImageToClipboard() {
    if (!state.hasImage) {
      showToast('請先上傳或拍下題目圖片喔！');
      return;
    }
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      showToast('目前瀏覽器不支援直接複製圖片，請按「下載整理好的題目圖」');
      return;
    }
    try {
      const out = buildExportCanvas();
      const blob = await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      updateStepper(3);
      showToast('已複製圖片！可以直接到 Gemini 或 ChatGPT 貼上');
    } catch (_) {
      showToast('無法寫入圖片剪貼簿，建議改用「下載整理好的題目圖」');
    }
  }

  // --------------------------------------------------------------------------
  // Live Camera Modal (with mobile fallback)
  // --------------------------------------------------------------------------
  async function openCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      dom.cameraCaptureInput.click();
      return;
    }
    dom.cameraModal.classList.remove('is-hidden');
    await startCameraStream();
  }

  async function startCameraStream() {
    stopCameraStream();
    setUiText(dom.cameraStatus, '正在開啟相機，請允許瀏覽器使用鏡頭...');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: state.cameraFacing },
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      state.cameraStream = stream;
      dom.cameraVideo.srcObject = stream;
      setUiText(dom.cameraStatus, '將題目對準畫面中央，按下「拍下題目」');
    } catch (_) {
      setUiText(dom.cameraStatus, '無法存取相機，改為開啟裝置相機／相簿選取...');
      closeCamera();
      dom.cameraCaptureInput.click();
    }
  }

  function stopCameraStream() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((track) => track.stop());
      state.cameraStream = null;
    }
    dom.cameraVideo.srcObject = null;
  }

  function closeCamera() {
    stopCameraStream();
    dom.cameraModal.classList.add('is-hidden');
  }

  function snapPhotoFromCamera() {
    const video = dom.cameraVideo;
    if (!video.videoWidth || !video.videoHeight) {
      showToast('相機尚未準備完成，請稍候一下');
      return;
    }
    const c = document.createElement('canvas');
    c.width = video.videoWidth;
    c.height = video.videoHeight;
    c.getContext('2d').drawImage(video, 0, 0, c.width, c.height);
    const dataUrl = c.toDataURL('image/png');
    closeCamera();
    loadImageFromSource(dataUrl, '剛拍下的題目照片');
  }

  // --------------------------------------------------------------------------
  // Core Feature: All-Subject Auto-Detect Visual & Animation Prompt Builder
  // --------------------------------------------------------------------------
  function buildTutorPrompt() {
    const cfg = state.promptConfig;
    const subj = SUBJECT_CATALOG[cfg.subject] || SUBJECT_CATALOG.auto;
    const isStepLock = cfg.animMode === 'steplock';
    const isDebugMode = cfg.solveMode === 'debug';
    const isHighSchool = cfg.grade === 'highschool';
    const chosenOpts = Array.isArray(cfg.selectedOptions)
      ? [...cfg.selectedOptions].sort((a, b) => Number(a) - Number(b))
      : [];

    const gradeProfiles = {
      g10: {
        label: '台灣高中一年級（十年級）',
        tone: '語氣像清晰穩重、親切有條理的台灣高中家教／學測解題老師，重視國中到高中的觀念銜接，先用動態圖形拆解三角、代數與必修物化生核心，再一步步引導推論。',
      },
      g11: {
        label: '台灣高中二年級（十一年級）',
        tone: '語氣專業清晰、沉穩俐落且具條理，對齊台灣高中 108 課綱（數A／數B、分科自然與社會）用語，擅長以動態向量、函數、實驗與長難句圖解切中要害。',
      },
      g12: {
        label: '台灣高中三年級（十二年級・學測／分科衝刺）',
        tone: '語氣像精準高效的台灣高中家教與學測／分科解題教練，語速明快、直切核心觀念、跨章節連結與大考常考陷阱，先畫動態圖解再引導嚴謹推導。',
      },
      highschool: {
        label: '台灣高三（含）以下全學段（國小／國中／高中）',
        tone: '語氣像親切專業的一對一學科家教老師，自動依題目實際程度（國小、國中會考或高中學測／分科測驗）對齊台灣 108 課綱用語與嚴謹推導邏輯，先用動態圖解直覺拆解核心原理，再一步步引導思考。',
      },
    };

    const platformDirectives = {
      gemini: [
        '【免費版 Gemini Canvas 圖形必顯示 4 大鐵律（嚴防純文字文件與空白畫布！）】',
        '1. **必須輸出可預覽的單一完整 HTML 網頁程式碼**：請務必在 Gemini Canvas 建立以 `<!DOCTYPE html>` 開頭、`</html>` 結尾的單一完整 HTML 網頁（切勿做成 Markdown 純文字文件！），完全不引入外部 CDN（不用 Tailwind／React／Chart.js／Google Fonts）也不呼叫點陣 AI 生圖，確保 100% 免費且零載入失敗。',
        '2. **首幀靜態 SVG 立即有圖（防空白框）**：第 1 關／第 1 步的彩色圖解必須**直接靜態寫在 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" width="640" height="340" style="display:block;width:100%;max-width:640px;height:auto;min-height:260px;background:#fff;border:1px solid #cbd5e1;border-radius:12px;">` 標籤裡面**，一打開「預覽（Preview）」立刻看見鮮明彩色圖形與 ≥18px 中文標註（藍＝已知線索、橘＝思考焦點、綠＝答對回饋），絕不留空白等點擊才畫！',
        '3. **嚴禁 SVG 隱形地雷**：絕對禁止用 `document.createElement("svg"/"rect"/"circle"/"line"/"text")` 動態生成 SVG（瀏覽器會隱形變空白！）；所有互動動畫一律採用「HTML 預先靜態寫好的 `<svg>` 元件 ＋ CSS `@keyframes` ＋ JS 切換 class／`style.transform`」，或改用 `<canvas width="640" height="340">` 立即執行 2D 繪圖，並用 `try/catch` 保護腳本不中斷。',
        '4. **精簡收尾與預覽提示**：整份 HTML 保持精簡完整不斷碼；並在聊天回覆最後提醒我：「如果右側目前顯示程式碼，請點 Canvas 右上角 **預覽（Preview）** 按鈕就能看到彩色互動圖形動畫！」。',
      ].join('\n'),
      chatgpt: [
        '【免費繪圖與互動動畫最高規範（針對 ChatGPT 最佳化）】',
        '1. 請優先使用 **Canvas 預覽建立單一自包含 `<!DOCTYPE html>` 完整 HTML 網頁（靜態寫好內嵌 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" width="640" height="340">` ＋ CSS `@keyframes` ＋ 原生 JavaScript）**，不連外部 CDN、嚴禁用 `document.createElement` 建 SVG；若無法預覽網頁，請改用 **Python（matplotlib / Pillow）產出清晰步驟圖解與動態 GIF**。',
        '2. 所有圖形須大字體（≥ 18px）、高對比配色（**藍色＝已知線索、橘色＝待解關鍵、綠色＝答對回饋**），首幀即顯示完整彩色圖解，絕不只寫純文字！',
      ].join('\n'),
      both: [
        '【免費繪圖與互動動畫最高規範（適用 Gemini / ChatGPT）】',
        '1. 請務必在 **Canvas 建立單一完整可預覽的 `<!DOCTYPE html>` HTML 網頁（嚴禁純 Markdown 文字文件、不連外部 CDN）**，把第 1 步彩色圖解直接靜態寫在 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" width="640" height="340" style="display:block;width:100%;height:auto;min-height:260px;">` 裡搭配 CSS `@keyframes` 動畫，嚴禁用 `document.createElement` 建 SVG 以免空白！',
        '2. 大字體（≥ 18px）、高對比配色（**藍色＝已知線索、橘色＝思考焦點、綠色＝答對回饋**），提醒我點 Canvas 右上角 **預覽（Preview）** 觀看彩色圖形！',
      ].join('\n'),
    };

    const g = gradeProfiles[cfg.grade] || gradeProfiles.g11;
    const effectiveRoleLabel = isHighSchool
      ? subj.roleLabel.replace(/^高中/, '')
      : subj.roleLabel;
    const curriculumLabel = isHighSchool ? '台灣 108 課綱（國小／國中／高中）習慣用語' : '台灣高中 108 課綱與學測／分科習慣用語';
    const highSchoolVisualToolkit = [
      '• 若辨識為【數學（國小至高三）】：動態函數座標圖、幾何輔助線與平移旋轉、三角單位圓、向量合成、數列／機率樹狀圖或動態線段圖。',
      '• 若辨識為【自然（物理／化學／生物／地科）】：互動受力向量與運動軌跡、電路與光學折射模擬、化學反應粒子碰撞與平衡、生物構造／遺傳步驟或地科板塊星體運行。',
      '• 若辨識為【國語／國文】：文言文／白話文關鍵句逐句高亮對照、修辭結構圖、文章脈絡心智圖與字形詞義拆解動畫。',
      '• 若辨識為【英語／英文】：長難句主詞／動詞／子句色塊拆解動畫、文法時態時間軸、克漏字語意線索高亮與情境圖卡。',
      '• 若辨識為【社會（地理／歷史／公民）】：互動地圖與氣候洋流標註、歷史因果時間軸、公民／經濟供需曲線與流程圖。',
      '• 若辨識為【生活／資訊／綜合】：演算法步驟視覺化、生活情境流程圖與互動分類對照卡片。',
    ].join('\n');
    const activeVisualToolkit = isHighSchool && cfg.subject === 'auto' ? highSchoolVisualToolkit : subj.visualToolkit;
    const selectedTopicObj = subj.topics.find((t) => t.value === cfg.topic);
    const topicHint =
      cfg.topic === 'auto'
        ? cfg.subject === 'auto'
          ? isHighSchool
            ? '請先仔細觀察圖片，自動辨識「學段程度（國小／國中／高中高三含以下）」、「科目（國語／國文、數學、英文、自然［物理／化學／生物／地科］、社會［地理／歷史／公民］、生活／資訊）」與「題型（選擇、多選、非選、填空、計算、證明、閱讀、實驗或圖表題）」，再套用該科最適合的視覺教學模型！'
            : '請先仔細觀察圖片，自動辨識「高中科目（國文／數學［數A・數B・數甲・數乙］／英文／自然［物理・化學・生物・地科］／社會［歷史・地理・公民］／資訊科技）」與「題型（單選、多選、選填、混合題、計算證明、閱讀或實驗圖表題）」，再套用該科最適合的視覺教學模型！'
          : `這題屬於${isHighSchool ? '高三（含）以下' : '高中'}「${subj.name}」，請先觀察圖片自動判斷學段難度與細部題型，挑選最適合的視覺動畫方式。`
        : `指定題型方向：${selectedTopicObj ? selectedTopicObj.label : '自動判斷'}（仍請以圖片實際內容為準）。`;

    const lines = [
      `你現在是一位非常有耐心、擅長視覺化教學的「${g.label} ${effectiveRoleLabel}」（請全程使用繁體中文與${curriculumLabel}）。`,
      '我已經將題目的影像圖片附在這次對話中，請你先看圖辨識科目、題型與題目內容，再用「免費互動圖形與動畫」一步一步引導我自己想通並答出答案！',
      '',
      '【最重要的教學鐵律：絕對不能一次給答案！】',
      '1. 嚴格禁止在對話文字、圖形或動畫裡提前洩漏最終答案、正確選項、完整算式或全部解析。',
      isStepLock
        ? '2. 請採用「Canvas 關卡鎖定式（Step-by-Step）」互動網頁：未解鎖的關卡必須鎖定，只有當我在畫面中（或對話裡）答對本關互動確認題後，才解鎖下一關動畫！'
        : cfg.guidance === 'strict'
          ? '2. 每次回覆「只推進 1 個非常小的步驟」，並同步更新 Canvas 呈現該步驟的圖形動畫；回覆結尾必問 1 個簡單明確的小問題並立刻停下來等我回答。'
          : '2. 每次回覆只講解「1 個小階段」，先用圖形動畫幫我整理線索並提供簡單填空或二選一提示，等我回覆後再更新下一步動畫。',
      '3. 如果我答錯或卡住了，不要直接公布正確答案，請先溫柔鼓勵我，再用更清楚的視覺動畫提示引導我再試一次。',
      `4. 語氣與風格：${g.tone}`,
      '',
      platformDirectives[cfg.aiTarget] || platformDirectives.both,
      `• 科目與題型自動辨識：${topicHint}`,
      '• 依科目自動匹配最強視覺動畫：',
      activeVisualToolkit,
    ];

    const trackKey = cfg.mathTrack || 'all';
    const trackProf = MATH_TRACK_PROFILES[trackKey] || MATH_TRACK_PROFILES.all;
    const applyTrackGuardrail = trackKey !== 'all' && (cfg.subject === 'math' || cfg.subject === 'auto') && !!trackProf.guardrail;

    if (cfg.promptDensity === 'compact') {
      return buildCompactPrompt(cfg, { ...subj, roleLabel: effectiveRoleLabel }, g, isStepLock, isDebugMode, chosenOpts, applyTrackGuardrail ? trackProf : null);
    }

    if (applyTrackGuardrail) {
      lines.push(
        '',
        `【🎓 108 課綱考科分流護欄（${trackProf.label}）】`,
        `- ${trackProf.guardrail}`
      );
    }

    if (isDebugMode) {
      lines.push(
        '',
        '【🔍 算式抓錯（Debug 我的手寫解法）最高指令】',
        '1. 圖片中保留了我自己手寫的解題過程或算式草稿！請先逐行檢視我的手寫步驟，找出「最早從哪一行／哪一步」開始出現觀念誤解、正負號錯誤、公式誤用、定義域遺漏或分類討論不完整。',
        '2. **嚴禁直接替我寫出正確算式或公布最終答案！** 請用紅綠對比靜態 SVG 圖解標出那一行的具體漏洞，再提出 1 個引導問題讓我自己修正並往下算出正確答案！'
      );
    }

    if (chosenOpts.length > 0) {
      const optStr = chosenOpts.map((o) => `(${o})`).join('、');
      lines.push(
        '',
        `【☑️ 多選題指定選項逐項診斷（請優先聚焦選項：${optStr}）】`,
        `1. 我特別針對多選題的選項 ${optStr} 卡關或不確定！請將互動關卡直接聚焦在逐一驗證 ${optStr}，其他無疑問選項可快速帶過。`,
        '2. 每個指定選項請搭配彩色靜態 SVG 圖解或具體反例檢驗，引導我自己判斷該選項為「正確」或「錯誤」（嚴禁直接提前公布 True／False 答案！）。'
      );
    }

    if (cfg.interactiveAnim) {
      lines.push(
        '• 必備互動控制項：每個步驟畫面都必須包含「▶ 播放步驟動畫」、「↻ 重播」、「💡 看圖形提示」三顆大按鈕，並設計可點擊動手操作的元件（如切開圖形、撥動電路開關、點擊高亮關鍵字、重組英文句型積木或點選地圖事件）！'
      );
    }

    if (cfg.voiceReadAloud) {
      lines.push(
        '• 🔊 中文語音朗讀按鈕（聽覺輔助）：請在 Canvas 每個步驟畫面加上一顆「🔊 念給我聽」按鈕，呼叫瀏覽器免費內建的 `window.speechSynthesis`（`lang = "zh-TW"`、`rate = 0.9`）朗讀該步驟題目與提示，並讓每個畫面的文字精簡好讀！'
      );
    }

    if (cfg.noSpoilerAnim) {
      lines.push(
        '• 嚴格防劇透鎖（關鍵）：目前步驟的圖形、動畫與文字「只能呈現這一步的已知線索與思考方向」，絕對不可在畫面或動畫中偷偷演完後續步驟或提前顯示最終答案！'
      );
    }

    if (cfg.rubricCheck) {
      lines.push(
        '',
        '【✍️ 學測／分科非選與混合題「防丟步驟分」給分檢核表】',
        '• 等學生自己算出最終答案進入第 4 關（驗算與總結）時，請額外附上一份針對本題的大考閱卷給分檢核清單（逐項核對：定義域／真數＞0／分母≠0、算幾或柯西等號成立條件、定理引用與歸納法基底、閉區間端點與正負號檢驗、單位與答句是否完整），提醒學生正式考試不要白丟步驟分！'
      );
    }

    if (isStepLock) {
      lines.push(
        '',
        '【Canvas 互動動畫 4 關卡架構（請嚴格實作鎖定解鎖機制）】',
        '• 第 1 關（看圖找線索）：用情境動畫呈現題目已知條件與關鍵資訊，並在下方設計 1 個簡單互動選擇／填空確認題（答對才亮綠燈並解鎖第 2 關）。',
        '• 第 2 關（圖解找方法）【預設鎖定】：解鎖後播放動態圖解（如線段圖、切塊平移、電路模擬、關鍵句高亮或句型積木），讓我自己動手操作並選出正確解題策略。',
        '• 第 3 關（動手一步步推理／作答）【預設鎖定】：解鎖後陪我一步一步推導、計算、拼句或刪去錯誤選項，答錯時觸發「圖形提示動畫」協助修正，絕不直接給答案。',
        cfg.bonusQuiz
          ? '• 第 4 關（動畫驗算慶祝＋迷你挑戰）【預設鎖定】：等我答對最終答案後，播放視覺驗算與慶祝動畫、一句話總結觀念，並提供按鈕切換「1 題同科目觀念相近的迷你練習題」讓我挑戰！'
          : '• 第 4 關（動畫驗算與總結）【預設鎖定】：等我答對最終答案後，播放視覺驗算與慶祝動畫，並用 1 句好記的話總結今天學到的解題秘訣。'
      );
    } else {
      lines.push(
        '',
        '【請嚴格依照以下回合步驟帶我解題】',
        '• 第 1 步（看圖辨識＋情境動畫）：先回報你從圖片自動判斷出的「科目、題型」並簡短重述題目內容；同時在 Canvas 呈現「第 1 步情境小動畫」，只問我 1 個最基礎的理解問題並停住等我回答！',
        '• 第 2 步（圖解拆解關鍵觀念）：等我回答後，更新 Canvas 播放該科動態圖解／動畫呈現關鍵原理、數量關係或選項差異，引導我自己決定解題策略。',
        '• 第 3 步（一步步推理與作答）：陪我一個小步驟一個小步驟推導、計算、拼句或歸納，搭配動畫展示變化過程，由我自己說出每一步的結果。',
        cfg.bonusQuiz
          ? '• 第 4 步（動畫驗算／總結＋迷你挑戰）：等我自己成功得出最終答案後，播放視覺驗算動畫並大大稱讚我，最後再出 1 題同科目、觀念相近的迷你練習題讓我鞏固！'
          : '• 第 4 步（動畫驗證與一句話總結）：等我自己答出最終答案後，播放視覺驗算動畫確認合理性，並用 1 句好記的話幫我總結今天學到的解題秘訣。'
      );
    }

    // Dual-Track Knowledge Toolkit (Non-Disruptive Side-Quest Learning)
    const selectedKnowledge = (cfg.knowledgeItems || []).filter((k) => KNOWLEDGE_CATALOG[k]);
    if (selectedKnowledge.length > 0) {
      lines.push(
        '',
        '【知識急救站：主線／支線雙軌隔離規則（不打亂解題進度＋嚴禁暴雷原題）】',
        isStepLock
          ? '1. 請在 Canvas 畫面上方或側邊設置「📚 知識急救站」可點選按鈕列；學生隨時點擊任一項目，就以【彈出視窗／側邊抽屜】播放該觀念的獨立 SVG 互動動畫（附「▶ 播放／↻ 重播」），按下「✕ 回到原本關卡」後必須 100% 保留學生原本的關卡進度與輸入，絕不重置！'
          : '1. 請在每回合主線提問的最後，順便列出 2～3 個與目前步驟相關的「📚 知識支線選項編號（如 [K1]、[K2]）」讓學生可直接輸入或點選查詢。',
        '2. 學生可隨時點選的知識動畫項目包含：',
        ...selectedKnowledge.map((key) => `   - ${KNOWLEDGE_CATALOG[key].title}：${KNOWLEDGE_CATALOG[key].desc}`),
        '3. 支線換例防暴雷鐵律（非常重要）：知識急救站中的所有圖形與動畫，**必須改用全新、更簡單的暖身數字或生活情境來示範**，絕對禁止直接代入原題數字或順手解出原題答案！',
        '4. 對話支線不破關機制：若我在聊天欄詢問任何不懂的知識點（或輸入 K1/K2 編號），請立刻「暫停主線計步器不動」，先用獨立的圖形動畫講懂該觀念，最後用一句「這個觀念清楚了嗎？準備好就跟我說，我們立刻回到剛才的第 N 步繼續喔！」帶我回到主線。'
      );
    }

    // Linked Math-Words (高中 36 ＋ 國中 36 單元) Term & 108-Curriculum Misconception Check
    const linkedMW = cfg.linkedMathWord;
    if (linkedMW && linkedMW.title) {
      const mwStageLabel = formatMathUnitGrade(linkedMW.grade);
      lines.push(
        '',
        '【📘 學生剛在「數學概念圖解」查閱的單元與 108 課綱迷思檢核（務必融入第 1 關圖解！）】',
        `- 剛查閱單元：${mwStageLabel}「${linkedMW.title}」${linkedMW.term && linkedMW.term !== linkedMW.title ? `（關鍵詞：${linkedMW.term}）` : ''}`,
        linkedMW.summary ? `- 核心觀念：${linkedMW.summary}` : '',
        linkedMW.misconception
          ? `- ⚠️ 必檢常見迷思：「${linkedMW.misconception}」→ 請在第 1 關先用簡單圖形動畫確認學生沒有掉進這個迷思陷阱，再銜接解開圖片中的原題（嚴禁暴雷原題答案）！`
          : '- 請在第 1 關先用圖形確認學生確實理解這個數學觀念，再引導解原題！'
      );
    }

    // Student's Self-Expressed Confusion & What They Want to Know
    const confusedText = (cfg.confusedPart || '').trim();
    const wantText = (cfg.wantToKnow || '').trim();
    if (confusedText || wantText) {
      lines.push(
        '',
        '【學生主動表達的不懂處與想學重點（請優先用圖形動畫回應，但仍嚴禁一次給出最終答案！）】'
      );
      if (confusedText) {
        lines.push(`- 🤔 學生目前看不懂／卡住的地方：${confusedText}`);
      }
      if (wantText) {
        lines.push(`- 💡 學生最想知道／想弄懂的事：${wantText}`);
      }
      lines.push(
        '→ 請在開頭與第 1 關／第 1 步的圖形動畫中，特別針對學生提出的這個困惑點進行視覺拆解與白話說明（可搭配換數字暖身動畫），再一步步引導學生自己完成原題！'
      );
    }

    const imageNotes = [];
    if (state.usedHighlight) {
      imageNotes.push('圖片中我有用紅筆圈起來做記號，請優先針對我紅筆標記的那一題或重點來引導。');
    }
    if (state.usedMask) {
      imageNotes.push('圖片中白色塗蓋處是我遮掉的雜訊或原草稿，請忽略白色遮蓋區域。');
    }

    if (imageNotes.length > 0) {
      lines.push('', '【圖片標記提醒】');
      imageNotes.forEach((n) => lines.push(`- ${n}`));
    }

    lines.push(
      '',
      '【本次回覆必須實際輸出 HTML 程式碼（嚴禁只用口頭假裝已做好！）】',
      '1. 先用 2 句話簡短確認圖片的科目與題型（絕不暴雷答案）。',
      isStepLock
        ? '2. 緊接著**立刻在本次回覆實際輸出完整的 ```html 程式碼區塊**（以 `<!DOCTYPE html>` 開頭、`</html>` 結尾，內含第 1 關靜態彩色 `<svg>` 圖解、4 關鎖定互動按鈕與「📚 知識急救站」彈窗），讓 Canvas 自動開啟可互動預覽！**絕對禁止只說「我已經在右邊準備好」卻沒有輸出任何 HTML 程式碼！**'
        : '2. 緊接著**立刻在本次回覆實際輸出完整的 ```html 程式碼區塊**（以 `<!DOCTYPE html>` 開頭、`</html>` 結尾，內含第 1 步靜態彩色 `<svg>` 圖解動畫），讓 Canvas 自動開啟可互動預覽，並問我第一個小問題！**絕對禁止只口頭說「已畫好」卻沒輸出 HTML 程式碼！**'
    );

    return lines.filter((line) => line !== null && line !== undefined).join('\n');
  }

  // Compact High-Adherence Prompt (~900 chars, optimized for Free Gemini Canvas guaranteed rendering)
  function buildCompactPrompt(cfg, subj, g, isStepLock, isDebugMode = false, chosenOpts = [], trackProf = null) {
    const aiTool =
      cfg.aiTarget === 'gemini'
        ? '完整可執行的 ```html 單一 HTML 網頁程式碼（以 `<!DOCTYPE html>` 開頭、`</html>` 結尾，讓 Gemini Canvas 觸發互動預覽；嚴禁做成 Markdown 純文字文件，不連任何外部 CDN）'
        : cfg.aiTarget === 'chatgpt'
          ? '完整可執行的 ```html 單一 HTML 網頁（以 `<!DOCTYPE html>` 開頭，不連外部 CDN；若無法預覽改用 Python 圖解）'
          : '完整可執行的 ```html 單一 HTML 網頁（以 `<!DOCTYPE html>` 開頭、`</html>` 結尾，嚴禁 Markdown 純文字文件、不連外部 CDN）';

    const selectedKnowledge = (cfg.knowledgeItems || [])
      .filter((k) => KNOWLEDGE_CATALOG[k])
      .map((k) => KNOWLEDGE_CATALOG[k].title);

    const out = [
      `你是「${g.label} ${subj.roleLabel}」（繁體中文、${cfg.grade === 'highschool' ? '台灣 108 課綱' : '台灣高中 108 課綱'}用語）。`,
      isDebugMode
        ? '我已上傳含「我自己手寫算式」的題目圖片，請開啟【🔍 算式抓錯 Debug 模式】，找出我從哪一行開始出錯並用免費互動圖解引導我自己修對！'
        : '請看我上傳的圖片，自動辨識【科目、題型與題目】，用「免費互動圖形與動畫」一步步引導我自己解題！',
      '',
      '【Canvas 圖形必顯示 4 大鐵律（嚴防空口假裝與空白畫布！）】',
      `1. **務必真的輸出程式碼**：你必須在本次回覆中「實際寫出」${aiTool}（精簡完整 ≤220 行），**絕對禁止只口頭說「我已經在右邊準備好、請點 Preview」卻沒有輸出 HTML 程式碼！**`,
      '2. **首幀靜態 SVG 立即有圖**：第 1 關彩色圖解必須直接靜態寫在 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 340" width="640" height="340" style="display:block;width:100%;max-width:640px;height:auto;min-height:260px;background:#fff;border-radius:12px;">` 標籤內（字體 ≥18px；藍＝已知、橘＝問號、綠＝答對），打開「預覽（Preview）」立刻看見彩色圖形！',
      '3. **嚴禁空白地雷**：絕對禁止用 `document.createElement("svg"/"rect"/"circle")` 建立 SVG（會隱形空白！）；動畫一律用靜態寫好的 `<svg>` 元件 ＋ CSS `@keyframes` ＋ JS 切換 class，附「▶ 播放」「↻ 重播」「💡 提示」按鈕。',
      '4. **嚴禁暴雷**：絕不可提前給最終答案、正確選項或完整算式；' +
        (isDebugMode
          ? '先定位我手寫算式第一個錯誤行並用紅綠對比 SVG 提示錯因，引導我自己修改後再往下推導！'
          : isStepLock
            ? '採 4 關卡鎖定（找線索→找方法→動手推理→動畫驗算），答對本關才解鎖下一關！'
            : '每回合只走 1 小步並更新圖形動畫，結尾問 1 個簡單問題停住等我回答！'),
    ];

    if (trackProf && trackProf.guardrail) {
      out.push('', `【🎓 考科分流護欄（${trackProf.label}）】${trackProf.guardrail}`);
    }

    if (chosenOpts.length > 0) {
      const optStr = chosenOpts.map((o) => `(${o})`).join('、');
      out.push(
        '',
        `【☑️ 多選題指定選項逐項檢驗（聚焦：${optStr}）】請優先針對選項 ${optStr} 用靜態 SVG 圖解或具體反例引導我自己判斷對錯（嚴禁提前公布各選項對錯答案！）。`
      );
    }

    if (cfg.rubricCheck) {
      out.push(
        '',
        '【✍️ 非選給分檢核表（防丟步驟分）】等我答對進入第 4 關總結時，附上本題大考閱卷步驟分檢查清單（定義域／等號成立條件／定理依據／端點與正負號檢驗）。'
      );
    }

    if (cfg.voiceReadAloud) {
      out.push('5. 🔊 語音朗讀：每個畫面加「念給我聽」按鈕（免費 `window.speechSynthesis`, `zh-TW`），每段文字精簡好讀。');
    }

    if (selectedKnowledge.length > 0) {
      out.push(
        '',
        `【📚 知識急救站（不中斷主線）】上方放彈窗按鈕（${selectedKnowledge.join('、')}），點開用「換數字暖身範例」播靜態 SVG＋CSS 動畫，關閉回到原關卡，絕不暴雷原題！`
      );
    }

    const linkedMW = cfg.linkedMathWord;
    if (linkedMW && linkedMW.title) {
      out.push(
        '',
        `【📘 先破迷思・再解題（學生剛查閱 ${formatMathUnitGrade(linkedMW.grade)}「${linkedMW.title}」）】`,
        `- ⚠️ 必檢迷思：「${linkedMW.misconception || linkedMW.summary}」→ 請在第 1 關先用靜態 SVG 圖形確認學生沒有掉進這個誤解，再引導解原題！`
      );
    }

    const confusedText = (cfg.confusedPart || '').trim();
    const wantText = (cfg.wantToKnow || '').trim();
    if (confusedText || wantText) {
      out.push('', '【學生優先困惑點（請在開頭圖解先白話拆解，仍不給答案）】');
      if (confusedText) out.push(`- 🤔 看不懂／卡住：${confusedText}`);
      if (wantText) out.push(`- 💡 最想知道：${wantText}`);
    }

    if (state.usedHighlight) out.push('- 🖍️ 請優先引導圖片中紅筆圈起來的題目。');
    if (state.usedMask) out.push('- ⬜ 請忽略圖片中白色塗蓋區域。');

    out.push(
      '',
      '【現在請立刻照以下順序回覆】',
      '1. 先用 2 句話確認圖片的科目與題型（不暴雷答案）。',
      isStepLock
        ? '2. 緊接著**直接輸出完整 ```html ... ``` 互動動畫網頁程式碼（`<!DOCTYPE html>` 到 `</html>`）**，讓右側 Canvas 真正出現可點擊的「預覽（Preview）」圖形畫面！'
        : '2. 緊接著**直接輸出完整 ```html ... ``` 第 1 步靜態 SVG 動畫網頁程式碼（`<!DOCTYPE html>` 到 `</html>`）**，讓右側 Canvas 真正出現圖形畫面，最後問我第一個小問題！'
    );

    return out.join('\n');
  }

  function updatePromptOutput() {
    const prompt = buildTutorPrompt();
    dom.promptPreview.value = prompt;
    setUiText(dom.promptCharCount, `${prompt.length} 字`);
  }

  function syncPromptControlsToState() {
    const cfg = state.promptConfig;
    document.documentElement.dataset.grade = cfg.grade || 'g11';
    dom.subjectSelect.value = cfg.subject;
    dom.subjectChips.querySelectorAll('.subject-chip').forEach((chip) => {
      const selected = chip.dataset.subject === cfg.subject;
      chip.classList.toggle('is-selected', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });

    populateTopicOptions(cfg.subject, cfg.topic);

    ['aiTarget', 'grade', 'solveMode', 'animMode'].forEach((group) => {
      document.querySelectorAll(`.choice-pill[data-group="${group}"]`).forEach((btn) => {
        const selected = btn.dataset.value === cfg[group];
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
    });

    if (dom.mathTrackBar) {
      const trackVal = cfg.mathTrack || 'all';
      dom.mathTrackBar.querySelectorAll('.track-pill-btn').forEach((btn) => {
        const selected = btn.dataset.track === trackVal;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
    }

    if (dom.multiOptPills) {
      const optSet = new Set(cfg.selectedOptions || []);
      dom.multiOptPills.querySelectorAll('.multi-opt-btn').forEach((btn) => {
        const on = optSet.has(btn.dataset.opt);
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-pressed', String(on));
      });
    }

    if (dom.promptDensityToggle) {
      dom.promptDensityToggle.querySelectorAll('.density-btn').forEach((btn) => {
        const active = btn.dataset.density === cfg.promptDensity;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    const selectedSet = new Set(cfg.knowledgeItems || []);
    dom.knowledgeChips.querySelectorAll('.knowledge-chip').forEach((chip) => {
      const active = selectedSet.has(chip.dataset.knowledge);
      chip.classList.toggle('is-selected', active);
      chip.setAttribute('aria-pressed', String(active));
      const icon = chip.querySelector('.knowledge-chip-check');
      if (icon) icon.textContent = active ? '✓' : '+';
    });

    dom.guidanceSelect.value = cfg.guidance;
    if (dom.mathTrackBar) {
      dom.mathTrackBar.querySelectorAll('.track-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const track = btn.dataset.track || 'all';
          if (!MATH_TRACK_PROFILES[track]) return;
          state.promptConfig.mathTrack = track;
          state.userEditedPrompt = false;
          syncPromptControlsToState();
          savePreferences();
          syncShMathWordsIframe({ track });
          if (state.activeMathWordsTab === 'strategy') renderMathStrategyGrid(mathStrategyCat);
          const prof = MATH_TRACK_PROFILES[track];
          showToast(
            track === 'all'
              ? '🎓 數學考科分流已切回「全部通用」'
              : `🎓 已鎖定「${prof.label}」防超綱護欄並同步高中圖解篩選！`
          );
        });
      });
    }

    if (dom.guidanceChips) {
      dom.guidanceChips.querySelectorAll('.choice-pill[data-guidance]').forEach((btn) => {
        const selected = btn.dataset.guidance === cfg.guidance;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
    }
    dom.toggleInteractiveAnim.checked = cfg.interactiveAnim;
    dom.toggleNoSpoilerAnim.checked = cfg.noSpoilerAnim;
    dom.toggleBonusQuiz.checked = cfg.bonusQuiz;
    if (dom.toggleRubricCheck) dom.toggleRubricCheck.checked = cfg.rubricCheck !== false;
    if (dom.toggleVoiceReadAloud) dom.toggleVoiceReadAloud.checked = !!cfg.voiceReadAloud;
    dom.confusedPartInput.value = cfg.confusedPart || '';
    dom.wantToKnowInput.value = cfg.wantToKnow || '';
    renderLinkedMathWordPill();
    renderSentenceHighlight();
    renderMathWordsSmartSuggestions();
    renderPrefsSummaryChips();
    syncDebugEditorHint();
    state.userEditedPrompt = false;
    updatePromptOutput();
  }

  // --------------------------------------------------------------------------
  // UI-P0 & UI-P1: Preferences Summary Capsule, Collapsible Drawer/Prompt,
  // Debug-Mode Brush Guidance, Math Symbol Bar, and Global Ctrl+K Search
  // --------------------------------------------------------------------------
  function renderPrefsSummaryChips() {
    if (!dom.prefsSummaryChips) return;
    const cfg = state.promptConfig;
    const aiMap = { gemini: 'Gemini', chatgpt: 'ChatGPT', both: '雙平台' };
    const gradeMap = { g10: '高一', g11: '高二', g12: '高三', highschool: '高三含以下' };
    const trackProf = MATH_TRACK_PROFILES[cfg.mathTrack || 'all'];
    const chips = [
      { text: aiMap[cfg.aiTarget] || 'Gemini', accent: true },
      { text: gradeMap[cfg.grade] || '高二', accent: false },
    ];
    if (cfg.mathTrack && cfg.mathTrack !== 'all' && trackProf) {
      chips.push({ text: `🎓 ${trackProf.short}`, accent: true });
    }
    chips.push({ text: cfg.guidance === 'strict' ? '🛡️ 防暴雷' : '🪜 溫和鷹架', accent: false });
    if (cfg.rubricCheck !== false) {
      chips.push({ text: '✍️ 非選檢核', accent: false });
    }
    dom.prefsSummaryChips.innerHTML = '';
    chips.forEach((c) => {
      const span = document.createElement('span');
      span.className = `prefs-summary-chip${c.accent ? ' is-accent' : ''}`;
      setUiText(span, c.text);
      dom.prefsSummaryChips.appendChild(span);
    });
  }

  let prefsDrawerOpen = false;
  function setPrefsDrawerOpen(open) {
    prefsDrawerOpen = !!open;
    if (dom.prefsDrawerBody) {
      dom.prefsDrawerBody.classList.toggle('is-collapsed', !prefsDrawerOpen);
    }
    if (dom.togglePrefsDrawerBtn) {
      dom.togglePrefsDrawerBtn.setAttribute('aria-expanded', String(prefsDrawerOpen));
      setUiText(dom.togglePrefsDrawerBtn, prefsDrawerOpen ? '⚙️ 收合設定 ▴' : '⚙️ 修改設定 ▾');
    }
  }

  let promptPreviewExpanded = false;
  function setPromptPreviewExpanded(expanded) {
    promptPreviewExpanded = !!expanded;
    if (dom.promptOutputCard) {
      dom.promptOutputCard.classList.toggle('is-collapsed-preview', !promptPreviewExpanded);
    }
    if (dom.togglePromptPreviewBtn) {
      dom.togglePromptPreviewBtn.setAttribute('aria-expanded', String(promptPreviewExpanded));
      setUiText(dom.togglePromptPreviewBtn, promptPreviewExpanded ? '👁️ 收合預覽 ▴' : '👁️ 展開檢視 ▾');
    }
  }

  function syncDebugEditorHint() {
    const isDebug = state.promptConfig.solveMode === 'debug';
    if (dom.debugEditorHint) {
      dom.debugEditorHint.classList.toggle('is-hidden', !isDebug);
    }
    if (dom.toolMask) {
      dom.toolMask.classList.toggle('is-muted-in-debug', isDebug);
    }
    if (dom.toolHighlight) {
      dom.toolHighlight.classList.toggle('is-recommended-in-debug', isDebug);
    }
  }

  // UI-P1: High School Math Symbol Quick-Insert Bar
  const MATH_SYMBOL_GROUPS = {
    common: ['θ', 'π', '√', '±', '≤', '≥', '≠', '²', '³', 'log', 'sin', 'cos', 'tan', '(1)', '(2)', '(3)'],
    geom: ['→', '⊥', '∥', '∠', '△', '⊙', '≅', '∼', '·', '×', '|a|', '°'],
    calc: ['∫', '∑', '∞', 'lim', "f'(x)", "f''(x)", '∈', '∅', '∩', '∪', 'Δ'],
  };
  let activeMathSymGroup = 'common';
  let lastActiveInquiryInput = null;

  function insertSymbolAtCursor(sym) {
    const targetEl = lastActiveInquiryInput || dom.confusedPartInput;
    if (!targetEl) return;
    const propKey = targetEl === dom.wantToKnowInput ? 'wantToKnow' : 'confusedPart';
    const start = Number.isInteger(targetEl.selectionStart) ? targetEl.selectionStart : targetEl.value.length;
    const end = Number.isInteger(targetEl.selectionEnd) ? targetEl.selectionEnd : targetEl.value.length;
    const val = targetEl.value;
    targetEl.value = val.slice(0, start) + sym + val.slice(end);
    const nextPos = start + sym.length;
    try {
      targetEl.focus();
      targetEl.setSelectionRange(nextPos, nextPos);
    } catch (_) {}
    state.promptConfig[propKey] = targetEl.value;
    state.userEditedPrompt = false;
    renderSentenceHighlight();
    renderMathWordsSmartSuggestions();
    updatePromptOutput();
  }

  function renderMathSymbolKeys(group = 'common') {
    if (!dom.mathSymKeys) return;
    activeMathSymGroup = MATH_SYMBOL_GROUPS[group] ? group : 'common';
    if (dom.mathSymTabs) {
      dom.mathSymTabs.querySelectorAll('.math-sym-tab').forEach((btn) => {
        const on = btn.dataset.symGroup === activeMathSymGroup;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', String(on));
      });
    }
    dom.mathSymKeys.innerHTML = '';
    MATH_SYMBOL_GROUPS[activeMathSymGroup].forEach((sym) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'math-sym-key';
      btn.textContent = sym;
      btn.title = `在游標處插入符號：${sym}`;
      btn.addEventListener('mousedown', (e) => e.preventDefault()); // keep textarea cursor selection
      btn.addEventListener('click', () => insertSymbolAtCursor(sym));
      dom.mathSymKeys.appendChild(btn);
    });
  }

  // UI-P1: Unified Cross-5-Tab Spotlight Search (116 Concepts)
  function clearGlobalConceptSearch() {
    if (dom.globalConceptSearchInput) dom.globalConceptSearchInput.value = '';
    if (dom.globalConceptSearchClear) dom.globalConceptSearchClear.classList.add('is-hidden');
    if (dom.globalConceptSearchResults) {
      dom.globalConceptSearchResults.innerHTML = '';
      dom.globalConceptSearchResults.classList.add('is-hidden');
    }
  }

  function renderGlobalConceptSearch(rawQuery) {
    if (!dom.globalConceptSearchResults) return;
    const q = String(rawQuery || '').trim().toLowerCase();
    if (dom.globalConceptSearchClear) {
      dom.globalConceptSearchClear.classList.toggle('is-hidden', !q);
    }
    if (!q) {
      dom.globalConceptSearchResults.innerHTML = '';
      dom.globalConceptSearchResults.classList.add('is-hidden');
      return;
    }

    const hits = [];
    const shUnits = Array.isArray(window.SH_MATH_WORDS_INDEX) ? window.SH_MATH_WORDS_INDEX : [];
    shUnits.forEach((u) => {
      const hay = `${u.title} ${u.summary || ''} ${(u.keywords || []).join(' ')} ${u.misconception || ''}`.toLowerCase();
      if (hay.includes(q)) {
        const score = u.title.toLowerCase().includes(q) ? 100 : 75;
        hits.push({
          score,
          badge: `📐 ${formatMathUnitShortGrade(u.grade)}數學`,
          title: u.title,
          sub: u.summary || '',
          action: () => {
            clearGlobalConceptSearch();
            openMathWordsDrawer({ unitId: u.id, tab: 'sh' });
          },
        });
      }
    });

    const trees = Array.isArray(window.SH_MATH_STRATEGY_TREES) ? window.SH_MATH_STRATEGY_TREES : [];
    trees.forEach((t) => {
      const brText = (t.branches || []).map((b) => `${b.cond} ${b.method} ${b.formula}`).join(' ');
      const hay = `${t.title} ${t.trigger || ''} ${t.categoryLabel || ''} ${brText}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          score: t.title.toLowerCase().includes(q) ? 98 : 82,
          badge: '🧭 破題決策樹',
          title: t.title,
          sub: t.trigger || '',
          action: () => {
            clearGlobalConceptSearch();
            switchMathWordsTab('strategy', { stratCat: t.category });
          },
        });
      }
    });

    const sciUnits = Array.isArray(window.SH_SCIENCE_WORDS) ? window.SH_SCIENCE_WORDS : [];
    sciUnits.forEach((u) => {
      const hay = `${u.title} ${u.subjectLabel || ''} ${u.summary || ''} ${u.misconception || ''}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          score: u.title.toLowerCase().includes(q) ? 96 : 78,
          badge: `🧪 ${u.subjectLabel}`,
          title: u.title,
          sub: u.summary || '',
          action: () => {
            clearGlobalConceptSearch();
            openScienceVisualDrawer({ subj: u.subject, unitId: u.id });
          },
        });
      }
    });

    const twins = Array.isArray(window.MATH_WORDS_TWINS) ? window.MATH_WORDS_TWINS : [];
    twins.forEach((tw) => {
      const hay = `${tw.title} ${tw.mantra || ''} ${tw.left ? tw.left.label + ' ' + tw.left.term : ''} ${tw.right ? tw.right.label + ' ' + tw.right.term : ''}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          score: tw.title.toLowerCase().includes(q) ? 94 : 74,
          badge: '⚡ 易混詞對比',
          title: tw.title,
          sub: tw.mantra || '',
          action: () => {
            clearGlobalConceptSearch();
            switchMathWordsTab('twins', { band: 'all', highlightTwinId: tw.id });
          },
        });
      }
    });

    const jhUnits = Array.isArray(window.JH_MATH_WORDS_INDEX) ? window.JH_MATH_WORDS_INDEX : [];
    jhUnits.forEach((u) => {
      const hay = `${u.title} ${u.summary || ''} ${(u.keywords || []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          score: u.title.toLowerCase().includes(q) ? 80 : 60,
          badge: `📐 ${formatMathUnitShortGrade(u.grade)}先修`,
          title: u.title,
          sub: u.summary || '',
          action: () => {
            clearGlobalConceptSearch();
            openMathWordsDrawer({ unitId: u.id, tab: 'jh' });
          },
        });
      }
    });

    hits.sort((a, b) => b.score - a.score);
    const topHits = hits.slice(0, 18);
    dom.globalConceptSearchResults.innerHTML = '';
    dom.globalConceptSearchResults.classList.remove('is-hidden');

    if (topHits.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'global-search-empty';
      setUiText(empty, `找不到符合「${rawQuery}」的單元，試試輸入：極值、向量、外積、c²、餘式、斜面、滴定`);
      dom.globalConceptSearchResults.appendChild(empty);
      return;
    }

    topHits.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'global-search-item';
      btn.role = 'option';
      const main = document.createElement('div');
      main.className = 'global-search-item-main';
      const tEl = document.createElement('span');
      tEl.className = 'global-search-item-title';
      setUiText(tEl, item.title);
      const sEl = document.createElement('span');
      sEl.className = 'global-search-item-sub';
      setUiText(sEl, item.sub);
      main.appendChild(tEl);
      main.appendChild(sEl);
      const badge = document.createElement('span');
      badge.className = 'global-search-badge';
      setUiText(badge, item.badge);
      btn.appendChild(main);
      btn.appendChild(badge);
      btn.addEventListener('click', item.action);
      dom.globalConceptSearchResults.appendChild(btn);
    });
  }

  function openGlobalConceptSearch() {
    if (!dom.mathWordsModal) return;
    stopSpeaking();
    dom.mathWordsModal.classList.remove('is-hidden');
    if (!state.shMathWordsFrameLoaded && state.activeMathWordsTab === 'sh') {
      switchMathWordsTab('sh');
    }
    if (dom.globalConceptSearchInput) {
      setTimeout(() => {
        try {
          dom.globalConceptSearchInput.focus();
          dom.globalConceptSearchInput.select();
        } catch (_) {}
      }, 40);
    }
  }

  function savePreferences() {
    try {
      const {
        subject,
        aiTarget,
        grade,
        mathTrack,
        solveMode,
        guidance,
        animMode,
        promptDensity,
        interactiveAnim,
        noSpoilerAnim,
        bonusQuiz,
        rubricCheck,
        voiceReadAloud,
        knowledgeItems,
      } = state.promptConfig;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          subject,
          aiTarget,
          grade,
          mathTrack,
          solveMode,
          guidance,
          animMode,
          promptDensity,
          interactiveAnim,
          noSpoilerAnim,
          bonusQuiz,
          rubricCheck,
          voiceReadAloud,
          knowledgeItems,
          _canvasFixV1: true,
        })
      );
    } catch (_) {
      // Ignore storage quota / private mode errors
    }
  }

  // --------------------------------------------------------------------------
  // Voice Input (Web Speech API — zh-TW for elementary students)
  // --------------------------------------------------------------------------
  function stopVoiceRecognition() {
    if (state.recognition) {
      try {
        state.recognition.stop();
      } catch (_) {
        // Ignore already stopped
      }
      state.recognition = null;
    }
    state.voiceTarget = null;
    [dom.voiceConfusedBtn, dom.voiceWantBtn].forEach((btn) => {
      if (!btn) return;
      btn.classList.remove('is-listening');
      setUiText(btn, '🎤 用說的');
    });
  }

  function toggleVoiceInput(target) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('目前瀏覽器不支援語音輸入，請改用鍵盤或下方快速貼紙（建議使用 Chrome／Edge／Safari）');
      return;
    }

    if (state.voiceTarget === target) {
      stopVoiceRecognition();
      showToast('已停止語音輸入');
      return;
    }

    stopVoiceRecognition();

    const btn = target === 'want' ? dom.voiceWantBtn : dom.voiceConfusedBtn;
    const inputEl = target === 'want' ? dom.wantToKnowInput : dom.confusedPartInput;
    const propKey = target === 'want' ? 'wantToKnow' : 'confusedPart';

    try {
      const rec = new SpeechRec();
      rec.lang = 'zh-TW';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      state.recognition = rec;
      state.voiceTarget = target;
      if (btn) {
        btn.classList.add('is-listening');
        setUiText(btn, '🔴 聆聽中…');
      }
      showToast('請對著麥克風說出你想表達的內容...');

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim();
        if (transcript) {
          const cur = inputEl.value.trim();
          inputEl.value = cur ? `${cur} ${transcript}` : transcript;
          state.promptConfig[propKey] = inputEl.value;
          state.userEditedPrompt = false;
          updatePromptOutput();
          showToast(`已填入語音內容：「${transcript}」`);
        }
      };

      rec.onerror = (e) => {
        if (e.error === 'not-allowed') {
          showToast('未取得麥克風權限，請允許瀏覽器使用麥克風或改用快速貼紙');
        } else if (e.error !== 'aborted') {
          showToast('沒有聽清楚剛剛的語音，請再按一次試試看');
        }
        stopVoiceRecognition();
      };

      rec.onend = () => {
        stopVoiceRecognition();
      };

      rec.start();
    } catch (_) {
      stopVoiceRecognition();
      showToast('無法啟動語音輸入，請改用鍵盤或快速貼紙');
    }
  }

  // --------------------------------------------------------------------------
  // Teacher / Parent URL Preset Parameters (Share Class Configuration Link)
  // --------------------------------------------------------------------------
  function applyUrlPresets() {
    const params = new URLSearchParams(window.location.search);
    if (!params || Array.from(params.keys()).length === 0) return;

    const applied = [];
    const subj = params.get('subject');
    if (subj && SUBJECT_CATALOG[subj]) {
      state.promptConfig.subject = subj;
      applied.push(SUBJECT_CATALOG[subj].name);
    }

    const grade = params.get('grade');
    const gradeNames = {
      g10: '高一（十年級）',
      g11: '高二（十一年級）',
      g12: '高三（十二年級・學測／分科）',
      highschool: '高三(含)以下各科',
    };
    if (grade && gradeNames[grade]) {
      state.promptConfig.grade = grade;
      applied.push(gradeNames[grade]);
    }

    const ai = params.get('ai');
    if (ai && ['gemini', 'chatgpt', 'both'].includes(ai)) {
      state.promptConfig.aiTarget = ai;
    }

    const mode = params.get('mode');
    if (mode && ['steplock', 'turn'].includes(mode)) {
      state.promptConfig.animMode = mode;
    }

    const style = params.get('style');
    if (style && ['compact', 'full'].includes(style)) {
      state.promptConfig.promptDensity = style;
    }

    const tts = params.get('tts');
    if (tts === '1' || tts === 'true') state.promptConfig.voiceReadAloud = true;
    else if (tts === '0' || tts === 'false') state.promptConfig.voiceReadAloud = false;

    const simple = params.get('simple');
    if (simple === '1' || simple === 'true') state.simpleMode = true;
    else if (simple === '0' || simple === 'false') state.simpleMode = false;

    const kParam = params.get('k');
    if (kParam !== null) {
      state.promptConfig.knowledgeItems = kParam
        .split(',')
        .map((s) => s.trim())
        .filter((k) => KNOWLEDGE_CATALOG[k]);
    }

    const solve = params.get('solve');
    if (solve && ['guide', 'debug'].includes(solve)) {
      state.promptConfig.solveMode = solve;
    }

    const track = params.get('track');
    if (track && MATH_TRACK_PROFILES[track]) {
      state.promptConfig.mathTrack = track;
      if (track !== 'all') applied.push(MATH_TRACK_PROFILES[track].short);
    }

    const rubric = params.get('rubric');
    if (rubric === '1' || rubric === 'true') state.promptConfig.rubricCheck = true;
    else if (rubric === '0' || rubric === 'false') state.promptConfig.rubricCheck = false;

    const theme = params.get('theme');
    if (theme && ['warm', 'mint', 'dark', 'contrast'].includes(theme)) {
      applyTheme(theme, false);
    }

    if (applied.length > 0 || theme || style || mode || ai || simple !== null) {
      const summary = applied.length > 0 ? applied.join('・') : '專屬預設';
      setTimeout(() => showToast(`已套用分享連結設定：${summary}`), 250);
    }
  }

  async function copyClassPresetLink() {
    const cfg = state.promptConfig;
    const theme = document.documentElement.dataset.theme || 'warm';
    const params = new URLSearchParams({
      subject: cfg.subject,
      grade: cfg.grade,
      track: cfg.mathTrack || 'all',
      solve: cfg.solveMode || 'guide',
      rubric: cfg.rubricCheck !== false ? '1' : '0',
      ai: cfg.aiTarget,
      mode: cfg.animMode,
      style: cfg.promptDensity,
      theme,
      tts: cfg.voiceReadAloud ? '1' : '0',
      simple: state.simpleMode ? '1' : '0',
    });
    if (cfg.knowledgeItems && cfg.knowledgeItems.length > 0) {
      params.set('k', cfg.knowledgeItems.join(','));
    }
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const shareUrl = `${baseUrl}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('已複製班級預設連結！貼到群組讓學生點開就能自動套用設定');
    } catch (_) {
      window.prompt('請複製以下班級預設連結：', shareUrl);
    }
  }

  // --------------------------------------------------------------------------
  // Upgrade 2: Local Mistake Notebook (IndexedDB + Fallback) & Star Badges
  // --------------------------------------------------------------------------
  let nbDbPromise = null;
  function openNotebookDB() {
    if (nbDbPromise) return nbDbPromise;
    nbDbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = window.indexedDB.open('sh_tutor_notebook_db', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('mistakes')) {
          db.createObjectStore('mistakes', { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open failed'));
    });
    return nbDbPromise;
  }

  async function dbLoadMistakes() {
    try {
      const db = await openNotebookDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction('mistakes', 'readonly');
        const req = tx.objectStore('mistakes').getAll();
        req.onsuccess = () => {
          const items = (req.result || []).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
          resolve(items);
        };
        req.onerror = () => reject(req.error);
      });
    } catch (_) {
      try {
        const raw = localStorage.getItem(NOTEBOOK_FALLBACK_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (__) {
        return [];
      }
    }
  }

  async function dbPutMistake(entry) {
    try {
      const db = await openNotebookDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('mistakes', 'readwrite');
        tx.objectStore('mistakes').put(entry);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {
      try {
        const cur = state.mistakes.filter((m) => m.id !== entry.id);
        cur.unshift(entry);
        localStorage.setItem(NOTEBOOK_FALLBACK_KEY, JSON.stringify(cur.slice(0, 25)));
      } catch (__) {
        // Ignore storage quota errors
      }
    }
  }

  async function dbDeleteMistake(id) {
    try {
      const db = await openNotebookDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('mistakes', 'readwrite');
        tx.objectStore('mistakes').delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {
      try {
        const cur = state.mistakes.filter((m) => m.id !== id);
        localStorage.setItem(NOTEBOOK_FALLBACK_KEY, JSON.stringify(cur));
      } catch (__) {
        // Ignore
      }
    }
  }

  // P2: Ebbinghaus Spaced Repetition Schedule (1 → 3 → 7 → 14 → 30 days)
  const EBBINGHAUS_DAYS = [1, 3, 7, 14, 30];

  function computeNextReviewIso(reviewCount = 0, fromDate = new Date()) {
    const idx = Math.max(0, Math.min(Number(reviewCount) || 0, EBBINGHAUS_DAYS.length - 1));
    const d = new Date(fromDate.getTime() + EBBINGHAUS_DAYS[idx] * 86400000);
    return d.toISOString();
  }

  function isMistakeDue(item, nowMs = Date.now()) {
    if (!item || item.mastered) return false;
    if (item.nextReviewAt) {
      const ts = Date.parse(item.nextReviewAt);
      if (Number.isFinite(ts)) return ts <= nowMs;
    }
    const createdTs = Date.parse(item.createdAt || '');
    if (Number.isFinite(createdTs)) return createdTs + 86400000 <= nowMs;
    return false;
  }

  function getReviewStatusMeta(item) {
    if (item.mastered) {
      return { text: '🏆 已熟練（完成間隔複習）', isDue: false };
    }
    const cnt = Number(item.reviewCount) || 0;
    const nowMs = Date.now();
    const targetTs = item.nextReviewAt
      ? Date.parse(item.nextReviewAt)
      : Date.parse(item.createdAt || '') + 86400000;
    if (!Number.isFinite(targetTs) || targetTs <= nowMs) {
      return { text: `🔥 今日待複習（第 ${cnt + 1} 輪）`, isDue: true };
    }
    const daysLeft = Math.max(1, Math.ceil((targetTs - nowMs) / 86400000));
    return { text: `📅 ${daysLeft} 天後複習（已完成 ${cnt} 輪）`, isDue: false };
  }

  function updateNotebookBadge() {
    if (dom.notebookCountBadge) {
      dom.notebookCountBadge.textContent = String(state.mistakes.length);
    }
    if (dom.nbDueCountBadge) {
      const dueCnt = state.mistakes.filter((m) => isMistakeDue(m)).length;
      dom.nbDueCountBadge.textContent = String(dueCnt);
    }
  }

  function getFilteredMistakes() {
    const f = state.nbFilter || 'all';
    const ef = state.nbErrorFilter || 'all';
    return state.mistakes.filter((m) => {
      if (f === 'due' && !isMistakeDue(m)) return false;
      if (f === 'unmastered' && m.mastered) return false;
      if (f !== 'all' && f !== 'unmastered' && f !== 'due' && m.subject !== f) return false;
      if (ef !== 'all') {
        const tags = Array.isArray(m.errorTags) ? m.errorTags : [];
        if (!tags.includes(ef)) return false;
      }
      return true;
    });
  }

  function renderDraftErrorTags() {
    if (!dom.saveErrorTagBar) return;
    const set = new Set(state.draftErrorTags || []);
    dom.saveErrorTagBar.querySelectorAll('.error-tag-chip').forEach((btn) => {
      const on = set.has(btn.dataset.errTag);
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function renderNotebookTopErrors() {
    if (!dom.notebookTopErrorsBar || !dom.notebookTopErrorsChips) return;
    const counts = new Map();
    state.mistakes.forEach((m) => {
      const tags = Array.isArray(m.errorTags) ? m.errorTags : [];
      tags.forEach((t) => {
        if (!ERROR_TAG_CATALOG[t]) return;
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    const top = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    if (top.length === 0) {
      dom.notebookTopErrorsBar.classList.add('is-hidden');
      return;
    }
    dom.notebookTopErrorsBar.classList.remove('is-hidden');
    dom.notebookTopErrorsChips.innerHTML = '';
    top.forEach(([tagKey, cnt]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nb-top-error-chip';
      btn.title = `點擊篩選錯因「${ERROR_TAG_CATALOG[tagKey]}」的所有錯題`;
      setUiText(btn, `🏷️ ${ERROR_TAG_CATALOG[tagKey]} ×${cnt}`);
      btn.addEventListener('click', () => {
        state.nbErrorFilter = state.nbErrorFilter === tagKey ? 'all' : tagKey;
        if (dom.notebookErrorFilters) {
          dom.notebookErrorFilters.querySelectorAll('[data-nb-err]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.nbErr === state.nbErrorFilter);
          });
        }
        renderNotebook();
      });
      dom.notebookTopErrorsChips.appendChild(btn);
    });
  }

  function getNotebookRank(total, mastered) {
    if (mastered >= 10) return '🏆 全科滿級分王者';
    if (mastered >= 5) return '🌟 解題達人';
    if (mastered >= 1 || total >= 3) return '⭐ 進階學習星';
    return '🌱 探索新手';
  }

  function renderNotebookTopWords() {
    if (!dom.notebookTopWordsBar || !dom.notebookTopWordsChips) return;
    const counts = new Map();
    state.mistakes.forEach((m) => {
      const mw = m && m.linkedMathWord;
      if (!mw || !mw.title) return;
      const key = Number.isInteger(mw.id) ? `id_${mw.id}` : mw.title;
      const prev = counts.get(key);
      if (prev) prev.count += 1;
      else counts.set(key, { mw, count: 1 });
    });
    const top = Array.from(counts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
    if (top.length === 0) {
      dom.notebookTopWordsBar.classList.add('is-hidden');
      return;
    }
    dom.notebookTopWordsBar.classList.remove('is-hidden');
    dom.notebookTopWordsChips.innerHTML = '';
    top.forEach(({ mw, count }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'math-words-smart-chip is-matched';
      btn.title = mw.misconception
        ? `點開重看「${mw.title}」互動動畫｜⚠️ ${mw.misconception}`
        : `點開重看「${mw.title}」互動動畫`;
      setUiText(btn, `📘 ${mw.title} ×${count} ▶`);
      btn.addEventListener('click', () => {
        if (dom.notebookModal) dom.notebookModal.classList.add('is-hidden');
        openMathWordsDrawer({ unitId: Number.isInteger(mw.id) ? mw.id : null, term: mw.term || mw.title });
      });
      dom.notebookTopWordsChips.appendChild(btn);
    });
  }

  function renderNotebook() {
    updateNotebookBadge();
    renderNotebookTopErrors();
    renderNotebookTopWords();
    const total = state.mistakes.length;
    const mastered = state.mistakes.filter((m) => m.mastered).length;
    const rank = getNotebookRank(total, mastered);

    setUiText(dom.notebookRankBadge, rank);
    setUiText(dom.notebookTotalText, `已收藏 ${total} 題`);
    setUiText(dom.notebookMasteredText, `⭐ 已弄懂 ${mastered} 題`);

    if (!dom.notebookGrid || !dom.notebookEmptyState) return;
    const list = getFilteredMistakes();
    dom.notebookGrid.innerHTML = '';
    dom.notebookEmptyState.classList.toggle('is-hidden', list.length > 0);

    list.forEach((item) => {
      const subjName = (SUBJECT_CATALOG[item.subject] || SUBJECT_CATALOG.auto).name;
      const card = document.createElement('article');
      card.className = `nb-card${item.mastered ? ' is-mastered' : ''}`;

      const img = document.createElement('img');
      img.className = 'nb-card-thumb';
      img.src = item.imageDataUrl;
      img.alt = `${subjName} 錯題縮圖`;
      card.appendChild(img);

      const body = document.createElement('div');
      body.className = 'nb-card-body';

      const meta = document.createElement('div');
      meta.className = 'nb-card-meta';
      const subjTag = document.createElement('span');
      subjTag.className = 'nb-card-subj';
      setUiText(subjTag, subjName);
      const dateSpan = document.createElement('span');
      dateSpan.textContent = item.dateLabel || '';
      meta.appendChild(subjTag);
      meta.appendChild(dateSpan);
      body.appendChild(meta);

      const noteText = item.confusedPart || item.wantToKnow || '已整理好的題目圖，點下方即可重新練習！';
      const note = document.createElement('p');
      note.className = 'nb-card-note';
      setUiText(note, noteText);
      body.appendChild(note);

      // P2: Ebbinghaus Spaced Repetition status & Practice Spent Time
      const revMeta = getReviewStatusMeta(item);
      const revRow = document.createElement('div');
      revRow.className = 'nb-review-row';
      const revPill = document.createElement('span');
      revPill.className = `nb-review-pill${revMeta.isDue ? ' is-due' : ''}`;
      setUiText(revPill, revMeta.text);
      revRow.appendChild(revPill);
      if (Number(item.spentSeconds) > 0) {
        const spentPill = document.createElement('span');
        spentPill.className = 'nb-spent-pill';
        setUiText(spentPill, `⏱️ 耗時 ${studyTimer.formatClock(item.spentSeconds)}`);
        revRow.appendChild(spentPill);
      }
      body.appendChild(revRow);

      // Interactive per-card Error-Cause Tags (toggle anytime & auto-saved to IndexedDB)
      const errRow = document.createElement('div');
      errRow.className = 'nb-card-err-tags';
      const itemTagSet = new Set(Array.isArray(item.errorTags) ? item.errorTags : []);
      Object.entries(ERROR_TAG_CATALOG).forEach(([tagKey, tagLabel]) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `nb-err-pill${itemTagSet.has(tagKey) ? ' is-active' : ''}`;
        pill.title = `點擊標記／取消錯因：${tagLabel}`;
        setUiText(pill, itemTagSet.has(tagKey) ? `✓ ${tagLabel}` : `+ ${tagLabel}`);
        pill.addEventListener('click', async () => {
          const next = new Set(Array.isArray(item.errorTags) ? item.errorTags : []);
          if (next.has(tagKey)) next.delete(tagKey);
          else next.add(tagKey);
          item.errorTags = Array.from(next);
          await dbPutMistake(item);
          renderNotebook();
        });
        errRow.appendChild(pill);
      });
      body.appendChild(errRow);

      if (item.linkedMathWord && item.linkedMathWord.title) {
        const mw = item.linkedMathWord;
        const mwTag = document.createElement('span');
        mwTag.className = 'nb-mathword-tag';
        setUiText(mwTag, `📘 ${formatMathUnitShortGrade(mw.grade)}・${mw.title}`);
        body.appendChild(mwTag);
        if (mw.misconception) {
          const mis = document.createElement('p');
          mis.className = 'nb-mathword-miscon';
          setUiText(mis, `⚠️ 迷思提醒：${mw.misconception}`);
          body.appendChild(mis);
        }
      }

      const actions = document.createElement('div');
      actions.className = 'nb-card-actions';

      const masterBtn = document.createElement('button');
      masterBtn.type = 'button';
      masterBtn.className = `btn btn-secondary nb-master-btn${item.mastered ? ' is-done' : ''}`;
      setUiText(masterBtn, item.mastered ? '✅ 已弄懂' : '⭐ 弄懂了');
      masterBtn.addEventListener('click', async () => {
        const prevTotal = state.mistakes.length;
        const prevMastered = state.mistakes.filter((m) => m.mastered).length;
        const prevRank = getNotebookRank(prevTotal, prevMastered);

        item.mastered = !item.mastered;
        await dbPutMistake(item);

        const nextMastered = state.mistakes.filter((m) => m.mastered).length;
        const nextRank = getNotebookRank(prevTotal, nextMastered);
        const didRankUp = item.mastered && nextRank !== prevRank;

        if (item.mastered) {
          triggerStarBurst(masterBtn, 'gold');
          if (dom.notebookRankBadge) {
            dom.notebookRankBadge.classList.remove('is-celebrate');
            void dom.notebookRankBadge.offsetWidth;
            dom.notebookRankBadge.classList.add('is-celebrate');
            if (didRankUp) triggerStarBurst(dom.notebookRankBadge, 'gold');
          }
          playEncourageCue(didRankUp ? 'cue_rank_up' : 'cue_mastered_star');
        }
        renderNotebook();
        if (didRankUp) {
          showToast(`🎉 恭喜升級新稱號：${nextRank}！`);
        } else {
          showToast(item.mastered ? '⭐ 太棒了！獲得一顆學習星星！' : '已改回待複習狀態');
        }
      });

      const reloadBtn = document.createElement('button');
      reloadBtn.type = 'button';
      reloadBtn.className = 'btn btn-secondary';
      setUiText(reloadBtn, '🔄 重新練習');
      reloadBtn.addEventListener('click', () => {
        if (item.subject && SUBJECT_CATALOG[item.subject]) {
          state.promptConfig.subject = item.subject;
        }
        if (item.grade && ['g10', 'g11', 'g12', 'highschool'].includes(item.grade)) {
          state.promptConfig.grade = item.grade;
        }
        state.promptConfig.confusedPart = item.confusedPart || '';
        state.promptConfig.wantToKnow = item.wantToKnow || '';
        state.promptConfig.linkedMathWord = item.linkedMathWord || null;
        updateActiveSubjectBadge(state.promptConfig.subject);
        syncPromptControlsToState();
        loadImageFromSource(item.imageDataUrl, `從錯題本載入：${subjName}`);
        if (dom.notebookModal) dom.notebookModal.classList.add('is-hidden');
      });

      actions.appendChild(masterBtn);
      if (!item.mastered) {
        const nextStageIdx = Math.min((Number(item.reviewCount) || 0) + 1, EBBINGHAUS_DAYS.length - 1);
        const nextDays = EBBINGHAUS_DAYS[nextStageIdx];
        const reviewCheckBtn = document.createElement('button');
        reviewCheckBtn.type = 'button';
        reviewCheckBtn.className = 'btn btn-secondary nb-review-check-btn';
        reviewCheckBtn.title = '依艾賓浩斯記憶曲線（1→3→7→14→30天）打卡完成本輪複習並排定下次日期';
        setUiText(reviewCheckBtn, `🧠 完成複習 (+${nextDays}天)`);
        reviewCheckBtn.addEventListener('click', async () => {
          const now = new Date();
          const newCount = (Number(item.reviewCount) || 0) + 1;
          item.reviewCount = newCount;
          item.lastReviewedAt = now.toISOString();
          item.nextReviewAt = computeNextReviewIso(newCount, now);
          if (newCount >= EBBINGHAUS_DAYS.length) {
            item.mastered = true;
          }
          await dbPutMistake(item);
          triggerStarBurst(reviewCheckBtn, 'gold');
          renderNotebook();
          showToast(
            item.mastered
              ? '🏆 已完成 5 輪艾賓浩斯記憶曲線複習，自動升級為「已弄懂」！'
              : `🧠 第 ${newCount} 輪複習打卡完成！已排定 ${EBBINGHAUS_DAYS[Math.min(newCount, EBBINGHAUS_DAYS.length - 1)]} 天後再次複習`
          );
        });
        actions.appendChild(reviewCheckBtn);
      }
      actions.appendChild(reloadBtn);

      if (item.linkedMathWord && Number.isInteger(item.linkedMathWord.id)) {
        const mwBtn = document.createElement('button');
        mwBtn.type = 'button';
        mwBtn.className = 'btn btn-secondary nb-word-anim-btn';
        setUiText(mwBtn, '📘 重看詞語動畫');
        mwBtn.addEventListener('click', () => {
          if (dom.notebookModal) dom.notebookModal.classList.add('is-hidden');
          openMathWordsDrawer({
            unitId: item.linkedMathWord.id,
            term: item.linkedMathWord.term || item.linkedMathWord.title,
          });
        });
        actions.appendChild(mwBtn);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-soft';
      setUiText(delBtn, '刪除');
      delBtn.addEventListener('click', async () => {
        state.mistakes = state.mistakes.filter((m) => m.id !== item.id);
        await dbDeleteMistake(item.id);
        renderNotebook();
        showToast('已從本機錯題本移除');
      });

      actions.appendChild(delBtn);
      body.appendChild(actions);
      card.appendChild(body);
      dom.notebookGrid.appendChild(card);
    });
  }

  async function loadMistakes() {
    state.mistakes = await dbLoadMistakes();
    updateNotebookBadge();
  }

  async function saveCurrentToNotebook() {
    if (!state.hasImage) {
      showToast('請先上傳或拍下題目圖片再存進錯題本喔！');
      return;
    }
    const exported = buildExportCanvas();
    const maxW = 720;
    const scale = Math.min(1, maxW / Math.max(exported.width, exported.height));
    const thumb = document.createElement('canvas');
    thumb.width = Math.max(1, Math.round(exported.width * scale));
    thumb.height = Math.max(1, Math.round(exported.height * scale));
    thumb.getContext('2d').drawImage(exported, 0, 0, thumb.width, thumb.height);

    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dateLabel = `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

    // Keep linked Math-Words unit, or auto-detect top matched math unit for math/auto subjects
    let savedMathWord = state.promptConfig.linkedMathWord
      ? { ...state.promptConfig.linkedMathWord }
      : null;
    if (!savedMathWord && (state.promptConfig.subject === 'math' || state.promptConfig.subject === 'auto')) {
      const combined = `${state.promptConfig.confusedPart || ''} ${state.promptConfig.wantToKnow || ''}`.trim();
      const topMatch = findMatchingMathWordUnits(combined)[0];
      if (topMatch && topMatch.unit) {
        savedMathWord = {
          id: topMatch.unit.id,
          grade: topMatch.unit.grade,
          title: topMatch.unit.title,
          term: topMatch.matchedTerm || topMatch.unit.title,
          summary: topMatch.unit.summary || '',
          misconception: topMatch.unit.misconception || '',
        };
      }
    }

    const autoErrorTags = new Set(state.draftErrorTags || []);
    if (autoErrorTags.size === 0 && (state.promptConfig.selectedOptions || []).length > 0) {
      autoErrorTags.add('multi_trap');
    }

    const spentSeconds = studyTimer.getSpentSeconds();
    const entry = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      createdAt: now.toISOString(),
      dateLabel,
      subject: state.promptConfig.subject,
      grade: state.promptConfig.grade,
      confusedPart: (state.promptConfig.confusedPart || '').trim(),
      wantToKnow: (state.promptConfig.wantToKnow || '').trim(),
      errorTags: Array.from(autoErrorTags),
      linkedMathWord: savedMathWord,
      imageDataUrl: thumb.toDataURL('image/jpeg', 0.86),
      mastered: false,
      reviewCount: 0,
      lastReviewedAt: null,
      nextReviewAt: computeNextReviewIso(0, now),
      spentSeconds,
    };

    state.mistakes.unshift(entry);
    state.draftErrorTags = [];
    renderDraftErrorTags();
    await dbPutMistake(entry);
    updateNotebookBadge();
    triggerStarBurst(dom.saveMistakeBtn, 'gold');
    hopMascot();
    playEncourageCue('cue_saved_mistake');
    showToast(
      savedMathWord
        ? `📓 已存進錯題本並標記「${savedMathWord.title}」！共收藏 ${state.mistakes.length} 題`
        : `📓 已存進本機錯題本！目前共收藏 ${state.mistakes.length} 題`
    );
  }

  function printMistakeReviewSheet() {
    const list = getFilteredMistakes();
    if (list.length === 0) {
      showToast('目前篩選條件下沒有錯題可以列印喔！');
      return;
    }
    const esc = (s) =>
      String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    const fmt = (s) => esc(s);

    const hideNotes = !!(dom.printHideNotesChk && dom.printHideNotesChk.checked);
    const cardsHtml = list
      .map((item, idx) => {
        const subjName = (SUBJECT_CATALOG[item.subject] || SUBJECT_CATALOG.auto).name;
        const status = item.mastered ? '⭐ 已弄懂' : '📝 待複習';
        const note = item.confusedPart || item.wantToKnow || '請試著自己再算／回答一次，寫下解題想法！';
        const errTagLabels = (Array.isArray(item.errorTags) ? item.errorTags : [])
          .map((k) => ERROR_TAG_CATALOG[k])
          .filter(Boolean);
        const errHtml = !hideNotes && errTagLabels.length > 0
          ? `<div class="sheet-note" style="background:#fef1e1;border-color:#f59f3b;"><strong>${fmt('🏷️ 錯因標籤：')}</strong>${fmt(errTagLabels.join('、'))}</div>`
          : '';
        const mwHtml =
          !hideNotes && item.linkedMathWord && item.linkedMathWord.title
            ? `<div class="sheet-mw"><strong>${fmt(`📘 對應數學概念：${formatMathUnitGrade(item.linkedMathWord.grade)}「${item.linkedMathWord.title}」`)}</strong>${
                item.linkedMathWord.misconception
                  ? ` ｜ <span>${fmt(`⚠️ 迷思提醒口訣：${item.linkedMathWord.misconception}`)}</span>`
                  : ''
              }</div>`
            : '';
        const noteHtml = hideNotes
          ? `<div class="sheet-note" style="background:#f1f5f9;border-color:#cbd5e1;color:#475569;">${fmt('📝 純考卷自測模式（已隱藏當時筆記與提示，請獨立作答！）')}</div>`
          : `<div class="sheet-note"><strong>${fmt('當時不懂處：')}</strong>${fmt(note)}</div>`;
        return `
          <div class="sheet-item">
            <div class="sheet-head">
              <strong>${fmt(`第 ${idx + 1} 題・${subjName}`)}</strong>
              <span>${fmt(status)} ｜ ${esc(item.dateLabel || '')}</span>
            </div>
            <div class="sheet-grid">
              <img src="${item.imageDataUrl}" alt="題目圖" />
              <div class="sheet-work">
                ${noteHtml}
                ${errHtml}
                ${mwHtml}
                <div class="sheet-blank">${fmt('✍️ 段考／學測前自我練習與驗算區：')}</div>
              </div>
            </div>
          </div>`;
      })
      .join('\n');

    const html = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8" />
<title>段考／學測前錯題複習單 — 高中全科圖解小幫手</title>
<style>
  body { font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif; color: #141f33; margin: 20px; line-height: 1.75; }
  .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #3b4cc0; padding-bottom: 10px; margin-bottom: 18px; }
  h1 { margin: 0; font-size: 20px; color: #3b4cc0; }
  .print-btn { padding: 8px 16px; border: none; border-radius: 999px; background: #3b4cc0; color: #fff; font-weight: 700; cursor: pointer; }
  .sheet-item { border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 12px 14px; margin-bottom: 16px; break-inside: avoid; }
  .sheet-head { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px; color: #475569; }
  .sheet-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 14px; align-items: start; }
  .sheet-grid img { width: 100%; max-height: 240px; object-fit: contain; border: 1px solid #e2e8f0; border-radius: 8px; }
  .sheet-note { font-size: 13px; background: #fff8ee; border: 1px solid #f5d0a9; border-radius: 8px; padding: 8px; margin-bottom: 8px; }
  .sheet-mw { font-size: 12.5px; background: #eff6ff; border: 1px solid #93c5fd; color: #1e3a8a; border-radius: 8px; padding: 7px 9px; margin-bottom: 8px; }
  .sheet-blank { min-height: 130px; border: 1.5px dashed #94a3b8; border-radius: 8px; padding: 8px; font-size: 12px; color: #64748b; }
  ruby.zy { display: inline-flex; align-items: center; vertical-align: -0.04em; margin-right: 0.08em; }
  ruby.zy rt.zy-rt { display: inline-flex !important; position: static !important; align-items: center; margin-left: 0.12em; font-size: max(8px, 0.37em); line-height: 1; }
  ruby.zy rt.zy-rt.is-neutral { flex-direction: column; }
  ruby.zy .zy-ph { display: inline-flex; flex-direction: column; align-items: center; line-height: 0.92; }
  ruby.zy .zy-s { display: block; line-height: 0.92; }
  ruby.zy .zy-t { display: inline-block; margin-left: 0.02em; font-size: 1.08em; font-weight: 700; }
  ruby.zy .zy-dot { display: block; font-size: 1.15em; font-weight: 700; line-height: 0.5; margin-bottom: 0.05em; }
  @media print { .no-print { display: none; } body { margin: 8mm; } }
</style>
</head>
<body>
  <div class="top">
    <h1>${fmt(`📓 我的段考前錯題複習單（共 ${list.length} 題）`)}</h1>
    <button class="print-btn no-print" onclick="window.print()">🖨️ 列印／存成 PDF</button>
  </div>
  ${cardsHtml}
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank', 'noopener');
    if (!win) {
      showToast('瀏覽器阻擋了彈出視窗，請允許開啟新分頁來列印複習單');
    } else {
      showToast(hideNotes ? '🖨️ 已開啟「純考卷自測版」錯題複習單！' : '🖨️ 已開啟段考／學測前錯題複習單！');
    }
  }

  function exportMistakesJson() {
    if (!state.mistakes.length) {
      showToast('目前錯題本還沒有題目可匯出喔！');
      return;
    }
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const payload = {
      app: 'senior-high-study-helper',
      schemaVersion: 1,
      exportedAt: now.toISOString(),
      count: state.mistakes.length,
      mistakes: state.mistakes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `高中錯題本備份_${stamp}.json`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`💾 已匯出 ${state.mistakes.length} 題錯題備份檔（可跨裝置匯入或上傳雲端保存）！`);
  }

  async function importMistakesJson(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed && parsed.mistakes) ? parsed.mistakes : null;
      if (!list) {
        showToast('備份檔格式不正確，請選擇本程式匯出的 .json 檔案');
        return;
      }
      const existingIds = new Set(state.mistakes.map((m) => m.id));
      let added = 0;
      let skipped = 0;
      for (const item of list) {
        if (!item || typeof item !== 'object' || !item.imageDataUrl) {
          skipped += 1;
          continue;
        }
        const entryId = String(item.id || `m_imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
        if (existingIds.has(entryId)) {
          skipped += 1;
          continue;
        }
        const normalized = {
          id: entryId,
          createdAt: item.createdAt || new Date().toISOString(),
          dateLabel: item.dateLabel || '',
          subject: SUBJECT_CATALOG[item.subject] ? item.subject : 'auto',
          grade: ['g10', 'g11', 'g12', 'highschool'].includes(item.grade) ? item.grade : 'g11',
          confusedPart: String(item.confusedPart || ''),
          wantToKnow: String(item.wantToKnow || ''),
          errorTags: Array.isArray(item.errorTags) ? item.errorTags.filter((t) => ERROR_TAG_CATALOG[t]) : [],
          linkedMathWord: item.linkedMathWord || null,
          imageDataUrl: String(item.imageDataUrl),
          mastered: !!item.mastered,
          reviewCount: Number(item.reviewCount) || 0,
          lastReviewedAt: item.lastReviewedAt || null,
          nextReviewAt: item.nextReviewAt || computeNextReviewIso(Number(item.reviewCount) || 0, new Date(item.createdAt || Date.now())),
          spentSeconds: Number(item.spentSeconds) || 0,
        };
        existingIds.add(entryId);
        state.mistakes.push(normalized);
        await dbPutMistake(normalized);
        added += 1;
      }
      state.mistakes.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      renderNotebook();
      showToast(`📂 匯入完成：新增 ${added} 題錯題${skipped ? `（略過 ${skipped} 題重複或無效）` : ''}！`);
    } catch (_) {
      showToast('無法解析這份 JSON 備份檔，請確認檔案未損毀');
    }
  }

  // --------------------------------------------------------------------------
  // Unified Math Concept Center (高中 1–3 年級 36 單元 ＋ 國中 7–9 年級 36 單元)
  // --------------------------------------------------------------------------
  const MATH_WORDS_STARTERS = {
    g10: [200, 208, 211],        // 算幾不等式、排列組合 P與C、正餘弦定理
    g11: [212, 215, 222],        // 三角函數波形、平面向量內積、線性變換矩陣
    g12: [226, 229, 233],        // 導數切線斜率、定積分面積、橢圓標準式
    highschool: [211, 215, 226],
  };

  let activeMathUnitId = -1;
  let mathTwinsBand = 'sh';
  let mathStrategyCat = 'all';
  let scienceSubjFilter = 'all';
  let activeScienceId = 'phy_incline';
  const scienceParamState = {};

  function getAllMathUnits() {
    if (Array.isArray(window.ALL_MATH_WORDS_INDEX)) return window.ALL_MATH_WORDS_INDEX;
    return Array.isArray(window.SH_MATH_WORDS_INDEX) ? window.SH_MATH_WORDS_INDEX : [];
  }

  function getMathUnitByIdSafe(id) {
    if (typeof window.getMathUnitById === 'function') return window.getMathUnitById(id);
    return getAllMathUnits().find((u) => u.id === Number(id)) || null;
  }

  function formatMathUnitGrade(g) {
    const n = Number(g);
    if (n === 10) return '高一（10 年級）';
    if (n === 11) return '高二（11 年級）';
    if (n === 12) return '高三（12 年級）';
    if (n >= 7) return `國中 ${n} 年級`;
    return `年級 ${n}`;
  }

  function formatMathUnitShortGrade(g) {
    const n = Number(g);
    if (n === 10) return '高一';
    if (n === 11) return '高二';
    if (n === 12) return '高三';
    if (n === 7) return '國一';
    if (n === 8) return '國二';
    if (n === 9) return '國三';
    return `${n}年級`;
  }

  function getDefaultShGradeNum() {
    const g = state.promptConfig.grade || 'g11';
    if (g === 'g10') return 10;
    if (g === 'g12') return 12;
    return 11;
  }

  function getDefaultJhGradeNum() {
    return 9;
  }

  function getCurrentThemeKey() {
    const t = document.documentElement.dataset.theme || 'warm';
    return ['mint', 'contrast', 'dark'].includes(t) ? t : 'paper';
  }

  function syncShMathWordsIframe(payload = {}) {
    if (!dom.shMathWordsFrame || !state.shMathWordsFrameLoaded) return;
    const msg = {
      type: 'SH_MATH_WORDS_SYNC',
      theme: getCurrentThemeKey(),
      ...payload,
    };
    if (!state.shMathWordsFrameReady || !dom.shMathWordsFrame.contentWindow) {
      state.shMathWordsPendingSync = msg;
      return;
    }
    try {
      dom.shMathWordsFrame.contentWindow.postMessage(msg, '*');
    } catch (_) {}
  }

  function syncJhMathWordsIframe(payload = {}) {
    if (!dom.jhMathWordsFrame || !state.jhMathWordsFrameLoaded) return;
    const msg = {
      type: 'JH_MATH_WORDS_SYNC',
      theme: getCurrentThemeKey(),
      ...payload,
    };
    if (!state.jhMathWordsFrameReady || !dom.jhMathWordsFrame.contentWindow) {
      state.jhMathWordsPendingSync = msg;
      return;
    }
    try {
      dom.jhMathWordsFrame.contentWindow.postMessage(msg, '*');
    } catch (_) {}
  }

  function syncMathWordsIframe(payload = {}) {
    // Keep both Senior High and Junior High iframes in sync for theme/stop commands
    if (payload.theme || payload.stop) {
      syncShMathWordsIframe({ theme: payload.theme || getCurrentThemeKey(), stop: !!payload.stop });
      syncJhMathWordsIframe({ theme: payload.theme || getCurrentThemeKey(), stop: !!payload.stop });
    }
  }

  // #2: 7–12 Grade Cross-Stage Spiral Prerequisite Ladder Bar (auto-updated per active unit)
  function renderMathWordsLadder(unitId) {
    activeMathUnitId = Number.isInteger(unitId) ? unitId : -1;
    if (!dom.mathWordsLadderBar || !dom.mathWordsPrereqGroup || !dom.mathWordsNextGroup) return;
    const ladder = window.MATH_WORDS_LADDER || {};
    const entry = ladder[activeMathUnitId];
    const isOverlayTab =
      state.activeMathWordsTab === 'twins' ||
      state.activeMathWordsTab === 'strategy' ||
      state.activeMathWordsTab === 'science';

    if (isOverlayTab || activeMathUnitId < 0 || !entry || (!entry.prereqs.length && !entry.next.length)) {
      dom.mathWordsLadderBar.classList.add('is-hidden');
      return;
    }

    dom.mathWordsLadderBar.classList.remove('is-hidden');
    dom.mathWordsPrereqGroup.innerHTML = '';
    dom.mathWordsNextGroup.innerHTML = '';

    if (entry.prereqs.length > 0) {
      const lbl = document.createElement('span');
      lbl.className = 'ladder-label';
      setUiText(lbl, activeMathUnitId >= 200 ? '⬅️ 霧煞煞先回顧先修／國中基礎：' : '⬅️ 霧煞煞先回顧基礎：');
      dom.mathWordsPrereqGroup.appendChild(lbl);
      entry.prereqs.forEach((pid) => {
        const u = getMathUnitByIdSafe(pid);
        if (!u) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ladder-pill';
        btn.dataset.ladderUnitId = String(u.id);
        btn.title = `${formatMathUnitGrade(u.grade)}「${u.title}」：${u.summary || ''}`;
        setUiText(btn, `${formatMathUnitShortGrade(u.grade)}・${u.title}`);
        btn.addEventListener('click', () => openMathWordsDrawer({ unitId: u.id, term: u.title }));
        dom.mathWordsPrereqGroup.appendChild(btn);
      });
    }

    if (entry.next.length > 0) {
      const lbl = document.createElement('span');
      lbl.className = 'ladder-label';
      setUiText(lbl, activeMathUnitId < 200 ? '➡️ 學會後銜接進階／高中：' : '➡️ 學會後可挑戰進階：');
      dom.mathWordsNextGroup.appendChild(lbl);
      entry.next.forEach((nid) => {
        const u = getMathUnitByIdSafe(nid);
        if (!u) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ladder-pill is-next';
        btn.dataset.ladderUnitId = String(u.id);
        btn.title = `${formatMathUnitGrade(u.grade)}「${u.title}」：${u.summary || ''}`;
        setUiText(btn, `${formatMathUnitShortGrade(u.grade)}・${u.title}`);
        btn.addEventListener('click', () => openMathWordsDrawer({ unitId: u.id, term: u.title }));
        dom.mathWordsNextGroup.appendChild(btn);
      });
    }
  }

  // #1: 24 Pairs of Easily Confused Math Words Side-by-Side Comparison View (SH 12 + JH 12)
  function renderMathTwinsGrid(band = 'sh', highlightTwinId = '') {
    if (!dom.mathTwinsGrid) return;
    const twins = Array.isArray(window.MATH_WORDS_TWINS) ? window.MATH_WORDS_TWINS : [];
    mathTwinsBand = band || 'sh';

    if (dom.mathTwinsFilterGroup) {
      dom.mathTwinsFilterGroup.querySelectorAll('.twins-filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.twinBand === mathTwinsBand);
      });
    }

    const filtered = twins.filter((t) => {
      if (mathTwinsBand === 'all') return true;
      if (mathTwinsBand === 'sh') return ['g10', 'g11', 'g12'].includes(t.band);
      if (mathTwinsBand === 'jh') return ['g7', 'g8', 'g9'].includes(t.band);
      return t.band === mathTwinsBand;
    });
    dom.mathTwinsGrid.innerHTML = '';

    let highlightEl = null;
    filtered.forEach((twin) => {
      const card = document.createElement('article');
      card.className = `twin-card${highlightTwinId && twin.id === highlightTwinId ? ' is-highlighted' : ''}`;
      card.dataset.twinId = twin.id;

      const head = document.createElement('div');
      head.className = 'twin-card-head';
      const h4 = document.createElement('h4');
      setUiText(h4, `⚡ ${twin.title}`);
      const bTag = document.createElement('span');
      bTag.className = 'twin-band-tag';
      setUiText(bTag, twin.gradeLabel);
      head.appendChild(h4);
      head.appendChild(bTag);
      card.appendChild(head);

      const pairGrid = document.createElement('div');
      pairGrid.className = 'twin-pair-grid';
      [twin.left, twin.right].forEach((side) => {
        const box = document.createElement('div');
        box.className = 'twin-side';
        const sh = document.createElement('div');
        sh.className = 'twin-side-head';
        const st = document.createElement('strong');
        setUiText(st, side.label);
        const tg = document.createElement('span');
        tg.className = 'twin-side-tag';
        setUiText(tg, side.tag);
        sh.appendChild(st);
        sh.appendChild(tg);
        box.appendChild(sh);

        const svgWrap = document.createElement('div');
        svgWrap.className = 'twin-side-svg';
        svgWrap.innerHTML = side.svg || '';
        box.appendChild(svgWrap);

        const desc = document.createElement('p');
        setUiText(desc, side.desc);
        box.appendChild(desc);
        pairGrid.appendChild(box);
      });
      card.appendChild(pairGrid);

      const mantra = document.createElement('div');
      mantra.className = 'twin-mantra';
      setUiText(mantra, `💡 秒記口訣：${twin.mantra}`);
      card.appendChild(mantra);

      const actions = document.createElement('div');
      actions.className = 'twin-card-actions';

      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.className = 'btn btn-secondary';
      setUiText(leftBtn, `▶ 玩「${twin.left.term}」動畫`);
      leftBtn.addEventListener('click', () => {
        openMathWordsDrawer({ unitId: twin.left.unitId, term: twin.left.term });
      });
      actions.appendChild(leftBtn);

      if (twin.right.unitId !== twin.left.unitId || twin.right.term !== twin.left.term) {
        const rightBtn = document.createElement('button');
        rightBtn.type = 'button';
        rightBtn.className = 'btn btn-secondary';
        setUiText(rightBtn, `▶ 玩「${twin.right.term}」動畫`);
        rightBtn.addEventListener('click', () => {
          openMathWordsDrawer({ unitId: twin.right.unitId, term: twin.right.term });
        });
        actions.appendChild(rightBtn);
      }

      const sendBtn = document.createElement('button');
      sendBtn.type = 'button';
      sendBtn.className = 'btn btn-cobalt';
      setUiText(sendBtn, '✨ 帶這組迷思回主畫面問 Gemini');
      sendBtn.addEventListener('click', () => {
        const unit = getMathUnitByIdSafe(twin.left.unitId) || { id: twin.left.unitId, grade: getDefaultShGradeNum() };
        applyMathWordFromIframe({
          id: twin.left.unitId,
          grade: unit.grade || getDefaultShGradeNum(),
          title: twin.title,
          term: twin.title,
          summary: twin.mantra,
          misconception: twin.misconception,
        });
      });
      actions.appendChild(sendBtn);

      card.appendChild(actions);
      dom.mathTwinsGrid.appendChild(card);
      if (highlightTwinId && twin.id === highlightTwinId) highlightEl = card;
    });

    if (highlightEl) {
      setTimeout(() => {
        try {
          highlightEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (_) {}
      }, 60);
    }
  }

  // P1: 8 Cross-Chapter High School Math Problem-Solving Decision Trees (破題決策樹)
  function renderMathStrategyGrid(cat = 'all') {
    if (!dom.mathStrategyGrid) return;
    const trees = Array.isArray(window.SH_MATH_STRATEGY_TREES) ? window.SH_MATH_STRATEGY_TREES : [];
    mathStrategyCat = cat || 'all';

    if (dom.mathStrategyFilterGroup) {
      dom.mathStrategyFilterGroup.querySelectorAll('.twins-filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.stratCat === mathStrategyCat);
      });
    }

    const activeTrack = state.promptConfig.mathTrack || 'all';
    const filtered = trees.filter((t) => mathStrategyCat === 'all' || t.category === mathStrategyCat);
    dom.mathStrategyGrid.innerHTML = '';

    filtered.forEach((tree) => {
      const card = document.createElement('article');
      card.className = 'strategy-card';
      card.dataset.strategyId = tree.id;

      const head = document.createElement('div');
      head.className = 'twin-card-head';
      const h4 = document.createElement('h4');
      setUiText(h4, `🧭 ${tree.title}`);
      const badge = document.createElement('span');
      badge.className = 'twin-band-tag';
      const trackLabels = (tree.tracks || [])
        .map((tk) => (MATH_TRACK_PROFILES[tk] ? MATH_TRACK_PROFILES[tk].short : tk))
        .join('／');
      const trackMatch = activeTrack !== 'all' && Array.isArray(tree.tracks) && tree.tracks.includes(activeTrack);
      setUiText(badge, `${tree.categoryLabel}${trackLabels ? `｜${trackLabels}` : ''}${trackMatch ? ' ✓符合分流' : ''}`);
      head.appendChild(h4);
      head.appendChild(badge);
      card.appendChild(head);

      const triggerBox = document.createElement('div');
      triggerBox.className = 'strategy-trigger';
      setUiText(triggerBox, `🎯 ${tree.trigger}`);
      card.appendChild(triggerBox);

      const branchList = document.createElement('div');
      branchList.className = 'strategy-branch-list';

      (tree.branches || []).forEach((br, idx) => {
        const row = document.createElement('div');
        row.className = 'strategy-branch-row';

        const top = document.createElement('div');
        top.className = 'strategy-branch-top';
        const cond = document.createElement('span');
        cond.className = 'strategy-branch-cond';
        setUiText(cond, `條件 ${idx + 1}：${br.cond}`);
        const method = document.createElement('span');
        method.className = 'strategy-branch-method';
        setUiText(method, `→ ${br.method}`);
        top.appendChild(cond);
        top.appendChild(method);
        row.appendChild(top);

        const formula = document.createElement('div');
        formula.className = 'strategy-branch-formula';
        setUiText(formula, `📐 ${br.formula}`);
        row.appendChild(formula);

        const foot = document.createElement('div');
        foot.className = 'strategy-branch-foot';
        const trap = document.createElement('span');
        trap.className = 'strategy-branch-trap';
        setUiText(trap, `⚠️ ${br.trap}`);
        foot.appendChild(trap);

        const u = getMathUnitByIdSafe(br.unitId);
        if (u) {
          const jumpBtn = document.createElement('button');
          jumpBtn.type = 'button';
          jumpBtn.className = 'strategy-jump-btn';
          jumpBtn.title = `跳轉觀看 ${formatMathUnitGrade(u.grade)}「${u.title}」互動動畫`;
          setUiText(jumpBtn, `▶ ${formatMathUnitShortGrade(u.grade)}動畫`);
          jumpBtn.addEventListener('click', () => {
            openMathWordsDrawer({ unitId: u.id, term: br.method });
          });
          foot.appendChild(jumpBtn);
        }

        row.appendChild(foot);
        branchList.appendChild(row);
      });
      card.appendChild(branchList);

      const actions = document.createElement('div');
      actions.className = 'twin-card-actions';
      const sendBtn = document.createElement('button');
      sendBtn.type = 'button';
      sendBtn.className = 'btn btn-cobalt';
      setUiText(sendBtn, '✨ 帶這套破題決策樹回主畫面問 Gemini');
      sendBtn.addEventListener('click', () => {
        const firstUnitId = tree.branches && tree.branches[0] ? tree.branches[0].unitId : 200;
        const unit = getMathUnitByIdSafe(firstUnitId) || { id: firstUnitId, grade: getDefaultShGradeNum() };
        const methodList = (tree.branches || []).map((b) => b.method).join('／');
        const trapList = (tree.branches || []).slice(0, 2).map((b) => b.trap).join('；');
        applyMathWordFromIframe({
          id: unit.id,
          grade: unit.grade || getDefaultShGradeNum(),
          title: tree.title,
          term: tree.categoryLabel,
          summary: `${tree.trigger}；優先分流比較：${methodList}`,
          misconception: `請先引導我依題目條件從「${methodList}」選出正確破題工具，並注意：${trapList}`,
        });
      });
      actions.appendChild(sendBtn);
      card.appendChild(actions);

      dom.mathStrategyGrid.appendChild(card);
    });
  }

  // P2: Senior High Physics (6) & Chemistry (6) Interactive SVG Simulator
  function renderScienceStage(unitId) {
    const units = Array.isArray(window.SH_SCIENCE_WORDS) ? window.SH_SCIENCE_WORDS : [];
    const unit = units.find((u) => u.id === unitId) || units[0];
    if (!unit || !dom.scienceSvgBox) return;
    activeScienceId = unit.id;

    if (dom.scienceUnitGrid) {
      dom.scienceUnitGrid.querySelectorAll('.science-unit-btn').forEach((btn) => {
        const active = btn.dataset.sciId === unit.id;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }

    if (!scienceParamState[unit.id]) {
      scienceParamState[unit.id] = {
        p1: unit.params[0] ? unit.params[0].def : 0,
        p2: unit.params[1] ? unit.params[1].def : 0,
      };
    }
    const vals = scienceParamState[unit.id];

    setUiText(dom.scienceStageBadge, `${unit.subjectLabel}｜${formatMathUnitShortGrade(unit.grade)}`);
    setUiText(dom.scienceStageTitle, unit.title);
    setUiText(dom.scienceSummary, `📘 核心原理：${unit.summary}`);
    setUiText(dom.scienceMiscon, `⚠️ 學測／分科必防迷思：${unit.misconception}`);

    const updateVisual = () => {
      const out = unit.render(vals.p1, vals.p2);
      dom.scienceSvgBox.innerHTML = out.svg || '';
      setUiText(dom.scienceReadout, out.readout || '');
    };
    updateVisual();

    if (dom.scienceControls) {
      dom.scienceControls.innerHTML = '';
      (unit.params || []).forEach((param) => {
        const wrap = document.createElement('div');
        wrap.className = 'science-slider-item';
        const head = document.createElement('div');
        head.className = 'science-slider-head';
        const lbl = document.createElement('span');
        setUiText(lbl, param.label);
        const valSpan = document.createElement('span');
        valSpan.className = 'science-slider-val';
        valSpan.textContent = `${vals[param.key]}${param.unit || ''}`;
        head.appendChild(lbl);
        head.appendChild(valSpan);

        const input = document.createElement('input');
        input.type = 'range';
        input.min = String(param.min);
        input.max = String(param.max);
        input.step = String(param.step);
        input.value = String(vals[param.key]);
        input.addEventListener('input', (e) => {
          vals[param.key] = Number(e.target.value);
          valSpan.textContent = `${vals[param.key]}${param.unit || ''}`;
          updateVisual();
        });

        wrap.appendChild(head);
        wrap.appendChild(input);
        dom.scienceControls.appendChild(wrap);
      });
    }

    if (dom.scienceSendGeminiBtn) {
      dom.scienceSendGeminiBtn.onclick = () => {
        if (state.promptConfig.subject === 'math') {
          state.promptConfig.subject = 'science';
          updateActiveSubjectBadge('science');
        }
        applyMathWordFromIframe({
          id: unit.id,
          grade: unit.grade || 11,
          title: `${unit.subjectLabel}・${unit.title}`,
          term: unit.title,
          summary: unit.summary,
          misconception: unit.misconception,
        });
      };
    }
  }

  function renderScienceUnitList(subj = 'all', preferredId = '') {
    if (!dom.scienceUnitGrid) return;
    const units = Array.isArray(window.SH_SCIENCE_WORDS) ? window.SH_SCIENCE_WORDS : [];
    scienceSubjFilter = subj || 'all';

    if (dom.scienceFilterGroup) {
      dom.scienceFilterGroup.querySelectorAll('.twins-filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.sciSubj === scienceSubjFilter);
      });
    }

    const filtered = units.filter((u) => scienceSubjFilter === 'all' || u.subject === scienceSubjFilter);
    dom.scienceUnitGrid.innerHTML = '';

    filtered.forEach((u) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'option';
      btn.className = `science-unit-btn${u.subject === 'chemistry' ? ' is-chem' : ''}`;
      btn.dataset.sciId = u.id;
      const tag = document.createElement('span');
      tag.className = 'science-unit-tag';
      setUiText(tag, `${u.subjectLabel}・${formatMathUnitShortGrade(u.grade)}`);
      const name = document.createElement('span');
      name.className = 'science-unit-name';
      setUiText(name, u.title);
      btn.appendChild(tag);
      btn.appendChild(name);
      btn.addEventListener('click', () => renderScienceStage(u.id));
      dom.scienceUnitGrid.appendChild(btn);
    });

    const targetId =
      (preferredId && filtered.some((u) => u.id === preferredId) && preferredId) ||
      (filtered.some((u) => u.id === activeScienceId) && activeScienceId) ||
      (filtered[0] && filtered[0].id);
    if (targetId) renderScienceStage(targetId);
  }

  function openScienceVisualDrawer({ subj = 'all', unitId = '' } = {}) {
    if (!dom.mathWordsModal) return;
    stopSpeaking();
    dom.mathWordsModal.classList.remove('is-hidden');
    switchMathWordsTab('science', { sciSubj: subj, sciUnitId: unitId });
  }

  function switchMathWordsTab(tab, { band = null, highlightTwinId = '', stratCat = null, sciSubj = null, sciUnitId = '' } = {}) {
    const valid = ['sh', 'jh', 'twins', 'strategy', 'science'].includes(tab) ? tab : 'sh';
    state.activeMathWordsTab = valid;

    if (dom.mathWordsModeTabs) {
      dom.mathWordsModeTabs.querySelectorAll('.mw-mode-tab').forEach((btn) => {
        const on = btn.dataset.mwTab === valid;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', String(on));
      });
    }

    const isTwins = valid === 'twins';
    const isStrategy = valid === 'strategy';
    const isScience = valid === 'science';
    const isOverlay = isTwins || isStrategy || isScience;
    if (dom.mathWordsTwinsView) dom.mathWordsTwinsView.classList.toggle('is-hidden', !isTwins);
    if (dom.mathWordsStrategyView) dom.mathWordsStrategyView.classList.toggle('is-hidden', !isStrategy);
    if (dom.mathWordsScienceView) dom.mathWordsScienceView.classList.toggle('is-hidden', !isScience);
    if (dom.mathWordsIframeWrap) dom.mathWordsIframeWrap.classList.toggle('is-hidden', isOverlay);
    if (dom.shMathWordsFrame) dom.shMathWordsFrame.classList.toggle('is-hidden', valid !== 'sh');
    if (dom.jhMathWordsFrame) dom.jhMathWordsFrame.classList.toggle('is-hidden', valid !== 'jh');

    if (dom.mathWordsOpenNewTabLink) {
      dom.mathWordsOpenNewTabLink.href = valid === 'jh' ? 'jh-math-words.html' : 'sh-math-words.html';
    }
    if (dom.toggleMathTwinsBtn) {
      dom.toggleMathTwinsBtn.classList.toggle('is-active', isTwins);
      dom.toggleMathTwinsBtn.setAttribute('aria-pressed', String(isTwins));
      setUiText(dom.toggleMathTwinsBtn, isTwins ? '📐 回到高中 36 單元' : '⚡ 24 對易混詞比一比');
    }

    if (isTwins) {
      syncMathWordsIframe({ stop: true });
      if (dom.mathWordsLadderBar) dom.mathWordsLadderBar.classList.add('is-hidden');
      const targetBand = band || (highlightTwinId ? 'all' : mathTwinsBand);
      renderMathTwinsGrid(targetBand, highlightTwinId);
    } else if (isStrategy) {
      syncMathWordsIframe({ stop: true });
      if (dom.mathWordsLadderBar) dom.mathWordsLadderBar.classList.add('is-hidden');
      renderMathStrategyGrid(stratCat || mathStrategyCat || 'all');
    } else if (isScience) {
      syncMathWordsIframe({ stop: true });
      if (dom.mathWordsLadderBar) dom.mathWordsLadderBar.classList.add('is-hidden');
      renderScienceUnitList(sciSubj || scienceSubjFilter || 'all', sciUnitId || '');
    } else if (valid === 'sh') {
      syncJhMathWordsIframe({ stop: true });
      if (!state.shMathWordsFrameLoaded && dom.shMathWordsFrame) {
        state.shMathWordsFrameLoaded = true;
        state.shMathWordsFrameReady = false;
        dom.shMathWordsFrame.src = 'sh-math-words.html';
      }
      renderMathWordsLadder(activeMathUnitId >= 200 ? activeMathUnitId : -1);
    } else {
      syncShMathWordsIframe({ stop: true });
      if (!state.jhMathWordsFrameLoaded && dom.jhMathWordsFrame) {
        state.jhMathWordsFrameLoaded = true;
        state.jhMathWordsFrameReady = false;
        dom.jhMathWordsFrame.src = 'jh-math-words.html';
      }
      renderMathWordsLadder(activeMathUnitId >= 100 && activeMathUnitId < 200 ? activeMathUnitId : -1);
    }
  }

  function setMathWordsTwinsMode(show, band = null, highlightTwinId = '') {
    switchMathWordsTab(show ? 'twins' : 'sh', { band, highlightTwinId });
  }

  function openMathTwinsDrawer({ band = 'sh', highlightTwinId = '' } = {}) {
    if (!dom.mathWordsModal) return;
    stopSpeaking();
    dom.mathWordsModal.classList.remove('is-hidden');
    switchMathWordsTab('twins', { band, highlightTwinId });
  }

  function openMathStrategyDrawer({ cat = 'all' } = {}) {
    if (!dom.mathWordsModal) return;
    stopSpeaking();
    dom.mathWordsModal.classList.remove('is-hidden');
    switchMathWordsTab('strategy', { stratCat: cat });
  }

  // #3: Word-Problem Sentence Math-Word Highlighter
  function renderSentenceHighlight() {
    if (!dom.sentenceHighlightOut || !dom.sentenceTrapNotes) return;
    const raw = (state.promptConfig.confusedPart || '').trim();
    if (!raw || raw.length < 3) {
      dom.sentenceHighlightOut.classList.add('is-hidden');
      dom.sentenceTrapNotes.classList.add('is-hidden');
      return;
    }

    const traps = Array.isArray(window.MATH_WORDS_TRAPS) ? window.MATH_WORDS_TRAPS : [];
    const idx = getAllMathUnits();

    // Build non-overlapping match spans: prioritize Traps > 72-Unit Concepts (>=2 chars) > Numbers+Units
    const candidates = [];
    traps.forEach((t) => {
      if (!t.phrase) return;
      let pos = raw.indexOf(t.phrase);
      while (pos !== -1) {
        candidates.push({
          start: pos,
          end: pos + t.phrase.length,
          text: t.phrase,
          kind: 'trap',
          priority: 300 + t.phrase.length,
          unitId: t.unitId,
          twinId: t.twinId || '',
          note: t.note,
        });
        pos = raw.indexOf(t.phrase, pos + t.phrase.length);
      }
    });

    idx.forEach((u) => {
      const kws = [u.title, ...(u.keywords || [])];
      kws.forEach((kw) => {
        if (!kw || kw.length < 2) return;
        let pos = raw.indexOf(kw);
        while (pos !== -1) {
          candidates.push({
            start: pos,
            end: pos + kw.length,
            text: kw,
            kind: 'concept',
            priority: 200 + kw.length,
            unitId: u.id,
            unitTitle: u.title,
            unitGrade: u.grade,
            note: u.misconception || u.summary,
          });
          pos = raw.indexOf(kw, pos + kw.length);
        }
      });
    });

    const numRe = /\d+(?:\.\d+|\/\d+)?\s*(?:顆|個|人|袋|盒|片|元|角|分|秒|小時|分鐘|公尺|公分|毫米|公里|公斤|公克|公升|毫升|平方公分|立方公分|倍|折|%|組|份|枝|張|票)?/g;
    let m;
    while ((m = numRe.exec(raw)) !== null) {
      if (!m[0]) break;
      candidates.push({
        start: m.index,
        end: m.index + m[0].length,
        text: m[0],
        kind: 'num',
        priority: 100 + m[0].length,
      });
    }

    // Greedy non-overlapping selection by highest priority, then earliest start
    candidates.sort((a, b) => b.priority - a.priority || a.start - b.start);
    const chosen = [];
    const overlaps = (a, b) => a.start < b.end && b.start < a.end;
    for (const c of candidates) {
      if (!chosen.some((x) => overlaps(x, c))) chosen.push(c);
    }

    const hasMathSignal = chosen.some((c) => c.kind === 'trap' || c.kind === 'concept');
    if (!hasMathSignal) {
      dom.sentenceHighlightOut.classList.add('is-hidden');
      dom.sentenceTrapNotes.classList.add('is-hidden');
      return;
    }

    chosen.sort((a, b) => a.start - b.start);
    dom.sentenceHighlightOut.classList.remove('is-hidden');
    dom.sentenceHighlightOut.innerHTML = '';

    let cursor = 0;
    const seenTraps = new Map();
    chosen.forEach((sp) => {
      if (sp.start > cursor) {
        dom.sentenceHighlightOut.appendChild(document.createTextNode(raw.slice(cursor, sp.start)));
      }
      if (sp.kind === 'num') {
        const numSpan = document.createElement('span');
        numSpan.className = 'hl-token-num';
        numSpan.textContent = sp.text;
        dom.sentenceHighlightOut.appendChild(numSpan);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `hl-token-btn ${sp.kind === 'trap' ? 'is-trap' : 'is-concept'}`;
        btn.textContent = sp.text;
        btn.title = sp.kind === 'trap'
          ? `🔴 ${sp.note}（點擊看圖解／易混詞對比）`
          : `🟠 ${formatMathUnitGrade(sp.unitGrade)}「${sp.unitTitle}」：${sp.note || '點擊看互動動畫'}`;
        btn.addEventListener('click', () => {
          if (sp.kind === 'trap' && sp.twinId) {
            openMathTwinsDrawer({ band: 'all', highlightTwinId: sp.twinId });
          } else {
            openMathWordsDrawer({ unitId: sp.unitId, term: sp.text });
          }
        });
        dom.sentenceHighlightOut.appendChild(btn);
        if (sp.kind === 'trap' && !seenTraps.has(sp.text)) {
          seenTraps.set(sp.text, sp);
        }
      }
      cursor = sp.end;
    });
    if (cursor < raw.length) {
      dom.sentenceHighlightOut.appendChild(document.createTextNode(raw.slice(cursor)));
    }

    if (seenTraps.size > 0) {
      dom.sentenceTrapNotes.classList.remove('is-hidden');
      dom.sentenceTrapNotes.innerHTML = '';
      Array.from(seenTraps.values())
        .slice(0, 3)
        .forEach((tr) => {
          const row = document.createElement('div');
          row.className = 'sentence-trap-item';
          const span = document.createElement('span');
          setUiText(span, `🔴 「${tr.text}」${tr.note}`);
          row.appendChild(span);
          dom.sentenceTrapNotes.appendChild(row);
        });
    } else {
      dom.sentenceTrapNotes.classList.add('is-hidden');
    }
  }

  function openMathWordsDrawer({ unitId = null, term = '', grade = null, query = '', tab = null } = {}) {
    if (!dom.mathWordsModal) return;
    stopSpeaking();
    dom.mathWordsModal.classList.remove('is-hidden');

    const isShUnit = Number.isInteger(unitId) && unitId >= 200;
    const isJhUnit = Number.isInteger(unitId) && unitId >= 100 && unitId < 200;
    const targetTab = tab || (isShUnit ? 'sh' : isJhUnit ? 'jh' : (Number.isInteger(grade) && grade <= 9 ? 'jh' : 'sh'));

    if (targetTab === 'sh' && dom.shMathWordsFrame) {
      switchMathWordsTab('sh');
      const syncPayload = { theme: getCurrentThemeKey(), track: state.promptConfig.mathTrack || 'all' };
      if (isShUnit) {
        syncPayload.unitId = unitId;
        renderMathWordsLadder(unitId);
      } else {
        syncPayload.grade = Number.isInteger(grade) && grade >= 10 ? grade : getDefaultShGradeNum();
        if (query) syncPayload.query = query;
        renderMathWordsLadder(-1);
      }
      if (!state.shMathWordsFrameLoaded) {
        state.shMathWordsFrameLoaded = true;
        state.shMathWordsFrameReady = false;
        state.shMathWordsPendingSync = { type: 'SH_MATH_WORDS_SYNC', ...syncPayload };
        dom.shMathWordsFrame.src = 'sh-math-words.html';
      } else {
        syncShMathWordsIframe(syncPayload);
      }
    } else if (dom.jhMathWordsFrame) {
      switchMathWordsTab('jh');
      const syncPayload = { theme: getCurrentThemeKey() };
      if (isJhUnit) {
        syncPayload.unitId = unitId;
        renderMathWordsLadder(unitId);
      } else {
        syncPayload.grade = Number.isInteger(grade) && grade >= 7 && grade <= 9 ? grade : getDefaultJhGradeNum();
        if (query) syncPayload.query = query;
        renderMathWordsLadder(-1);
      }
      if (!state.jhMathWordsFrameLoaded) {
        state.jhMathWordsFrameLoaded = true;
        state.jhMathWordsFrameReady = false;
        state.jhMathWordsPendingSync = { type: 'JH_MATH_WORDS_SYNC', ...syncPayload };
        dom.jhMathWordsFrame.src = 'jh-math-words.html';
      } else {
        syncJhMathWordsIframe(syncPayload);
      }
    }
  }

  function closeMathWordsDrawer() {
    stopSpeaking();
    syncMathWordsIframe({ stop: true });
    if (dom.mathWordsModal) dom.mathWordsModal.classList.add('is-hidden');
  }

  function renderLinkedMathWordPill() {
    if (!dom.linkedMathWordPill || !dom.linkedMathWordTitle || !dom.linkedMathWordMiscon) return;
    const mw = state.promptConfig.linkedMathWord;
    if (!mw || !mw.title) {
      dom.linkedMathWordPill.classList.add('is-hidden');
      return;
    }
    dom.linkedMathWordPill.classList.remove('is-hidden');
    const termTag = mw.term && mw.term !== mw.title ? `（${mw.term}）` : '';
    setUiText(dom.linkedMathWordTitle, `📘 已連結數學圖解：${formatMathUnitGrade(mw.grade)}「${mw.title}」${termTag}`);
    setUiText(
      dom.linkedMathWordMiscon,
      mw.misconception
        ? `⚠️ 已注入 Gemini 第 1 關迷思檢核：${mw.misconception}`
        : `已融入 Gemini 第 1 關圖解：${mw.summary || mw.title}`
    );
  }

  function findMatchingMathWordUnits(rawText) {
    const idx = getAllMathUnits();
    if (!idx.length) return [];
    const text = String(rawText || '').trim();
    if (!text) return [];

    const gradePref = state.promptConfig.grade || 'g11';
    const prefGrades = gradePref === 'g10' ? [10] : gradePref === 'g12' ? [12] : [11];

    const scored = [];
    for (const unit of idx) {
      let bestLen = 0;
      let matchedTerm = '';
      if (unit.title && unit.title.length >= 2 && text.includes(unit.title)) {
        bestLen = unit.title.length + 2;
        matchedTerm = unit.title;
      }
      for (const kw of unit.keywords || []) {
        if (!kw || kw.length < 2) continue;
        if (text.includes(kw) && kw.length > bestLen) {
          bestLen = kw.length;
          matchedTerm = kw;
        }
      }
      if (bestLen > 0) {
        const stageBonus = unit.grade >= 10 ? 2.5 : 0;
        const gradeBonus = prefGrades.includes(unit.grade) ? 1.5 : 0;
        scored.push({ unit, matchedTerm, score: bestLen * 2 + stageBonus + gradeBonus });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 4);
  }

  function renderMathWordsSmartSuggestions() {
    if (!dom.mathWordsSmartBox || !dom.mathWordsSmartChips || !dom.mathWordsSmartLabel) return;
    const idx = getAllMathUnits();
    if (!idx.length) {
      dom.mathWordsSmartBox.classList.add('is-hidden');
      return;
    }

    const combinedText = `${state.promptConfig.confusedPart || ''} ${state.promptConfig.wantToKnow || ''}`.trim();
    const matches = findMatchingMathWordUnits(combinedText);

    let items = [];
    let isMatchedMode = false;
    if (matches.length > 0) {
      isMatchedMode = true;
      items = matches.map((m) => ({ unit: m.unit, term: m.matchedTerm, matched: true }));
      setUiText(dom.mathWordsSmartLabel, '✨ 偵測到關鍵數學概念！點一下直接玩對應互動動畫：');
    } else if (
      state.promptConfig.subject === 'math' ||
      (state.promptConfig.subject === 'auto' && state.promptConfig.grade !== 'highschool')
    ) {
      const starterIds = MATH_WORDS_STARTERS[state.promptConfig.grade] || MATH_WORDS_STARTERS.g11;
      items = starterIds
        .map((id) => getMathUnitByIdSafe(id))
        .filter(Boolean)
        .map((unit) => ({ unit, term: '', matched: false }));
      setUiText(dom.mathWordsSmartLabel, '📐 這個年級最常考的數學互動圖解（點一下立刻玩）：');
    } else {
      dom.mathWordsSmartBox.classList.add('is-hidden');
      return;
    }

    dom.mathWordsSmartBox.classList.remove('is-hidden');
    dom.mathWordsSmartChips.innerHTML = '';
    items.forEach(({ unit, term, matched }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `math-words-smart-chip${matched ? ' is-matched' : ''}`;
      btn.dataset.mathUnitId = String(unit.id);
      if (term) btn.dataset.mathTerm = term;
      btn.title = unit.misconception
        ? `${formatMathUnitGrade(unit.grade)}「${unit.title}」｜常見迷思：${unit.misconception}`
        : `${formatMathUnitGrade(unit.grade)}「${unit.title}」`;

      const gradeTag = document.createElement('span');
      gradeTag.className = 'math-words-smart-chip-grade';
      gradeTag.textContent = formatMathUnitShortGrade(unit.grade);
      const labelSpan = document.createElement('span');
      const chipText = isMatchedMode && term && term !== unit.title
        ? `${unit.title}・${term} ▶`
        : `${unit.title} ▶`;
      setUiText(labelSpan, chipText);

      btn.appendChild(gradeTag);
      btn.appendChild(labelSpan);
      btn.addEventListener('click', () => {
        openMathWordsDrawer({ unitId: unit.id, term: term || unit.title });
      });
      dom.mathWordsSmartChips.appendChild(btn);
    });
  }

  function applyMathWordFromIframe(payload) {
    if (!payload || !payload.title) return;
    const gNum = Number(payload.grade) || getDefaultShGradeNum();
    state.promptConfig.linkedMathWord = {
      id: payload.id,
      grade: gNum,
      title: String(payload.title),
      term: String(payload.term || payload.title),
      summary: String(payload.summary || ''),
      misconception: String(payload.misconception || ''),
      example: String(payload.example || ''),
    };

    const phrase = `我對${formatMathUnitGrade(gNum)}的「${state.promptConfig.linkedMathWord.title}」這個數學觀念還想更清楚了解。`;
    const cur = (state.promptConfig.confusedPart || '').trim();
    if (!cur.includes(state.promptConfig.linkedMathWord.title)) {
      state.promptConfig.confusedPart = cur ? `${cur} ${phrase}` : phrase;
      if (dom.confusedPartInput) dom.confusedPartInput.value = state.promptConfig.confusedPart;
    }

    const kSet = new Set(state.promptConfig.knowledgeItems || []);
    kSet.add('prereq');
    kSet.add('warmup');
    state.promptConfig.knowledgeItems = Array.from(kSet);

    closeMathWordsDrawer();
    state.userEditedPrompt = false;
    syncPromptControlsToState();
    savePreferences();

    if (dom.linkedMathWordPill) {
      triggerStarBurst(dom.linkedMathWordPill, 'cobalt');
      try {
        dom.linkedMathWordPill.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (_) {}
    }
    showToast(`✨ 已帶回「${state.promptConfig.linkedMathWord.title}」與迷思檢核點到 Gemini 提問！`);
  }

  function loadPreferences() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      Object.assign(state.promptConfig, saved);
      if (!['g10', 'g11', 'g12', 'highschool'].includes(state.promptConfig.grade)) {
        state.promptConfig.grade = 'g11';
      }
      if (!['guide', 'debug'].includes(state.promptConfig.solveMode)) {
        state.promptConfig.solveMode = 'guide';
      }
      if (!MATH_TRACK_PROFILES[state.promptConfig.mathTrack]) {
        state.promptConfig.mathTrack = 'all';
      }
      if (typeof state.promptConfig.rubricCheck !== 'boolean') {
        state.promptConfig.rubricCheck = true;
      }
      // 程式啟動／重新整理（reload）時，目標 AI 內定為 Gemini
      state.promptConfig.aiTarget = 'gemini';
      if (!saved._canvasFixV1) {
        state.promptConfig.promptDensity = 'compact';
      }
    } catch (_) {
      // Ignore malformed storage
    }
  }

  async function copyPromptText() {
    const text = dom.promptPreview.value;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      dom.promptPreview.select();
      document.execCommand('copy');
    }
    updateStepper(3);
    triggerStarBurst(dom.launchGeminiBtn || dom.copyPromptBtn, 'cobalt');
    hopMascot();
    playEncourageCue('cue_copied_prompt');
    showToast('已複製全科圖解動畫 Prompt！');
  }

  async function copyAndOpenAI(targetUrl, aiName) {
    await copyPromptText();
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    if (aiName === 'Gemini') {
      showToast('已複製 Prompt 並開啟 Gemini！記得先點「+ → Canvas」再貼上圖片與 Prompt');
    } else {
      showToast(`已複製 Prompt 並開啟 ${aiName}！記得附上圖片再貼上送出`);
    }
  }

  // --------------------------------------------------------------------------
  // Event Wiring
  // --------------------------------------------------------------------------
  function bindEvents() {
    // All-Subject Selector & Quick Chips
    dom.subjectSelect.addEventListener('change', (e) => {
      setSubject(e.target.value, true);
    });

    dom.subjectChips.querySelectorAll('.subject-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        setSubject(chip.dataset.subject, true);
      });
    });

    // Upload & Camera triggers
    dom.pickFileBtn.addEventListener('click', () => dom.fileInput.click());
    dom.changePhotoBtn.addEventListener('click', () => dom.fileInput.click());
    dom.openCameraBtn.addEventListener('click', openCamera);

    dom.fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
        e.target.value = '';
      }
    });

    dom.cameraCaptureInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
        e.target.value = '';
      }
    });

    // Drag & Drop on Upload Zone
    ['dragenter', 'dragover'].forEach((evt) => {
      dom.uploadZone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.uploadZone.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evt) => {
      dom.uploadZone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.uploadZone.classList.remove('is-dragover');
      });
    });

    dom.uploadZone.addEventListener('drop', (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    // Global Paste (Ctrl+V screenshot)
    window.addEventListener('paste', (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile();
          if (blob) {
            handleFile(blob);
            e.preventDefault();
          }
          break;
        }
      }
    });

    // Sample Problem Chips
    document.querySelectorAll('.sample-chip').forEach((btn) => {
      btn.addEventListener('click', () => generateSampleProblem(btn.dataset.sample));
    });

    // Camera Modal Controls
    dom.closeCameraBtn.addEventListener('click', closeCamera);
    dom.cameraModal.addEventListener('click', (e) => {
      if (e.target === dom.cameraModal) closeCamera();
    });
    dom.switchCameraBtn.addEventListener('click', () => {
      state.cameraFacing = state.cameraFacing === 'environment' ? 'user' : 'environment';
      startCameraStream();
    });
    dom.snapPhotoBtn.addEventListener('click', snapPhotoFromCamera);

    // Editor Toolbar
    dom.toolCrop.addEventListener('click', () => {
      setActiveTool(state.activeTool === 'crop' ? null : 'crop');
    });
    dom.toolHighlight.addEventListener('click', () => {
      setActiveTool(state.activeTool === 'highlight' ? null : 'highlight');
    });
    dom.toolMask.addEventListener('click', () => {
      setActiveTool(state.activeTool === 'mask' ? null : 'mask');
    });
    dom.toolRotateLeft.addEventListener('click', () => rotateCanvas90(-1));
    dom.toolRotateRight.addEventListener('click', () => rotateCanvas90(1));
    dom.undoBtn.addEventListener('click', undoLastAction);
    dom.resetImageBtn.addEventListener('click', resetToOriginal);

    // Crop Subbar & Interactions
    dom.applyCropBtn.addEventListener('click', applyCrop);
    dom.cancelCropBtn.addEventListener('click', () => setActiveTool(null));
    dom.cropBox.addEventListener('pointerdown', onCropPointerDown);

    // Drawing Subbar & Canvas Pointer Events
    dom.brushSizeInput.addEventListener('input', (e) => {
      state.brushSize = Number(e.target.value);
    });
    dom.finishDrawBtn.addEventListener('click', () => setActiveTool(null));

    dom.editorCanvas.addEventListener('pointerdown', onCanvasPointerDown);
    dom.editorCanvas.addEventListener('pointermove', onCanvasPointerMove);
    dom.editorCanvas.addEventListener('pointerup', onCanvasPointerUp);
    dom.editorCanvas.addEventListener('pointercancel', onCanvasPointerUp);

    // Clarity Filters
    dom.brightnessSlider.addEventListener('input', (e) => {
      state.filters.brightness = Number(e.target.value);
      dom.brightnessVal.textContent = `${state.filters.brightness}%`;
      renderComposite();
    });
    dom.contrastSlider.addEventListener('input', (e) => {
      state.filters.contrast = Number(e.target.value);
      dom.contrastVal.textContent = `${state.filters.contrast}%`;
      renderComposite();
    });
    dom.grayscaleSlider.addEventListener('input', (e) => {
      state.filters.grayscale = Number(e.target.value);
      dom.grayscaleVal.textContent = `${state.filters.grayscale}%`;
      renderComposite();
    });
    if (dom.fineAngleSlider) {
      dom.fineAngleSlider.addEventListener('input', (e) => {
        state.filters.fineAngle = Number(e.target.value);
        const sign = state.filters.fineAngle > 0 ? '+' : '';
        if (dom.fineAngleVal) dom.fineAngleVal.textContent = `${sign}${state.filters.fineAngle}°`;
        renderComposite();
      });
    }
    dom.examEnhanceBtn.addEventListener('click', applyExamEnhancePreset);
    dom.resetFiltersBtn.addEventListener('click', () => {
      resetFiltersState(true);
      showToast('已重設亮度、對比度與角度微調');
    });

    // Export & Mistake Notebook / Multi-Crop Buttons
    dom.downloadImageBtn.addEventListener('click', downloadEditedImage);
    dom.copyImageBtn.addEventListener('click', copyEditedImageToClipboard);
    if (dom.saveMistakeBtn) {
      dom.saveMistakeBtn.addEventListener('click', saveCurrentToNotebook);
    }
    if (dom.saveErrorTagBar) {
      dom.saveErrorTagBar.querySelectorAll('.error-tag-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tag = btn.dataset.errTag;
          if (!tag) return;
          const set = new Set(state.draftErrorTags || []);
          if (set.has(tag)) set.delete(tag);
          else set.add(tag);
          state.draftErrorTags = Array.from(set);
          renderDraftErrorTags();
        });
      });
    }
    if (dom.nextCropFromSheetBtn) {
      dom.nextCropFromSheetBtn.addEventListener('click', continueNextCropFromSheet);
    }

    // UI-P0: Voice Guide Collapsible Popover
    if (dom.voiceMenuBtn && dom.voiceMenuPopover) {
      dom.voiceMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = dom.voiceMenuPopover.classList.contains('is-hidden');
        dom.voiceMenuPopover.classList.toggle('is-hidden', !willOpen);
        dom.voiceMenuBtn.setAttribute('aria-expanded', String(willOpen));
      });
      document.addEventListener('click', (e) => {
        if (dom.voiceMenuWrap && !dom.voiceMenuWrap.contains(e.target)) {
          dom.voiceMenuPopover.classList.add('is-hidden');
          dom.voiceMenuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // UI-P0: Preferences Summary Capsule Drawer & Collapsible Prompt Preview
    if (dom.togglePrefsDrawerBtn) {
      dom.togglePrefsDrawerBtn.addEventListener('click', () => setPrefsDrawerOpen(!prefsDrawerOpen));
    }
    if (dom.togglePromptPreviewBtn) {
      dom.togglePromptPreviewBtn.addEventListener('click', () => setPromptPreviewExpanded(!promptPreviewExpanded));
    }
    if (dom.promptPreview) {
      dom.promptPreview.addEventListener('focus', () => {
        if (!promptPreviewExpanded) setPromptPreviewExpanded(true);
      });
    }
    if (dom.quickFixCanvasBtn) {
      dom.quickFixCanvasBtn.addEventListener('click', () => {
        const firstRescue = document.querySelector('.rescue-chip');
        if (firstRescue) firstRescue.click();
      });
    }

    // UI-P0: Mobile Bottom Sticky Quick Dock
    if (dom.mobileDockSnapBtn) {
      dom.mobileDockSnapBtn.addEventListener('click', () => {
        if (dom.pickFileBtn) dom.pickFileBtn.click();
      });
    }
    if (dom.mobileDockSearchBtn) {
      dom.mobileDockSearchBtn.addEventListener('click', () => openGlobalConceptSearch());
    }
    if (dom.mobileDockGeminiBtn) {
      dom.mobileDockGeminiBtn.addEventListener('click', () => {
        if (dom.launchGeminiBtn) dom.launchGeminiBtn.click();
      });
    }

    // UI-P1: High School Math Symbol Quick-Insert Bar
    if (dom.mathSymTabs) {
      dom.mathSymTabs.querySelectorAll('.math-sym-tab').forEach((btn) => {
        btn.addEventListener('click', () => renderMathSymbolKeys(btn.dataset.symGroup || 'common'));
      });
    }
    if (dom.confusedPartInput) {
      dom.confusedPartInput.addEventListener('focus', () => { lastActiveInquiryInput = dom.confusedPartInput; });
    }
    if (dom.wantToKnowInput) {
      dom.wantToKnowInput.addEventListener('focus', () => { lastActiveInquiryInput = dom.wantToKnowInput; });
    }

    // UI-P1: Global Cross-5-Tab Spotlight Search
    if (dom.openQuickSearchBtn) {
      dom.openQuickSearchBtn.addEventListener('click', () => openGlobalConceptSearch());
    }
    if (dom.globalConceptSearchInput) {
      dom.globalConceptSearchInput.addEventListener('input', (e) => renderGlobalConceptSearch(e.target.value));
    }
    if (dom.globalConceptSearchClear) {
      dom.globalConceptSearchClear.addEventListener('click', () => {
        clearGlobalConceptSearch();
        if (dom.globalConceptSearchInput) dom.globalConceptSearchInput.focus();
      });
    }

    // Simple Focus Mode Toggle
    if (dom.toggleSimpleModeBtn) {
      dom.toggleSimpleModeBtn.addEventListener('click', () => {
        applySimpleMode(!state.simpleMode, true);
      });
    }

    // Embedded Gemini 3.8 Flash TTS (Aoede — Senior High Tutor) Voice Guide Buttons & Lo-fi Study BGM
    if (dom.mascotOwlBtn) {
      dom.mascotOwlBtn.addEventListener('click', () => {
        hopMascot();
        if (dom.flowSpeakBtn) dom.flowSpeakBtn.click();
      });
    }
    if (dom.flowSpeakBtn) {
      dom.flowSpeakBtn.addEventListener('click', () => {
        const msg = STAGE_GUIDANCE[state.currentStage] || STAGE_GUIDANCE[1];
        playVoiceClip(`stage_${state.currentStage}`, {
          targetKey: 'flow',
          btnEl: dom.flowSpeakBtn,
          idleLabel: '🔊 步驟語音導覽',
          fallbackText: msg,
        });
      });
    }
    if (dom.welcomeVoiceBtn) {
      dom.welcomeVoiceBtn.addEventListener('click', () => {
        playVoiceClip('welcome', {
          targetKey: 'welcome',
          btnEl: dom.welcomeVoiceBtn,
          idleLabel: '🎧 歡迎導覽',
          fallbackText: HIGH_SCHOOL_VOICE_TEXTS.welcome,
        });
      });
    }
    if (dom.autoVoiceCueBtn) {
      dom.autoVoiceCueBtn.addEventListener('click', () => {
        applyAutoVoiceCues(!state.autoVoiceCues, true);
      });
    }
    if (dom.bgmToggleBtn) {
      dom.bgmToggleBtn.addEventListener('click', () => {
        applyBgmEnabled(!state.bgmEnabled, true);
      });
    }
    if (dom.studyTimerToggleBtn) {
      dom.studyTimerToggleBtn.addEventListener('click', () => studyTimer.toggle());
    }
    if (dom.studyTimerModeSelect) {
      dom.studyTimerModeSelect.addEventListener('change', (e) => studyTimer.setMode(e.target.value));
    }
    if (dom.studyTimerResetBtn) {
      dom.studyTimerResetBtn.addEventListener('click', () => studyTimer.reset());
    }
    if (dom.readSampleBtn) {
      dom.readSampleBtn.addEventListener('click', () => {
        if (!state.activeSampleKind) return;
        playVoiceClip(`sample_${state.activeSampleKind}`, {
          targetKey: 'sample',
          btnEl: dom.readSampleBtn,
          idleLabel: '🔊 語音讀題',
          fallbackText: SAMPLE_VOICE_TEXTS[state.activeSampleKind] || '',
        });
      });
    }

    // Unified inline voice guide buttons (tools, fields, Gemini Canvas guide, notebook)
    document.querySelectorAll('[data-voice-clip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const clipId = btn.dataset.voiceClip;
        if (!clipId) return;
        const idleLabel = btn.dataset.voiceLabel || btn.textContent.trim();
        playVoiceClip(clipId, {
          targetKey: `clip_${clipId}`,
          btnEl: btn,
          idleLabel,
          fallbackText: HIGH_SCHOOL_VOICE_TEXTS[clipId] || '',
        });
      });
    });

    // Prompt Generator Controls
    document.querySelectorAll('.choice-pill[data-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.group;
        const val = btn.dataset.value;
        state.promptConfig[group] = val;
        if (group === 'grade') {
          if (val === 'highschool') {
            showToast('已切換「高三(含)以下各科」：適用國小至高中全科題目與 108 課綱圖解動畫引導');
          } else if (val === 'g10') {
            showToast('已切換「高一（十年級）」：著重國中銜接、三角比、多項式與必修物化生圖解');
          } else if (val === 'g11') {
            showToast('已切換「高二（十一年級）」：著重向量矩陣、分科物化生與長難句文法推導');
          } else if (val === 'g12') {
            showToast('已切換「高三（十二年級・學測／分科衝刺）」：著重微積分、圓錐曲線與跨冊統整');
          }
        } else if (group === 'solveMode') {
          showToast(
            val === 'debug'
              ? '🔍 已切換「算式抓錯模式」：保留手寫算式免白筆遮蓋，AI 只指點錯誤行並引導修正！'
              : '🪜 已切換「標準分步引導模式」：從題意一步步拆解觀念'
          );
        }
        state.userEditedPrompt = false;
        syncPromptControlsToState();
        savePreferences();
      });
    });

    if (dom.mathTrackBar) {
      dom.mathTrackBar.querySelectorAll('.track-pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const track = btn.dataset.track || 'all';
          if (!MATH_TRACK_PROFILES[track]) return;
          state.promptConfig.mathTrack = track;
          state.userEditedPrompt = false;
          syncPromptControlsToState();
          savePreferences();
          syncShMathWordsIframe({ track });
          if (state.activeMathWordsTab === 'strategy') renderMathStrategyGrid(mathStrategyCat);
          const prof = MATH_TRACK_PROFILES[track];
          showToast(
            track === 'all'
              ? '🎓 數學考科分流已切回「全部通用」'
              : `🎓 已鎖定「${prof.label}」防超綱護欄並同步高中圖解篩選！`
          );
        });
      });
    }

    if (dom.guidanceChips) {
      dom.guidanceChips.querySelectorAll('.choice-pill[data-guidance]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.promptConfig.guidance = btn.dataset.guidance;
          state.userEditedPrompt = false;
          syncPromptControlsToState();
          savePreferences();
        });
      });
    }

    if (dom.promptDensityToggle) {
      dom.promptDensityToggle.querySelectorAll('.density-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.promptConfig.promptDensity = btn.dataset.density;
          state.userEditedPrompt = false;
          syncPromptControlsToState();
          savePreferences();
          showToast(
            btn.dataset.density === 'compact'
              ? '已切換：⚡ 精簡高命中版（適合免費／輕量模型）'
              : '已切換：🛡️ 完整旗艦版（最詳盡動畫規範）'
          );
        });
      });
    }

    dom.topicSelect.addEventListener('change', (e) => {
      state.promptConfig.topic = e.target.value;
      state.userEditedPrompt = false;
      updatePromptOutput();
    });

    dom.guidanceSelect.addEventListener('change', (e) => {
      state.promptConfig.guidance = e.target.value;
      state.userEditedPrompt = false;
      syncPromptControlsToState();
      savePreferences();
    });

    dom.toggleInteractiveAnim.addEventListener('change', (e) => {
      state.promptConfig.interactiveAnim = e.target.checked;
      state.userEditedPrompt = false;
      updatePromptOutput();
      savePreferences();
    });

    dom.toggleNoSpoilerAnim.addEventListener('change', (e) => {
      state.promptConfig.noSpoilerAnim = e.target.checked;
      state.userEditedPrompt = false;
      updatePromptOutput();
      savePreferences();
    });

    dom.toggleBonusQuiz.addEventListener('change', (e) => {
      state.promptConfig.bonusQuiz = e.target.checked;
      state.userEditedPrompt = false;
      updatePromptOutput();
      savePreferences();
    });

    if (dom.toggleRubricCheck) {
      dom.toggleRubricCheck.addEventListener('change', (e) => {
        state.promptConfig.rubricCheck = e.target.checked;
        state.userEditedPrompt = false;
        updatePromptOutput();
        savePreferences();
      });
    }

    if (dom.toggleVoiceReadAloud) {
      dom.toggleVoiceReadAloud.addEventListener('change', (e) => {
        state.promptConfig.voiceReadAloud = e.target.checked;
        state.userEditedPrompt = false;
        updatePromptOutput();
        savePreferences();
      });
    }

    dom.knowledgeChips.querySelectorAll('.knowledge-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.knowledge;
        const current = new Set(state.promptConfig.knowledgeItems || []);
        if (current.has(key)) current.delete(key);
        else current.add(key);
        state.promptConfig.knowledgeItems = Array.from(current);
        state.userEditedPrompt = false;
        syncPromptControlsToState();
        savePreferences();
      });
    });

    if (dom.voiceConfusedBtn) {
      dom.voiceConfusedBtn.addEventListener('click', () => toggleVoiceInput('confused'));
    }
    if (dom.voiceWantBtn) {
      dom.voiceWantBtn.addEventListener('click', () => toggleVoiceInput('want'));
    }

    dom.confusedPartInput.addEventListener('input', (e) => {
      state.promptConfig.confusedPart = e.target.value;
      state.userEditedPrompt = false;
      renderSentenceHighlight();
      renderMathWordsSmartSuggestions();
      updatePromptOutput();
    });

    dom.wantToKnowInput.addEventListener('input', (e) => {
      state.promptConfig.wantToKnow = e.target.value;
      state.userEditedPrompt = false;
      renderMathWordsSmartSuggestions();
      updatePromptOutput();
    });

    if (dom.clearLinkedMathWordBtn) {
      dom.clearLinkedMathWordBtn.addEventListener('click', () => {
        state.promptConfig.linkedMathWord = null;
        renderLinkedMathWordPill();
        state.userEditedPrompt = false;
        updatePromptOutput();
        showToast('已移除已連結的數學詞語與迷思提醒');
      });
    }

    if (dom.mathTrackBar) {
      const trackVal = cfg.mathTrack || 'all';
      dom.mathTrackBar.querySelectorAll('.track-pill-btn').forEach((btn) => {
        const selected = btn.dataset.track === trackVal;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
    }

    if (dom.multiOptPills) {
      dom.multiOptPills.querySelectorAll('.multi-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const opt = btn.dataset.opt;
          if (!opt) return;
          const cur = new Set(state.promptConfig.selectedOptions || []);
          if (cur.has(opt)) cur.delete(opt);
          else cur.add(opt);
          state.promptConfig.selectedOptions = Array.from(cur).sort((a, b) => Number(a) - Number(b));
          state.userEditedPrompt = false;
          syncPromptControlsToState();
        });
      });
    }
    if (dom.clearMultiOptBtn) {
      dom.clearMultiOptBtn.addEventListener('click', () => {
        state.promptConfig.selectedOptions = [];
        state.userEditedPrompt = false;
        syncPromptControlsToState();
        showToast('已清除多選題指定選項');
      });
    }

    if (dom.clearInquiryBtn) {
      dom.clearInquiryBtn.addEventListener('click', () => {
        state.promptConfig.confusedPart = '';
        state.promptConfig.wantToKnow = '';
        state.promptConfig.selectedOptions = [];
        state.promptConfig.linkedMathWord = null;
        dom.confusedPartInput.value = '';
        dom.wantToKnowInput.value = '';
        renderLinkedMathWordPill();
        renderSentenceHighlight();
        renderMathWordsSmartSuggestions();
        state.userEditedPrompt = false;
        syncPromptControlsToState();
        showToast('已清空「不懂處、多選指定選項與想知道什麼」欄位');
      });
    }

    document.querySelectorAll('.quick-tag').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        const phrase = btn.dataset.phrase || '';
        const inputEl = target === 'want' ? dom.wantToKnowInput : dom.confusedPartInput;
        const propKey = target === 'want' ? 'wantToKnow' : 'confusedPart';
        const current = inputEl.value.trim();
        if (!current.includes(phrase)) {
          inputEl.value = current ? `${current} ${phrase}` : phrase;
        }
        state.promptConfig[propKey] = inputEl.value;
        state.userEditedPrompt = false;
        renderSentenceHighlight();
        renderMathWordsSmartSuggestions();
        updatePromptOutput();
      });
    });

    document.querySelectorAll('.sentence-demo-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sentence = btn.dataset.demoSentence || '';
        if (!sentence) return;
        dom.confusedPartInput.value = sentence;
        state.promptConfig.confusedPart = sentence;
        state.userEditedPrompt = false;
        renderSentenceHighlight();
        renderMathWordsSmartSuggestions();
        updatePromptOutput();
        showToast('🔍 已自動標出句中的數量、數學詞與陷阱詞！點高亮字可直接看動畫');
      });
    });

    // Mid-Session Rescue Quick-Copy Chips
    document.querySelectorAll('.rescue-chip').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.rescue || '';
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {
          const tmp = document.createElement('textarea');
          tmp.value = text;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          document.body.removeChild(tmp);
        }
        showToast('🛟 已複製救火句！直接貼到 AI 對話框送出即可');
      });
    });

    if (dom.sharePresetBtn) {
      dom.sharePresetBtn.addEventListener('click', copyClassPresetLink);
    }

    dom.promptPreview.addEventListener('input', () => {
      state.userEditedPrompt = true;
      setUiText(dom.promptCharCount, `${dom.promptPreview.value.length} 字`);
    });

    // Prompt Copy & Launch Buttons
    dom.copyPromptBtn.addEventListener('click', copyPromptText);
    dom.launchGeminiBtn.addEventListener('click', () => {
      if (state.promptConfig.aiTarget !== 'gemini') {
        state.promptConfig.aiTarget = 'gemini';
        syncPromptControlsToState();
        savePreferences();
      }
      copyAndOpenAI('https://gemini.google.com/app', 'Gemini');
    });
    dom.launchChatgptBtn.addEventListener('click', () => {
      if (state.promptConfig.aiTarget !== 'chatgpt') {
        state.promptConfig.aiTarget = 'chatgpt';
        syncPromptControlsToState();
        savePreferences();
      }
      copyAndOpenAI('https://chatgpt.com/', 'ChatGPT');
    });

    // Interactive Operation Manual Modal
    const openManual = () => {
      if (dom.manualModal) dom.manualModal.classList.remove('is-hidden');
    };
    const closeManual = () => {
      stopSpeaking();
      if (dom.manualModal) dom.manualModal.classList.add('is-hidden');
    };

    if (dom.openManualBtn) dom.openManualBtn.addEventListener('click', openManual);
    if (dom.footerManualBtn) dom.footerManualBtn.addEventListener('click', openManual);
    if (dom.closeManualBtn) dom.closeManualBtn.addEventListener('click', closeManual);
    if (dom.closeManualFootBtn) dom.closeManualFootBtn.addEventListener('click', closeManual);
    if (dom.speakManualBtn && dom.manualModal) {
      dom.speakManualBtn.addEventListener('click', () => {
        const activeTabEl = dom.manualModal.querySelector('.manual-tab.is-active');
        const activeTab = (activeTabEl && activeTabEl.dataset.tab) || 'quick';
        const visiblePane = dom.manualModal.querySelector('.manual-pane:not(.is-hidden)');
        const txt = extractCleanText(visiblePane);
        playVoiceClip(`manual_${activeTab}`, {
          targetKey: 'manual',
          btnEl: dom.speakManualBtn,
          idleLabel: '🔊 朗讀本頁說明',
          fallbackText: txt,
        });
      });
    }
    if (dom.manualModal) {
      dom.manualModal.addEventListener('click', (e) => {
        if (e.target === dom.manualModal) closeManual();
      });

      dom.manualModal.querySelectorAll('.manual-tab').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          stopSpeaking();
          const targetTab = tabBtn.dataset.tab;
          dom.manualModal.querySelectorAll('.manual-tab').forEach((t) => {
            const active = t.dataset.tab === targetTab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
          });
          dom.manualModal.querySelectorAll('.manual-pane').forEach((pane) => {
            pane.classList.toggle('is-hidden', pane.dataset.pane !== targetTab);
          });
        });
      });
    }

    // Local Mistake Notebook Modal
    const openNotebook = () => {
      renderNotebook();
      if (dom.notebookModal) dom.notebookModal.classList.remove('is-hidden');
    };
    const closeNotebook = () => {
      stopSpeaking();
      if (dom.notebookModal) dom.notebookModal.classList.add('is-hidden');
    };

    if (dom.openNotebookBtn) dom.openNotebookBtn.addEventListener('click', openNotebook);
    if (dom.closeNotebookBtn) dom.closeNotebookBtn.addEventListener('click', closeNotebook);
    if (dom.closeNotebookFootBtn) dom.closeNotebookFootBtn.addEventListener('click', closeNotebook);
    if (dom.notebookModal) {
      dom.notebookModal.addEventListener('click', (e) => {
        if (e.target === dom.notebookModal) closeNotebook();
      });
    }
    if (dom.notebookFilters) {
      dom.notebookFilters.querySelectorAll('.nb-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.nbFilter = btn.dataset.nbFilter || 'all';
          dom.notebookFilters.querySelectorAll('.nb-filter-btn').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          renderNotebook();
        });
      });
    }
    if (dom.notebookErrorFilters) {
      dom.notebookErrorFilters.querySelectorAll('[data-nb-err]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.nbErrorFilter = btn.dataset.nbErr || 'all';
          dom.notebookErrorFilters.querySelectorAll('[data-nb-err]').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          renderNotebook();
        });
      });
    }
    if (dom.printMistakesBtn) {
      dom.printMistakesBtn.addEventListener('click', printMistakeReviewSheet);
    }
    if (dom.exportMistakesBtn) {
      dom.exportMistakesBtn.addEventListener('click', exportMistakesJson);
    }
    if (dom.importMistakesBtn && dom.importMistakesInput) {
      dom.importMistakesBtn.addEventListener('click', () => dom.importMistakesInput.click());
      dom.importMistakesInput.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) importMistakesJson(f);
        e.target.value = '';
      });
    }

    // Unified Math Concept Center (高中 36 單元 ＋ 國中 36 單元 ＋ 24 對易混詞) Drawer & postMessage Bridge
    if (dom.openMathWordsBtn) {
      dom.openMathWordsBtn.addEventListener('click', () => openMathWordsDrawer({ tab: 'sh' }));
    }
    if (dom.openMathWordsInlineBtn) {
      dom.openMathWordsInlineBtn.addEventListener('click', () => openMathWordsDrawer({ tab: 'sh' }));
    }
    if (dom.openMathTwinsInlineBtn) {
      dom.openMathTwinsInlineBtn.addEventListener('click', () => {
        const g = state.promptConfig.grade;
        const band = ['g10', 'g11', 'g12'].includes(g) ? g : 'sh';
        openMathTwinsDrawer({ band });
      });
    }
    if (dom.openMathStrategyInlineBtn) {
      dom.openMathStrategyInlineBtn.addEventListener('click', () => {
        openMathStrategyDrawer({ cat: 'all' });
      });
    }
    if (dom.openScienceVisualInlineBtn) {
      dom.openScienceVisualInlineBtn.addEventListener('click', () => {
        openScienceVisualDrawer({ subj: 'all' });
      });
    }
    if (dom.openMathWordsSmartMoreBtn) {
      dom.openMathWordsSmartMoreBtn.addEventListener('click', () => openMathWordsDrawer({ tab: 'sh' }));
    }
    if (dom.mathWordsModeTabs) {
      dom.mathWordsModeTabs.querySelectorAll('.mw-mode-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tab = btn.dataset.mwTab || 'sh';
          if (tab === 'twins') {
            switchMathWordsTab('twins', { band: mathTwinsBand || 'sh' });
          } else if (tab === 'strategy') {
            switchMathWordsTab('strategy', { stratCat: mathStrategyCat || 'all' });
          } else if (tab === 'science') {
            switchMathWordsTab('science', { sciSubj: scienceSubjFilter || 'all' });
          } else {
            openMathWordsDrawer({ tab });
          }
        });
      });
    }
    if (dom.toggleMathTwinsBtn) {
      dom.toggleMathTwinsBtn.addEventListener('click', () => {
        if (state.activeMathWordsTab === 'twins') {
          openMathWordsDrawer({ tab: 'sh' });
        } else {
          switchMathWordsTab('twins', { band: mathTwinsBand || 'sh' });
        }
      });
    }
    if (dom.backToMathWordsIframeBtn) {
      dom.backToMathWordsIframeBtn.addEventListener('click', () => {
        openMathWordsDrawer({ tab: 'sh' });
      });
    }
    if (dom.backFromStrategyBtn) {
      dom.backFromStrategyBtn.addEventListener('click', () => {
        openMathWordsDrawer({ tab: 'sh' });
      });
    }
    if (dom.backFromScienceBtn) {
      dom.backFromScienceBtn.addEventListener('click', () => {
        openMathWordsDrawer({ tab: 'sh' });
      });
    }
    if (dom.mathTwinsFilterGroup) {
      dom.mathTwinsFilterGroup.querySelectorAll('.twins-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          renderMathTwinsGrid(btn.dataset.twinBand || 'sh');
        });
      });
    }
    if (dom.mathStrategyFilterGroup) {
      dom.mathStrategyFilterGroup.querySelectorAll('.twins-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          renderMathStrategyGrid(btn.dataset.stratCat || 'all');
        });
      });
    }
    if (dom.scienceFilterGroup) {
      dom.scienceFilterGroup.querySelectorAll('.twins-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          renderScienceUnitList(btn.dataset.sciSubj || 'all');
        });
      });
    }
    if (dom.closeMathWordsBtn) {
      dom.closeMathWordsBtn.addEventListener('click', closeMathWordsDrawer);
    }
    if (dom.mathWordsModal) {
      dom.mathWordsModal.addEventListener('click', (e) => {
        if (e.target === dom.mathWordsModal) closeMathWordsDrawer();
      });
    }
    window.addEventListener('message', (ev) => {
      const msg = ev && ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'SH_MATH_WORDS_READY') {
        state.shMathWordsFrameReady = true;
        if (state.shMathWordsPendingSync && dom.shMathWordsFrame && dom.shMathWordsFrame.contentWindow) {
          try {
            dom.shMathWordsFrame.contentWindow.postMessage(state.shMathWordsPendingSync, '*');
          } catch (_) {}
          state.shMathWordsPendingSync = null;
        }
      } else if (msg.type === 'SH_MATH_WORDS_UNIT_CHANGED') {
        renderMathWordsLadder(Number.isInteger(msg.unitId) ? msg.unitId : -1);
      } else if (msg.type === 'JH_MATH_WORDS_READY') {
        state.jhMathWordsFrameReady = true;
        if (state.jhMathWordsPendingSync && dom.jhMathWordsFrame && dom.jhMathWordsFrame.contentWindow) {
          try {
            dom.jhMathWordsFrame.contentWindow.postMessage(state.jhMathWordsPendingSync, '*');
          } catch (_) {}
          state.jhMathWordsPendingSync = null;
        }
      } else if (msg.type === 'JH_MATH_WORDS_UNIT_CHANGED') {
        renderMathWordsLadder(Number.isInteger(msg.unitId) ? msg.unitId : -1);
      } else if (msg.type === 'MATH_WORDS_SEND_TO_TUTOR' && msg.payload) {
        applyMathWordFromIframe(msg.payload);
      }
    });

    if (dom.themeSwitcher) {
      dom.themeSwitcher.querySelectorAll('.theme-btn').forEach((btn) => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeVal, true));
      });
    }

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        openGlobalConceptSearch();
        return;
      }
      if (e.key === 'Escape') {
        if (dom.voiceMenuPopover && !dom.voiceMenuPopover.classList.contains('is-hidden')) {
          dom.voiceMenuPopover.classList.add('is-hidden');
          if (dom.voiceMenuBtn) dom.voiceMenuBtn.setAttribute('aria-expanded', 'false');
        }
        if (
          dom.mathWordsModal &&
          !dom.mathWordsModal.classList.contains('is-hidden') &&
          dom.globalConceptSearchInput &&
          dom.globalConceptSearchInput.value.trim()
        ) {
          clearGlobalConceptSearch();
          return;
        }
        if (dom.mathWordsModal && !dom.mathWordsModal.classList.contains('is-hidden')) closeMathWordsDrawer();
        if (dom.manualModal && !dom.manualModal.classList.contains('is-hidden')) closeManual();
        if (dom.notebookModal && !dom.notebookModal.classList.contains('is-hidden')) closeNotebook();
        if (dom.cameraModal && !dom.cameraModal.classList.contains('is-hidden')) closeCamera();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const anyModalOpen = [dom.mathWordsModal, dom.manualModal, dom.notebookModal, dom.cameraModal].some(
          (m) => m && !m.classList.contains('is-hidden')
        );
        if (!anyModalOpen && dom.launchGeminiBtn) {
          e.preventDefault();
          dom.launchGeminiBtn.click();
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // Init
  // --------------------------------------------------------------------------
  async function hydrateSeniorHighStudioVoices() {
    try {
      const res = await fetch('audio/voices.json', { cache: 'no-store' });
      if (!res.ok) return;
      const catalog = await res.json();
      if (catalog && catalog.stage === 'senior-high' && catalog.clips) {
        Object.assign(VOICE_CLIPS, catalog.clips);
      }
    } catch (_) {
      // Ignore offline/file:// fetch errors gracefully
    }
  }

  loadTheme();
  loadSimpleMode();
  loadAutoVoiceCues();
  loadPreferences();
  applyUrlPresets();
  bindEvents();
  syncPromptControlsToState();
  updateActiveSubjectBadge(state.promptConfig.subject);
  updateStepper(1);
  applySimpleMode(state.simpleMode, false);
  applyAutoVoiceCues(state.autoVoiceCues, false);
  applyBgmEnabled(false, false);
  studyTimer.render();
  renderMathSymbolKeys('common');
  setPrefsDrawerOpen(false);
  setPromptPreviewExpanded(false);
  hydrateSeniorHighStudioVoices();
  loadMistakes();
})();
