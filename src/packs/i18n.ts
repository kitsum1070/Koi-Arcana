import type {
  DialogueStyle,
  LangCode,
  LocalizedText,
  SeasonId,
  ThemeHarmony,
  TouchVfxStyle,
  WeatherCondition,
  WeatherMode
} from "./types";

export interface CopyTable {
  htmlLang: string;
  langName: string;
  tabNow: string;
  tabGoals: string;
  tabShelf: string;
  rescueTrigger: string;
  ctxAnywhere: string;
  ctxHome: string;
  capCtxAnywhere: string;
  capCtxHome: string;
  another: string;
  startFocus: string;
  pauseFocus: string;
  resumeFocus: string;
  cancelFocus: string;
  done: string;
  goalsHeading: string;
  newGoal: string;
  goalsAll: string;
  goalsLongterm: string;
  goalsDaily: string;
  goalsRepeat: string;
  stepRun: string;
  stepCount: (n: number) => string;
  encouragementNote: (wins: number) => string;
  deleteBtn: string;
  editBtn: string;
  saveChangesBtn: string;
  newGoalHeading: string;
  editGoalHeading: string;
  editStepHeading: string;
  newShelfHeading: string;
  monthlyTargetLabel: string;
  undoBtn: string;
  shelfHeading: string;
  newShelf: string;
  sentToNowBadge: string;
  captureHeading: string;
  capturePrompt: string;
  capturePlaceholder: string;
  captureDur: string;
  captureCtx: string;
  captureKind: string;
  captureEnergy: string;
  energyLight: string;
  energyFocus: string;
  kindOneoff: string;
  kindRepeat: string;
  captureGoal: string;
  noGoalLink: string;
  saveCapture: string;
  stageHeading: string;
  stageModeSingle: string;
  stageModeDuo: string;
  duoFrontLabel: string;
  duoFrontSpeaker: string;
  duoSlotEmpty: string;
  duoSlotUnset: string;
  stageFocusSwap: (name: string) => string;
  randomCharBtn: string;
  randomRoomBtn: string;
  charSizeLabel: string;
  charSizeReset: string;
  charFramingLabel: string;
  charFramingFull: string;
  charFramingHeight: string;
  stageCharsSec: string;
  expressionPreviewLabel: string;
  expressionLabels: Record<"default" | "smile" | "blush" | "angry" | "surprised" | "pensive", string>;
  seasonHeading: string;
  seasonTabDates: string;
  seasonTabWeather: string;
  seasonTabLog: string;
  weatherModeLabel: string;
  weatherModes: Record<WeatherMode, string>;
  weatherConditions: Record<WeatherCondition, string>;
  seasonLabels: Record<SeasonId, string>;
  weatherLiveHint: string;
  weatherFetchBtn: string;
  weatherGeoBtn: string;
  weatherFetchOk: (city: string, temp: number) => string;
  weatherFetchErr: string;
  customDateHeading: string;
  customDateLabelPh: string;
  customDateMmDdPh: string;
  addDateBtn: string;
  errBadMmDd: string;
  daysUntilLabel: (days: number) => string;
  dialogueLogEmpty: string;
  dialogueReplayLabel: string;
  dialogueHistoryBtn: string;
  dialogueTapHint: string;
  settingsHeading: string;
  sinHeading: string;
  winsThisMonth: (n: number) => string;
  addStepPlaceholder: string;
  addStepBtn: string;
  noStepsHint: string;
  errEmptyTask: string;
  errEmptyStep: string;
  errEmptyGoal: string;
  errEmptyShelf: string;
  errBadUrl: string;
  noMatchTitle: string;
  noMatchBody: string;
  widenFilter: string;
  openCaptureAction: string;
  toastSaved: string;
  toastUpdated: string;
  toastDone: string;
  toastSentNow: string;
  toastRead: string;
  toastRemoved: string;
  toastAudioOn: string;
  toastAudioOff: string;
  toastDemoCleared: string;
  toastReset: string;
  toastExported: string;
  toastImported: string;
  toastImportErr: string;
  seasonSub: Record<SeasonId, string>;
  toastStorageFull: string;
  goalsEmptyTabTitle: string;
  goalsEmptyTabBody: string;
  shareAttachedLabel: string;
  removeShareLabel: string;
  weatherUpdatedAt: (t: string) => string;
  upcomingFestivals: string;
  festivalTodayHeading: string;
  festivalStepLabel: string;
  festivalStepBtn: string;
  festivalStampBtn: string;
  festivalStampDone: string;
  festivalAlbumHeading: string;
  festivalAlbumCount: (collected: number, total: number) => string;
  festivalStampState: (collected: boolean) => string;
  festivalComing: (name: string, days: number) => string;
  festivalCountShort: (days: number) => string;
  toastStampCollected: (name: string) => string;
  rescuedMoments: string;
  noMomentsTitle: string;
  noMomentsBody: string;
  roomsSec: string;
  shelfAll: string;
  shelfRead: string;
  shelfShortcut: string;
  sendToNow: string;
  markRead: string;
  shelfEmptyTitle: string;
  shelfEmptyBody: string;
  settingLang: string;
  settingAudio: string;
  settingVol: string;
  settingBgm: string;
  settingBgmVol: string;
  settingBgmTrack: string;
  bgmAutoLabel: string;
  bgmRandomLabel: string;
  settingTouchSfx: string;
  settingIdleSpeech: string;
  settingSeasonFx: string;
  settingFestiveDecor: string;
  settingPostureSway: string;
  settingTouchVfx: string;
  vfxLabels: Record<TouchVfxStyle, string>;
  vfxPreviewHint: string;
  vfxPreviewOff: string;
  vfxPreviewPlayed: (label: string) => string;
  settingDialogueStyle: string;
  dialogueStyleLabels: Record<DialogueStyle, string>;
  settingThemeHarmony: string;
  harmonyLabels: Record<ThemeHarmony, string>;
  settingBackup: string;
  exportBtn: string;
  importBtn: string;
  settingReset: string;
  clearDemoBtn: string;
  resetBtn: string;
  aboutHeading: string;
  aboutCopy: string;
  generalTag: string;
  shelfTag: string;
  newGoalNameLabel: string;
  newGoalPlaceholder: string;
  newGoalCatLabel: string;
  saveGoalBtn: string;
  cancelBtn: string;
  shelfAddTitleLabel: string;
  shelfAddTitlePh: string;
  shelfAddUrlLabel: string;
  shelfAddKindLabel: string;
  saveShelfBtn: string;
  focusTimerDone: string;
  arcanaLabel: (roman: string) => string;
  loadingLabel: string;
  mainNavLabel: string;
  closeSheetLabel: (name: string) => string;
  closeRescueLabel: string;
  audioMuteLabel: string;
  audioUnmuteLabel: string;
  interactCharLabel: (name: string) => string;
  currentLocationLabel: string;
}

export const COPY: Record<LangCode, CopyTable> = {
  hk: {
    htmlLang: "zh-HK",
    langName: "繁體中文",
    tabNow: "此刻",
    tabGoals: "目標",
    tabShelf: "書架",
    rescueTrigger: "抽一張當下小事",
    ctxAnywhere: "外出",
    ctxHome: "在家",
    capCtxAnywhere: "外出都做到",
    capCtxHome: "在家",
    another: "重新抽取",
    startFocus: "開始執行",
    pauseFocus: "暫停",
    resumeFocus: "繼續",
    cancelFocus: "收起計時",
    done: "完成",
    goalsHeading: "長期目標",
    newGoal: "+ 新目標",
    goalsAll: "全部",
    goalsLongterm: "長期",
    goalsDaily: "日常",
    goalsRepeat: "重複",
    stepRun: "執行",
    stepCount: (n) => `餘 ${n} 步`,
    encouragementNote: (wins) => (wins > 0 ? `本月已踏出 ${wins} 小步，慢慢來就可以。` : "今日先踏出最小的一步吧。"),
    deleteBtn: "移除",
    editBtn: "編輯",
    saveChangesBtn: "儲存變更",
    newGoalHeading: "新目標",
    editGoalHeading: "編輯目標",
    editStepHeading: "編輯步驟",
    newShelfHeading: "新增收藏",
    monthlyTargetLabel: "每月目標次數",
    undoBtn: "復原",
    shelfHeading: "書架與捷徑",
    newShelf: "+ 收藏",
    sentToNowBadge: "已送至此刻",
    captureHeading: "隨手記下",
    capturePrompt: "腦海剛閃過甚麼小事？",
    capturePlaceholder: "例如：準備明天早餐",
    captureDur: "預計時間",
    captureCtx: "適合場景",
    captureKind: "性質",
    captureEnergy: "專注度",
    energyLight: "輕量",
    energyFocus: "專注",
    kindOneoff: "單次",
    kindRepeat: "可重複",
    captureGoal: "關聯目標（可選）",
    noGoalLink: "不綁定目標（生活小事）",
    saveCapture: "記下這件事",
    stageHeading: "同伴",
    stageModeSingle: "單人",
    stageModeDuo: "雙人對話",
    duoFrontLabel: "前景站位",
    duoFrontSpeaker: "說話者在前",
    duoSlotEmpty: "請點選第 2 位",
    duoSlotUnset: "未選",
    stageFocusSwap: (name) => `切換至${name}`,
    randomCharBtn: "隨機同伴",
    randomRoomBtn: "隨機佈景",
    charSizeLabel: "立繪大小",
    charSizeReset: "重設",
    charFramingLabel: "立繪取景",
    charFramingFull: "顯示全身",
    charFramingHeight: "依身高取景",
    stageCharsSec: "魔女候補",
    expressionPreviewLabel: "神態預覽",
    expressionLabels: {
      default: "平常",
      smile: "微笑",
      blush: "臉紅",
      angry: "生氣",
      surprised: "驚訝",
      pensive: "沉思"
    },
    seasonHeading: "節令與足跡",
    seasonTabDates: "日子與足跡",
    seasonTabWeather: "天氣",
    seasonTabLog: "對白紀錄",
    weatherModeLabel: "天氣模式",
    weatherModes: {
      auto: "自動",
      manual: "自選",
      live: "實時"
    },
    weatherConditions: {
      clear: "晴朗",
      cloudy: "多雲",
      rain: "微雨",
      storm: "雷雨",
      snow: "降雪",
      night: "靜夜"
    },
    seasonLabels: {
      spring: "春",
      summer: "夏",
      autumn: "秋",
      winter: "冬"
    },
    weatherLiveHint: "按下按鈕才會向 Open-Meteo 查詢氣溫與天氣，不會傳送任何個人資料或語音。",
    weatherFetchBtn: "更新",
    weatherGeoBtn: "使用目前位置",
    weatherFetchOk: (city, temp) => `已更新 ${city} ${temp}°C`,
    weatherFetchErr: "未能讀取實時天氣，已維持原設定。",
    customDateHeading: "個人重要日子",
    customDateLabelPh: "例如：生日、呈交期限",
    customDateMmDdPh: "MM/DD",
    addDateBtn: "加入",
    errBadMmDd: "日期請用 MM/DD 格式（例如 03/15）。",
    daysUntilLabel: (days) => (days === 0 ? "就是今天" : `${days} 日後`),
    dialogueLogEmpty: "暫時未有對白紀錄。",
    dialogueReplayLabel: "重播",
    dialogueHistoryBtn: "對白紀錄",
    dialogueTapHint: "繼續",
    settingsHeading: "設定",
    sinHeading: "原罪",
    winsThisMonth: (n) => `本月 ${n} 次`,
    addStepPlaceholder: "新增 15 分鐘內小步驟",
    addStepBtn: "加入星點",
    noStepsHint: "這個目標暫時沒有待辦星點，可以加入一個 15 分鐘內做到的小開始。",
    errEmptyTask: "請先輸入一件想做的小事。",
    errEmptyStep: "請先填寫步驟內容。",
    errEmptyGoal: "請先輸入目標名稱。",
    errEmptyShelf: "請先輸入標題。",
    errBadUrl: "網址請以 https:// 或 http:// 開頭。",
    noMatchTitle: "這個條件下暫時沒有待辦小事",
    noMatchBody: "可以放寬時間或場景，或者隨手記下一個新想法。",
    widenFilter: "顯示 30m · 在家",
    openCaptureAction: "隨手記下一件",
    toastSaved: "已收入當下抽卡池",
    toastUpdated: "已儲存變更",
    toastDone: "已記錄這個片刻",
    toastSentNow: "已加入「此刻」抽卡池",
    toastRead: "已標記為讀完",
    toastRemoved: "已移除",
    toastAudioOn: "語音與音效已開啟",
    toastAudioOff: "已切換為靜音",
    toastDemoCleared: "已清除示範資料",
    toastReset: "已還原示範資料",
    toastExported: "已匯出備份檔案",
    toastImported: "已載入備份資料",
    toastImportErr: "備份檔案格式不正確，未能匯入。",
    seasonSub: {
      spring: "花信初至，適合整理新計劃。",
      summer: "日長夜短，抽空喝杯水再繼續。",
      autumn: "秋意微涼，把雜念收進書架。",
      winter: "夜長日短，留一點暖燈陪自己。"
    },
    toastStorageFull: "本機儲存空間已滿，部分變更未能保存。",
    goalsEmptyTabTitle: "這個分類暫時未有目標",
    goalsEmptyTabBody: "按上方「新目標」即可建立，或切換回「全部」。",
    shareAttachedLabel: "附帶書架連結",
    removeShareLabel: "移除連結",
    weatherUpdatedAt: (time) => `更新於 ${time}`,
    upcomingFestivals: "近期節令與日子",
    festivalTodayHeading: "今日節令",
    festivalStepLabel: "今日限定的一小步",
    festivalStepBtn: "記下這一步",
    festivalStampBtn: "蓋上印記",
    festivalStampDone: "今年已蓋印",
    festivalAlbumHeading: "節令印記",
    festivalAlbumCount: (collected, total) => `今年已集 ${collected} / ${total}`,
    festivalStampState: (collected) => (collected ? "已蓋印" : "未蓋印"),
    festivalComing: (name, days) => `${name}還有 ${days} 日`,
    festivalCountShort: (days) => `${days}日後`,
    toastStampCollected: (name) => `已蓋上「${name}」印記`,
    rescuedMoments: "已拾回的片刻",
    noMomentsTitle: "未有已完成的片刻",
    noMomentsBody: "由「此刻」完成任何一張小卡，就會記在這裏。",
    roomsSec: "書齋佈景",
    shelfAll: "全部",
    shelfRead: "稍後細讀",
    shelfShortcut: "常用捷徑",
    sendToNow: "送到此刻",
    markRead: "標為已讀",
    shelfEmptyTitle: "這一欄暫時清空了",
    shelfEmptyBody: "想留低稍後再看的文章或連結，按右上角即可收藏。",
    settingLang: "對白與介面語言",
    settingAudio: "語音與音效",
    settingVol: "語音音量",
    settingBgm: "背景音樂",
    settingBgmVol: "背景音樂音量",
    settingBgmTrack: "背景曲目",
    bgmAutoLabel: "跟隨書齋",
    bgmRandomLabel: "隨機曲目",
    settingTouchSfx: "觸碰音效",
    settingIdleSpeech: "閒時主動說話",
    settingSeasonFx: "天氣與季節粒子",
    settingFestiveDecor: "節日佈置",
    settingPostureSway: "立繪動作擺動",
    settingTouchVfx: "觸碰視覺特效",
    vfxLabels: {
      petals: "花瓣",
      ink_ripple: "墨紋",
      starlight: "星芒",
      arcane_seal: "星盤",
      none: "關閉"
    },
    vfxPreviewHint: "點按這塊區域試看特效",
    vfxPreviewOff: "觸碰特效已關閉",
    vfxPreviewPlayed: (label) => `已播放${label}特效`,
    settingDialogueStyle: "對白框樣式",
    dialogueStyleLabels: {
      grimoire: "典藏花紋",
      parchment: "羊皮卷軸",
      inkstage: "黑墨書頁"
    },
    settingThemeHarmony: "主題配色協調",
    harmonyLabels: {
      auto_room: "跟隨書齋",
      auto_character: "魔女候補",
      auto_weather: "跟隨天氣",
      festival_gold: "節慶金紅"
    },
    settingBackup: "本機備份",
    exportBtn: "匯出 JSON",
    importBtn: "匯入",
    settingReset: "示範資料",
    clearDemoBtn: "清除示範",
    resetBtn: "還原預設",
    aboutHeading: "關於 Koi-Arcana",
    aboutCopy: "把想做的長遠目標拆成 15 分鐘內的小步驟，空閒時抽一張來做。平時閃過腦海的雜事和想讀的文章也可以先放進這裏，有空再看。",
    generalTag: "生活小事",
    shelfTag: "書架細讀",
    newGoalNameLabel: "目標名稱",
    newGoalPlaceholder: "例如：整理作品集",
    newGoalCatLabel: "分類",
    saveGoalBtn: "建立目標",
    cancelBtn: "取消",
    shelfAddTitleLabel: "文章或書籤標題",
    shelfAddTitlePh: "例如：英文口說跟讀清單",
    shelfAddUrlLabel: "網址（可選）",
    shelfAddKindLabel: "分類",
    saveShelfBtn: "收藏到書架",
    focusTimerDone: "時間到，可以標記完成了",
    arcanaLabel: (roman) => `${roman} · 當下小事`,
    loadingLabel: "載入中",
    mainNavLabel: "主導覽",
    closeSheetLabel: (name) => `關閉${name}`,
    closeRescueLabel: "收起抽卡面板",
    audioMuteLabel: "靜音語音與音效",
    audioUnmuteLabel: "開啟語音與音效",
    interactCharLabel: (name) => `與${name}互動`,
    currentLocationLabel: "目前位置"
  },
  ja: {
    htmlLang: "ja",
    langName: "日本語",
    tabNow: "いま",
    tabGoals: "目標",
    tabShelf: "書架",
    rescueTrigger: "すきまの一枚を引く",
    ctxAnywhere: "外出中",
    ctxHome: "自宅で",
    capCtxAnywhere: "どこでも",
    capCtxHome: "自宅で",
    another: "もう一度引く",
    startFocus: "実行をはじめる",
    pauseFocus: "一時停止",
    resumeFocus: "再開",
    cancelFocus: "閉じる",
    done: "完了",
    goalsHeading: "長期目標",
    newGoal: "+ 新規目標",
    goalsAll: "すべて",
    goalsLongterm: "長期",
    goalsDaily: "日常",
    goalsRepeat: "くり返し",
    stepRun: "実行",
    stepCount: (n) => `残り ${n} 歩`,
    encouragementNote: (wins) => (wins > 0 ? `今月 ${wins} 歩進みました。ゆっくりで大丈夫です。` : "まずは小さな一歩から。"),
    deleteBtn: "削除",
    editBtn: "編集",
    saveChangesBtn: "変更を保存",
    newGoalHeading: "新規目標",
    editGoalHeading: "目標を編集",
    editStepHeading: "一歩を編集",
    newShelfHeading: "書架に追加",
    monthlyTargetLabel: "毎月の目標回数",
    undoBtn: "戻す",
    shelfHeading: "書架と近道",
    newShelf: "+ 追加",
    sentToNowBadge: "いまに追加済",
    captureHeading: "思いつきをメモ",
    capturePrompt: "ふと浮かんだ小さな用事は？",
    capturePlaceholder: "例：明日の朝食を下ごしらえする",
    captureDur: "所要時間",
    captureCtx: "場所",
    captureKind: "種別",
    captureEnergy: "集中度",
    energyLight: "軽め",
    energyFocus: "集中",
    kindOneoff: "一回限り",
    kindRepeat: "くり返し",
    captureGoal: "結びつける目標（任意）",
    noGoalLink: "目標なし（日々の小事）",
    saveCapture: "メモを残す",
    stageHeading: "案内役",
    stageModeSingle: "1人",
    stageModeDuo: "2人で会話",
    duoFrontLabel: "手前に表示",
    duoFrontSpeaker: "話者が前",
    duoSlotEmpty: "2人目を選択",
    duoSlotUnset: "未選択",
    stageFocusSwap: (name) => `${name}に切り替え`,
    randomCharBtn: "ランダム",
    randomRoomBtn: "ランダム背景",
    charSizeLabel: "立ち絵サイズ",
    charSizeReset: "標準",
    charFramingLabel: "立ち絵の見せ方",
    charFramingFull: "全身を表示",
    charFramingHeight: "身長に合わせる",
    stageCharsSec: "魔女候補",
    expressionPreviewLabel: "表情プレビュー",
    expressionLabels: {
      default: "通常",
      smile: "微笑",
      blush: "照れ",
      angry: "怒り",
      surprised: "驚き",
      pensive: "物思い"
    },
    seasonHeading: "季節と記録",
    seasonTabDates: "暦と記録",
    seasonTabWeather: "天気",
    seasonTabLog: "台詞ログ",
    weatherModeLabel: "天気モード",
    weatherModes: {
      auto: "自動",
      manual: "手動",
      live: "現在地"
    },
    weatherConditions: {
      clear: "晴れ",
      cloudy: "くもり",
      rain: "雨",
      storm: "雷雨",
      snow: "雪",
      night: "静夜"
    },
    seasonLabels: {
      spring: "春",
      summer: "夏",
      autumn: "秋",
      winter: "冬"
    },
    weatherLiveHint: "押したときだけ Open-Meteo から気温と天気を取得します。音声や個人情報は送信されません。",
    weatherFetchBtn: "取得",
    weatherGeoBtn: "現在地を使う",
    weatherFetchOk: (city, temp) => `${city} ${temp}°C を取得しました`,
    weatherFetchErr: "天気を読み込めませんでした。現在の設定を維持します。",
    customDateHeading: "大切な日",
    customDateLabelPh: "例：誕生日、提出日",
    customDateMmDdPh: "MM/DD",
    addDateBtn: "追加",
    errBadMmDd: "日付は MM/DD 形式で入力してください。",
    daysUntilLabel: (days) => (days === 0 ? "今日" : `あと ${days} 日`),
    dialogueLogEmpty: "まだ台詞の記録がありません。",
    dialogueReplayLabel: "再生",
    dialogueHistoryBtn: "履歴",
    dialogueTapHint: "次へ",
    settingsHeading: "設定",
    sinHeading: "原罪",
    winsThisMonth: (n) => `今月 ${n} 回`,
    addStepPlaceholder: "15分以内の小ステップを追加",
    addStepBtn: "星を追加",
    noStepsHint: "この目標の次の一歩はまだありません。15分以内の小さな一歩を追加できます。",
    errEmptyTask: "内容を入力してください。",
    errEmptyStep: "一歩の内容を入力してください。",
    errEmptyGoal: "目標名を入力してください。",
    errEmptyShelf: "タイトルを入力してください。",
    errBadUrl: "URLは https:// または http:// で始めてください。",
    noMatchTitle: "この条件に合うカードはありません",
    noMatchBody: "時間や場所を広げるか、新しいメモを残してみてください。",
    widenFilter: "30m・自宅にする",
    openCaptureAction: "新しくメモする",
    toastSaved: "「いま」の候補に加えました",
    toastUpdated: "変更を保存しました",
    toastDone: "ひとときを記録しました",
    toastSentNow: "「いま」の候補へ送りました",
    toastRead: "既読にしました",
    toastRemoved: "削除しました",
    toastAudioOn: "ボイスと効果音をオンにしました",
    toastAudioOff: "ミュートにしました",
    toastDemoCleared: "サンプルデータを削除しました",
    toastReset: "サンプルデータを戻しました",
    toastExported: "バックアップを書き出しました",
    toastImported: "バックアップを読み込みました",
    toastImportErr: "バックアップ形式が正しくないため読み込めませんでした。",
    seasonSub: {
      spring: "花だよりの季節。新しい一歩を整えて。",
      summer: "日が高い季節。ひと息ついてからどうぞ。",
      autumn: "涼しい風。気になることは書架へ置いておけます。",
      winter: "夜が長い季節。灯りのそばでゆっくりと。"
    },
    toastStorageFull: "端末の保存容量が足りず、一部を保存できませんでした。",
    goalsEmptyTabTitle: "この分類の目標はまだありません",
    goalsEmptyTabBody: "上の「新規目標」から追加するか、「すべて」へ戻ってください。",
    shareAttachedLabel: "書架へ添付するリンク",
    removeShareLabel: "リンクを外す",
    weatherUpdatedAt: (time) => `${time} 更新`,
    upcomingFestivals: "これからの節気と記念日",
    festivalTodayHeading: "本日の行事",
    festivalStepLabel: "今日だけの小さな一歩",
    festivalStepBtn: "この一歩をメモ",
    festivalStampBtn: "印を押す",
    festivalStampDone: "今年は押印済み",
    festivalAlbumHeading: "行事の印帖",
    festivalAlbumCount: (collected, total) => `今年 ${collected} / ${total}`,
    festivalStampState: (collected) => (collected ? "押印済み" : "未押印"),
    festivalComing: (name, days) => `${name}まであと ${days} 日`,
    festivalCountShort: (days) => `あと${days}日`,
    toastStampCollected: (name) => `「${name}」の印を押しました`,
    rescuedMoments: "拾い集めたひととき",
    noMomentsTitle: "まだ記録がありません",
    noMomentsBody: "「いま」から一歩を終えると、ここへ残ります。",
    roomsSec: "書斎の背景",
    shelfAll: "すべて",
    shelfRead: "あとで読む",
    shelfShortcut: "よく使うリンク",
    sendToNow: "いまへ送る",
    markRead: "読了",
    shelfEmptyTitle: "この棚は空です",
    shelfEmptyBody: "気になった記事やリンクは右上の追加から置けます。",
    settingLang: "表示・台詞の言語",
    settingAudio: "ボイスと効果音",
    settingVol: "ボイス音量",
    settingBgm: "BGM",
    settingBgmVol: "BGM 音量",
    settingBgmTrack: "BGM 曲目",
    bgmAutoLabel: "書斎に合わせる",
    bgmRandomLabel: "ランダム",
    settingTouchSfx: "タッチ効果音",
    settingIdleSpeech: "放置中のひとこと",
    settingSeasonFx: "天気・季節の演出",
    settingFestiveDecor: "行事の飾りつけ",
    settingPostureSway: "立ち絵の揺れ",
    settingTouchVfx: "タッチ演出",
    vfxLabels: {
      petals: "花びら",
      ink_ripple: "墨の波紋",
      starlight: "星光",
      arcane_seal: "星盤",
      none: "オフ"
    },
    vfxPreviewHint: "ここをタップして試す",
    vfxPreviewOff: "タッチ演出はオフです",
    vfxPreviewPlayed: (label) => `${label}の演出を再生しました`,
    settingDialogueStyle: "台詞枠の様式",
    dialogueStyleLabels: {
      grimoire: "装丁花紋",
      parchment: "羊皮紙",
      inkstage: "黒墨の頁"
    },
    settingThemeHarmony: "配色の調和",
    harmonyLabels: {
      auto_room: "書斎に合わせる",
      auto_character: "案内役に合わせる",
      auto_weather: "天気に合わせる",
      festival_gold: "祭礼の金紅"
    },
    settingBackup: "ローカル保存",
    exportBtn: "JSON 書き出し",
    importBtn: "読み込み",
    settingReset: "サンプルデータ",
    clearDemoBtn: "サンプル削除",
    resetBtn: "初期化",
    aboutHeading: "Koi-Arcana について",
    aboutCopy: "長い目標を15分以内の小さな一歩に分けておき、空いた時間に一枚だけ引いて進めるための手帖です。ふと思いついた用事や後で読みたい記事もここに置いておけます。",
    generalTag: "日々の小事",
    shelfTag: "書架より",
    newGoalNameLabel: "目標名",
    newGoalPlaceholder: "例：ポートフォリオを整える",
    newGoalCatLabel: "分類",
    saveGoalBtn: "目標を作成",
    cancelBtn: "閉じる",
    shelfAddTitleLabel: "タイトル",
    shelfAddTitlePh: "例：英語シャドーイング用クリップ集",
    shelfAddUrlLabel: "URL（任意）",
    shelfAddKindLabel: "分類",
    saveShelfBtn: "書架へ置く",
    focusTimerDone: "時間です。完了を記録できます",
    arcanaLabel: (roman) => `${roman}・いまの一歩`,
    loadingLabel: "読み込み中",
    mainNavLabel: "メインナビゲーション",
    closeSheetLabel: () => "閉じる",
    closeRescueLabel: "閉じる",
    audioMuteLabel: "音声をミュート",
    audioUnmuteLabel: "音声をオンにする",
    interactCharLabel: (name) => `${name}と話す`,
    currentLocationLabel: "現在地"
  },
  en: {
    htmlLang: "en",
    langName: "English",
    tabNow: "Now",
    tabGoals: "Goals",
    tabShelf: "Shelf",
    rescueTrigger: "Draw a quick step",
    ctxAnywhere: "Anywhere",
    ctxHome: "Home",
    capCtxAnywhere: "Anywhere",
    capCtxHome: "At home",
    another: "Draw another",
    startFocus: "Start",
    pauseFocus: "Pause",
    resumeFocus: "Resume",
    cancelFocus: "Close timer",
    done: "Done",
    goalsHeading: "Goals",
    newGoal: "+ New goal",
    goalsAll: "All",
    goalsLongterm: "Long-term",
    goalsDaily: "Daily",
    goalsRepeat: "Repeat",
    stepRun: "Run",
    stepCount: (n) => `${n} left`,
    encouragementNote: (wins) => (wins > 0 ? `${wins} small steps this month. Steady pace.` : "Start with one tiny step today."),
    deleteBtn: "Remove",
    editBtn: "Edit",
    saveChangesBtn: "Save",
    newGoalHeading: "New Goal",
    editGoalHeading: "Edit Goal",
    editStepHeading: "Edit Step",
    newShelfHeading: "Add to Shelf",
    monthlyTargetLabel: "Monthly target",
    undoBtn: "Undo",
    shelfHeading: "Shelf & Links",
    newShelf: "+ Add",
    sentToNowBadge: "In Now",
    captureHeading: "Quick Capture",
    capturePrompt: "What small task came to mind?",
    capturePlaceholder: "e.g. Prep tomorrow's breakfast",
    captureDur: "Duration",
    captureCtx: "Place",
    captureKind: "Type",
    captureEnergy: "Focus",
    energyLight: "Light",
    energyFocus: "Focused",
    kindOneoff: "One-off",
    kindRepeat: "Repeat",
    captureGoal: "Link goal (optional)",
    noGoalLink: "No linked goal (everyday)",
    saveCapture: "Save task",
    stageHeading: "Companions",
    stageModeSingle: "Solo",
    stageModeDuo: "Duo",
    duoFrontLabel: "Front layer",
    duoFrontSpeaker: "Speaker",
    duoSlotEmpty: "Pick 2nd",
    duoSlotUnset: "Empty",
    stageFocusSwap: (name) => `Switch to ${name}`,
    randomCharBtn: "Random",
    randomRoomBtn: "Random room",
    charSizeLabel: "Portrait size",
    charSizeReset: "Reset",
    charFramingLabel: "Framing",
    charFramingFull: "Full body",
    charFramingHeight: "Match height",
    stageCharsSec: "Characters",
    expressionPreviewLabel: "Expression preview",
    expressionLabels: {
      default: "Default",
      smile: "Smile",
      blush: "Blush",
      angry: "Angry",
      surprised: "Surprised",
      pensive: "Pensive"
    },
    seasonHeading: "Seasons & Log",
    seasonTabDates: "Dates & Log",
    seasonTabWeather: "Weather",
    seasonTabLog: "Dialogue",
    weatherModeLabel: "Weather mode",
    weatherModes: {
      auto: "Auto",
      manual: "Manual",
      live: "Live"
    },
    weatherConditions: {
      clear: "Clear",
      cloudy: "Cloudy",
      rain: "Rain",
      storm: "Storm",
      snow: "Snow",
      night: "Night"
    },
    seasonLabels: {
      spring: "Spring",
      summer: "Summer",
      autumn: "Autumn",
      winter: "Winter"
    },
    weatherLiveHint: "Only requests temperature and weather from Open-Meteo when pressed. No personal data or audio is sent.",
    weatherFetchBtn: "Fetch",
    weatherGeoBtn: "Use current location",
    weatherFetchOk: (city, temp) => `Updated ${city} ${temp}°C`,
    weatherFetchErr: "Could not load live weather. Keeping current setting.",
    customDateHeading: "Important dates",
    customDateLabelPh: "e.g. Birthday, deadline",
    customDateMmDdPh: "MM/DD",
    addDateBtn: "Add",
    errBadMmDd: "Use MM/DD format (for example 03/15).",
    daysUntilLabel: (days) => (days === 0 ? "Today" : `In ${days}d`),
    dialogueLogEmpty: "No dialogue logged yet.",
    dialogueReplayLabel: "Replay",
    dialogueHistoryBtn: "Dialogue log",
    dialogueTapHint: "Next",
    settingsHeading: "Settings",
    sinHeading: "Sin",
    winsThisMonth: (n) => `${n} this month`,
    addStepPlaceholder: "Add a step under 15 min",
    addStepBtn: "Add step",
    noStepsHint: "No steps yet. Add one small step under 15 minutes.",
    errEmptyTask: "Enter a task first.",
    errEmptyStep: "Enter a step first.",
    errEmptyGoal: "Enter a goal name first.",
    errEmptyShelf: "Enter a title first.",
    errBadUrl: "URL must start with https:// or http://.",
    noMatchTitle: "No tasks match these filters",
    noMatchBody: "Widen the time or place, or jot down something new.",
    widenFilter: "Show 30m · Home",
    openCaptureAction: "Quick capture",
    toastSaved: "Added to Now",
    toastUpdated: "Changes saved",
    toastDone: "Moment recorded",
    toastSentNow: "Sent to Now",
    toastRead: "Marked as read",
    toastRemoved: "Removed",
    toastAudioOn: "Audio enabled",
    toastAudioOff: "Muted",
    toastDemoCleared: "Example data cleared",
    toastReset: "Defaults restored",
    toastExported: "Backup exported",
    toastImported: "Backup loaded",
    toastImportErr: "Invalid backup file.",
    seasonSub: {
      spring: "A fresh season for small new plans.",
      summer: "Long days. Pause for water when you can.",
      autumn: "Cooler air. Tuck loose thoughts onto the shelf.",
      winter: "Long nights. Keep a warm lamp nearby."
    },
    toastStorageFull: "Storage is full. Some changes could not be saved.",
    goalsEmptyTabTitle: "No goals in this view",
    goalsEmptyTabBody: "Tap New goal above or switch back to All.",
    shareAttachedLabel: "Attached link",
    removeShareLabel: "Remove link",
    weatherUpdatedAt: (time) => `Updated ${time}`,
    upcomingFestivals: "Upcoming festivals",
    festivalTodayHeading: "Today's festival",
    festivalStepLabel: "Today's small step",
    festivalStepBtn: "Save this step",
    festivalStampBtn: "Stamp seal",
    festivalStampDone: "Stamped",
    festivalAlbumHeading: "Seal album",
    festivalAlbumCount: (collected, total) => `${collected} / ${total} this year`,
    festivalStampState: (collected) => (collected ? "Stamped" : "Not stamped"),
    festivalComing: (name, days) => `${name} in ${days} days`,
    festivalCountShort: (days) => `${days}d`,
    toastStampCollected: (name) => `Stamped ${name}`,
    rescuedMoments: "Recorded moments",
    noMomentsTitle: "No moments yet",
    noMomentsBody: "Complete a card from Now to record it here.",
    roomsSec: "Background",
    shelfAll: "All",
    shelfRead: "Read later",
    shelfShortcut: "Shortcuts",
    sendToNow: "Send to Now",
    markRead: "Mark read",
    shelfEmptyTitle: "Nothing here yet",
    shelfEmptyBody: "Use + Add in the top right to save links or shortcuts.",
    settingLang: "Language",
    settingAudio: "Voice & SFX",
    settingVol: "Voice volume",
    settingBgm: "BGM",
    settingBgmVol: "BGM volume",
    settingBgmTrack: "BGM track",
    bgmAutoLabel: "Match room",
    bgmRandomLabel: "Random",
    settingTouchSfx: "Touch SFX",
    settingIdleSpeech: "Idle chatter",
    settingSeasonFx: "Weather & season FX",
    settingFestiveDecor: "Festival decor",
    settingPostureSway: "Posture sway",
    settingTouchVfx: "Touch VFX",
    vfxLabels: {
      petals: "Petals",
      ink_ripple: "Ink ripple",
      starlight: "Starlight",
      arcane_seal: "Star chart",
      none: "Off"
    },
    vfxPreviewHint: "Tap here to preview",
    vfxPreviewOff: "Touch VFX is off",
    vfxPreviewPlayed: (label) => `Played ${label} effect`,
    settingDialogueStyle: "Dialogue frame",
    dialogueStyleLabels: {
      grimoire: "Grimoire",
      parchment: "Parchment",
      inkstage: "Ink page"
    },
    settingThemeHarmony: "Colour harmony",
    harmonyLabels: {
      auto_room: "Match room",
      auto_character: "Character",
      auto_weather: "Weather",
      festival_gold: "Festival"
    },
    settingBackup: "Local backup",
    exportBtn: "Export JSON",
    importBtn: "Import",
    settingReset: "Example data",
    clearDemoBtn: "Clear demo",
    resetBtn: "Reset defaults",
    aboutHeading: "About Koi-Arcana",
    aboutCopy: "Break long-term goals into steps under 15 minutes and draw one when you have a spare moment. Jot down stray errands and links to read later.",
    generalTag: "Everyday",
    shelfTag: "Shelf",
    newGoalNameLabel: "Goal name",
    newGoalPlaceholder: "e.g. Refresh portfolio",
    newGoalCatLabel: "Category",
    saveGoalBtn: "Create goal",
    cancelBtn: "Cancel",
    shelfAddTitleLabel: "Title",
    shelfAddTitlePh: "e.g. Speaking practice notes",
    shelfAddUrlLabel: "URL (optional)",
    shelfAddKindLabel: "Category",
    saveShelfBtn: "Save to shelf",
    focusTimerDone: "Time's up. You can mark it done.",
    arcanaLabel: (roman) => `${roman} · Quick step`,
    loadingLabel: "Loading",
    mainNavLabel: "Main navigation",
    closeSheetLabel: (name) => `Close ${name}`,
    closeRescueLabel: "Close card drawer",
    audioMuteLabel: "Mute voice and sound",
    audioUnmuteLabel: "Enable voice and sound",
    interactCharLabel: (name) => `Talk to ${name}`,
    currentLocationLabel: "Current location"
  }
};

export function langLocale(lang: LangCode): string {
  if (lang === "hk") return "zh-HK";
  if (lang === "ja") return "ja-JP";
  return "en-GB";
}

export function pickText(text: LocalizedText | string, lang: LangCode): string {
  if (typeof text === "string") return text;
  return text[lang] || text.hk || text.ja;
}
