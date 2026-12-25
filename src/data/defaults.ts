import type { PersistedArcanaState } from "./types";

export function createDefaultPersistedState(): PersistedArcanaState {
  return {
    version: 2,
    lang: "hk",
    charId: "hiro",
    activeChars: ["hiro"],
    duoFrontMode: "speaker",
    randomCharacter: false,
    randomRoom: false,
    characterScale: 100,
    characterFraming: "full",
    roomId: "sakura_library",
    audioEnabled: false,
    voiceVolume: 78,
    bgmEnabled: true,
    bgmVolume: 35,
    bgmTrack: "auto",
    seasonFx: true,
    postureSway: false,
    touchVfx: "petals",
    touchSfx: true,
    idleSpeech: true,
    festiveDecor: true,
    festivalStamps: [],
    dialogueStyle: "grimoire",
    themeHarmony: "auto_room",
    weatherMode: "auto",
    weatherManual: "clear",
    weatherLive: null,
    filterDur: 15,
    filterCtx: "anywhere",
    lineIdx: 0,
    cardOffset: 0,
    goals: [
      { id: "g_english", title: { hk: "提升英文", ja: "英語力を伸ばす" }, winsThisMonth: 4, category: "longterm" },
      { id: "g_cv", title: { hk: "寄出履歷", ja: "履歴書・CVを送る" }, winsThisMonth: 2, category: "longterm" },
      { id: "g_daily", title: { hk: "照顧日常節奏", ja: "日々のリズムを整える" }, winsThisMonth: 3, category: "daily" }
    ],
    tasks: [
      { id: "t1", title: { hk: "跟讀 1 分鐘英文短片", ja: "1分の英語クリップをシャドーイング" }, dur: 5, ctx: "anywhere", kind: "repeat", energy: "light", goalId: "g_english", done: false },
      { id: "t2", title: { hk: "閱讀一篇英文技術短評並記下兩個生詞", ja: "英語の短い記事を読み語彙を2つ控える" }, dur: 10, ctx: "anywhere", kind: "repeat", energy: "focus", goalId: "g_english", done: false },
      { id: "t3", title: { hk: "收緊履歷上項目的兩個要點", ja: "CVのプロジェクト欄を2行だけ簡潔に直す" }, dur: 10, ctx: "home", kind: "oneoff", energy: "focus", goalId: "g_cv", done: false },
      { id: "t4", title: { hk: "收藏三個感興趣的畢業生職位空缺", ja: "気になる新卒求人を3件ブックマークする" }, dur: 15, ctx: "anywhere", kind: "oneoff", energy: "light", goalId: "g_cv", done: false },
      { id: "t5", title: { hk: "準備明天早餐（燕麥與水果）", ja: "明日の朝食を少し下ごしらえしておく" }, dur: 10, ctx: "home", kind: "oneoff", energy: "light", goalId: "g_daily", done: false },
      { id: "t6", title: { hk: "整理書桌上三件不常用的小物", ja: "机の上の不要なものを3つだけ片づける" }, dur: 5, ctx: "home", kind: "repeat", energy: "light", goalId: "g_daily", done: false },
      { id: "t7", title: { hk: "細讀《系統設計入門筆記》第一章", ja: "保存記事「システム設計メモ」第1章を読む" }, dur: 15, ctx: "anywhere", kind: "oneoff", energy: "focus", goalId: null, fromShelf: true, done: false }
    ],
    shelf: [
      { id: "s1", kind: "read", title: { hk: "系統設計入門筆記：快取與離線策略", ja: "システム設計メモ：キャッシュとオフライン設計" }, note: "15m · 技術筆記", url: "https://developer.mozilla.org/", inNow: true, read: false },
      { id: "s2", kind: "read", title: { hk: "英文面試常見轉折句整理", ja: "英語面接でよく使うつなぎ表現集" }, note: "5m · 提升英文", url: "https://dictionary.cambridge.org/", inNow: false, read: false },
      { id: "s3", kind: "read", title: { hk: "簡潔版個人履歷排版檢查清單", ja: "シンプルな履歴書レイアウト確認リスト" }, note: "10m · 寄出履歷", url: "https://github.com/", inNow: false, read: false },
      { id: "s4", kind: "shortcut", title: { hk: "Anki 複習", ja: "Anki 復習" }, note: "每日記憶卡", url: "https://ankiweb.net/" },
      { id: "s5", kind: "shortcut", title: { hk: "大學時間表", ja: "講義時間割" }, note: "固定課堂日程", url: "https://calendar.google.com/" },
      { id: "s6", kind: "shortcut", title: { hk: "GitHub 倉庫", ja: "GitHub リポジトリ" }, note: "個人項目", url: "https://github.com/" },
      { id: "s7", kind: "shortcut", title: { hk: "英文詞典", ja: "英英辞典" }, note: "即查用法", url: "https://dictionary.cambridge.org/" }
    ],
    moments: [
      { id: "m1", title: { hk: "跟讀 1 分鐘英文新聞片段", ja: "1分の英語ニュースをシャドーイング" }, tag: { hk: "提升英文", ja: "英語力を伸ばす" }, time: "12/22 17:45" },
      { id: "m2", title: { hk: "整理書包與充電線", ja: "鞄と充電ケーブルを整理" }, tag: { hk: "照顧日常節奏", ja: "日々のリズムを整える" }, time: "12/21 21:20" },
      { id: "m3", title: { hk: "核對履歷上學歷年份格式", ja: "CVの学歴表記を整える" }, tag: { hk: "寄出履歷", ja: "履歴書・CVを送る" }, time: "12/20 15:10" }
    ],
    customDates: [
      { id: "d1", label: { hk: "新年第一頁", ja: "新年の最初の頁" }, date: "01/01" }
    ]
  };
}
