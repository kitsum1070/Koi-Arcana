import type {
  BgmSelection,
  BgmTrackId,
  BgmTrackPack,
  CharacterId,
  CharacterPack,
  PostureId,
  RoomId,
  RoomPack
} from "./types";

function makePostureUrl(id: CharacterId): (posture: PostureId) => string {
  return (posture) => `/assets/chars/${id}_${posture}.webp`;
}

export const CHARACTERS: Record<CharacterId, CharacterPack> = {
  ema: {
    id: "ema",
    prisonerNo: "No. 658",
    name: { hk: "櫻羽艾瑪", ja: "桜羽エマ" },
    shortName: { hk: "艾瑪", ja: "エマ" },
    sin: { hk: "受厭惡之人", ja: "忌み嫌われるもの" },
    width: 419,
    height: 1040,
    avatar: "/assets/chars/ema_avatar.webp",
    chibi: "/assets/chars/ema_chibi.webp",
    postureUrl: makePostureUrl("ema"),
    lines: [
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/ema_01.ogg", text: { hk: "不算甚麼大問題啦，沒事的！", ja: "大したことないよ、大丈夫！" } },
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/ema_02.ogg", text: { hk: "……嗯，明白了。我們來試試看吧……！", ja: "……うん。わかった。やってみよう……！" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/ema_03.ogg", text: { hk: "嗯，完全沒問題！嘿咻！", ja: "うん、へーきへーき！ よいしょっと！" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/ema_04.ogg", text: { hk: "這裏放了甚麼書呢？", ja: "どんな本が置いてあるのかな。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/ema_05.ogg", text: { hk: "嗯，這點小事完全沒關係的。", ja: "うん、それくらいぜんぜんいいよ。" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/ema_06.ogg", text: { hk: "謝謝你願意告訴我。", ja: "ありがとう話してくれて。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/ema_07.ogg", text: { hk: "欸嘿嘿，沒事的啦。", ja: "えへへ、へーきへーき。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/ema_06.ogg", text: { hk: "謝謝你願意告訴我。", ja: "ありがとう話してくれて。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/ema_08.ogg", text: { hk: "欸……！", ja: "えっ……！" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/ema_s3.ogg", text: { hk: "哇，嚇我一跳！怎麼突然戳過來呀？", ja: "わっ、びっくりした！ どうしたの急に？" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/ema_09.ogg", text: { hk: "這個，是不可以說出來的啦……。", ja: "それ、言っちゃダメなやつ……。" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/ema_s4.ogg", text: { hk: "唔……再這樣惡作劇我會生氣的喔！", ja: "もうっ、そんなに突ついたら怒るからね！" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/ema_10.ogg", text: { hk: "不過……我好像也看見下雨了，雖然只下了一陣子……", ja: "でも……ボクも雨が降ってるのは見た気がする。少しの間だったけど……。" } },
        { posture: "guide", category: "rain", audio: "/assets/audio/voice/ema_s2.ogg", text: { hk: "出門記得帶把傘呀。淋濕會感冒的。", ja: "出かけるときは傘を忘れないでね。" } }
      ],
      cold: [
        { posture: "pensive", category: "cold", audio: "/assets/audio/voice/ema_11.ogg", text: { hk: "真的在下雪呢……為甚麼只有這裏……", ja: "やっぱり雪が降ってる……ここだけどうして……。" } },
        { posture: "smile", category: "cold", audio: "/assets/audio/voice/ema_s1.ogg", text: { hk: "這麼冷的天氣，喝杯暖暖的東西再開始吧。", ja: "寒い日は、温かい飲み物でも飲みながらゆっくりやろう。" } }
      ],
      night: [
        { posture: "guide", category: "night", audio: "/assets/audio/voice/ema_12.ogg", text: { hk: "那是甚麼香草？自己摘香草來泡茶真厲害。", ja: "それってなんのハーブ？すごいよね、ハーブを摘んでお茶淹れられるなんて。" } },
        { posture: "smile", category: "night", audio: "/assets/audio/voice/ema_s2.ogg", text: { hk: "今天辛苦了。先歇一歇也沒關係的。", ja: "今日も一日おつかれさま。少し休んでもいいんだよ。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/ema_s1.ogg", text: { hk: "早安！今天也順順地走一小步就好。", ja: "おはよう！ 今日もひとつずつ進めていこうね。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/ema_s1.ogg", text: { hk: "天氣看起來好舒服！趁有空抽一張小卡吧。", ja: "なんだかいい天気だね！ 空いた時間に一枚引いてみよう。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/ema_s1.ogg", text: { hk: "今天好像很特別呢，一起好好過吧！", ja: "特別な日だね！ のんびり楽しもうね。" } }
      ]
    },
    doneLineIdx: 2,
    swapLineIdx: 1,
    captureLineIdx: 5
  },
  hiro: {
    id: "hiro",
    prisonerNo: "No. 659",
    name: { hk: "二階堂希羅", ja: "二階堂ヒロ" },
    shortName: { hk: "希羅", ja: "ヒロ" },
    sin: { hk: "正義的執行者", ja: "正義の執行者" },
    width: 486,
    height: 1040,
    avatar: "/assets/chars/hiro_avatar.webp",
    chibi: "/assets/chars/hiro_chibi.webp",
    postureUrl: makePostureUrl("hiro"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/hiro_01.ogg", text: { hk: "啊，你看，差不多要開始了。", ja: "ああほら、そろそろはじまる。" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/hiro_02.ogg", text: { hk: "太好了，還趕得切。另外，還有一件事想拜託你。", ja: "よかった、まだ間に合うな。もうひとつ、頼み事がある。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/hiro_03.ogg", text: { hk: "你不是在找東西嗎？那便得幫你找出來。", ja: "何をって、探し物があるんだろう？ならば見つけないと。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/hiro_04.ogg", text: { hk: "……謝謝。禮數應該要好好表達才對。", ja: "……ありがとう。礼は正しく伝えるべきだろうな。" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/hiro_05.ogg", text: { hk: "既然這樣，就由頭開始重新整理吧。", ja: "それなら、はじめから、やり直さないと。" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/hiro_06.ogg", text: { hk: "……沒甚麼。我們走吧。", ja: "……いや、なんでもない。行こう。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/hiro_07.ogg", text: { hk: "謝謝……幫大忙了。", ja: "ありがとう……助かる。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/hiro_04.ogg", text: { hk: "……謝謝。禮數應該要好好表達才對。", ja: "……ありがとう。礼は正しく伝えるべきだろうな。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/hiro_08.ogg", text: { hk: "嘩！？", ja: "うわっ！？" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/hiro_s3.ogg", text: { hk: "……喂，別突然靠得太近。", ja: "……っ、急に顔を近づけるな。" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/hiro_09.ogg", text: { hk: "……並不是甚麼都要發脾氣。只是問題還沒解決而已。", ja: "……なんでも怒るわけじゃない。ただ問題は解決していない。" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/hiro_s4.ogg", text: { hk: "夠了，再戳下去我可要算帳了。", ja: "いい加減にしろ。これ以上は容赦しないぞ。" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/hiro_10.ogg", text: { hk: "……中庭正在下雨。就算沾濕一點也能說得過去。", ja: "……中庭は雨が降っていた。君が多少濡れていようと、ごまかせるだろう。" } },
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/hiro_s2.ogg", text: { hk: "雨聲聽起來倒令人靜下心。不如趁現在做一件小事。", ja: "雨音は落ち着くな。今のうちに一つ片づけてしまおう。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/hiro_s2.ogg", text: { hk: "氣溫降了不少，記得穿暖一點才出門。", ja: "冷え込んできたな。出かけるなら上着を忘れるな。" } },
        { posture: "smile", category: "cold", audio: "/assets/audio/voice/hiro_s1.ogg", text: { hk: "冬夜適合安靜整理手邊的東西。我陪你看著。", ja: "冬の夜は静かに整えるのに向いている。見ていてやる。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/hiro_12.ogg", text: { hk: "該不會……一直都沒睡吧？", ja: "もしかして……寝てないのか？" } },
        { posture: "guide", category: "night", audio: "/assets/audio/voice/hiro_s2.ogg", text: { hk: "夜深了。做到這裏就好，早點休息吧。", ja: "もう遅い。今日はここまでにして休むといい。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/hiro_11.ogg", text: { hk: "早晨。", ja: "おはよう。" } },
        { posture: "guide", category: "morning", audio: "/assets/audio/voice/hiro_11.ogg", text: { hk: "早安。先定好今天最小的一步吧。", ja: "おはよう。まず今日いちばん小さな一歩から始めよう。" } }
      ],
      clear: [
        { posture: "default", category: "clear", audio: "/assets/audio/voice/hiro_s1.ogg", text: { hk: "天色不錯。抽出五分鐘先處理一件小事吧。", ja: "いい天気だ。五分だけでも一つ進めておこう。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/hiro_s1.ogg", text: { hk: "特別的日子，記得留一點空閒給自己。", ja: "特別な日だ。自分のための余白も残しておけ。" } }
      ]
    },
    doneLineIdx: 3,
    swapLineIdx: 2,
    captureLineIdx: 1
  },
  anan: {
    id: "anan",
    prisonerNo: "No. 660",
    name: { hk: "夏目安安", ja: "夏目アンアン" },
    shortName: { hk: "安安", ja: "アンアン" },
    sin: { hk: "謊言睡美人", ja: "嘘言《ソラゴト》の眠り姫" },
    width: 716,
    height: 1040,
    avatar: "/assets/chars/anan_avatar.webp",
    chibi: "/assets/chars/anan_chibi.webp",
    postureUrl: makePostureUrl("anan"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/anan_01.ogg", text: { hk: "跟吾輩一起，做更多開心的事吧。", ja: "わがはいと、楽しいことをたくさんしよう。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/anan_02.ogg", text: { hk: "……吾輩喜歡這幅畫。", ja: "……わがはいは、この絵、好きだ。" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/anan_03.ogg", text: { hk: "……吾輩喜歡寫小說。", ja: "……わがはいは、小説を書くのが好きだ。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/anan_04.ogg", text: { hk: "……還是笑著的時候比較好。", ja: "……笑っているノアの方がいい。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/anan_05.ogg", text: { hk: "……吾輩也想在天上飛啊。", ja: "……わがはいだって空を飛びたい。" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/anan_06.ogg", text: { hk: "吾輩已經累壞了……想睡覺……", ja: "わがはいはもうへとへとだ……。眠りたい……。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/anan_07.ogg", text: { hk: "哼哼。", ja: "ふふん。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/anan_02.ogg", text: { hk: "……吾輩覺得這樣也不壞。", ja: "……わがはいは、この絵、好きだ。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/anan_08.ogg", text: { hk: "呀唔！？", ja: "ひゃうっ！？" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/anan_08.ogg", text: { hk: "別、別突然打擾吾輩……", ja: "ひゃうっ！？" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/anan_09.ogg", text: { hk: "……閉嘴！", ja: "……黙れっ！" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/anan_09.ogg", text: { hk: "吾輩要睡午覺了，別吵。", ja: "……黙れっ！" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/anan_06.ogg", text: { hk: "雨天正適合待在屋裏寫故事。", ja: "わがはいはもうへとへとだ……。眠りたい……。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/anan_07.ogg", text: { hk: "天氣變涼了，捲進被子裏慢慢來吧。", ja: "ふふん。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/anan_06.ogg", text: { hk: "吾輩想睡覺了……你也早點歇著吧。", ja: "わがはいはもうへとへとだ……。眠りたい……。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/anan_01.ogg", text: { hk: "早啊，今天也挑一件輕鬆的事開始吧。", ja: "わがはいと、楽しいことをたくさんしよう。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/anan_10.ogg", text: { hk: "我們不是說好了再一起看電影嗎。", ja: "また一緒に映画を見ようと、約束したじゃないか。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/anan_07.ogg", text: { hk: "特別的日子，吾輩便賞臉陪你多待一會。", ja: "ふふん。" } }
      ]
    },
    doneLineIdx: 1,
    swapLineIdx: 2,
    captureLineIdx: 0
  },
  noah: {
    id: "noah",
    prisonerNo: "No. 661",
    name: { hk: "城崎諾亞", ja: "城ケ崎ノア" },
    shortName: { hk: "諾亞", ja: "ノア" },
    sin: { hk: "虛偽的藝術家", ja: "偽りの芸術家《アーティスト》" },
    width: 627,
    height: 1040,
    avatar: "/assets/chars/noah_avatar.webp",
    chibi: "/assets/chars/noah_chibi.webp",
    postureUrl: makePostureUrl("noah"),
    lines: [
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/noah_01.ogg", text: { hk: "哼哼哼～哼♪", ja: "ふんふふ～ん♪" } },
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/noah_02.ogg", text: { hk: "嗯，為了答謝大家，諾亞要加油完成這幅畫！", ja: "うん。お礼にみんなの喜んでくれる絵を頑張って完成させるね。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/noah_03.ogg", text: { hk: "你看，變乾淨了吧～！這樣可以嗎？", ja: "ほら、綺麗になったよ～！ これでいいかな？" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/noah_04.ogg", text: { hk: "那諾亞就開始畫下一幅啦。", ja: "じゃあ次の絵を描こうっと。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/noah_05.ogg", text: { hk: "但是畫畫很好玩的喔？", ja: "でもお絵描きしたら楽しいんだよ？" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/noah_06.ogg", text: { hk: "嗯……你稍微等一下喔。", ja: "んー……ちょっと待ってね。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/noah_10.ogg", text: { hk: "謝謝你，那個……", ja: "ありがとう、えっと……。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/noah_07.ogg", text: { hk: "哇～，好漂亮！！", ja: "わあ～、きれい！！" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/noah_08.ogg", text: { hk: "欸欸……！？", ja: "ええっ……！？" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/noah_08.ogg", text: { hk: "筆刷差點歪掉了啦！", ja: "ええっ……！？" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/noah_09.ogg", text: { hk: "不能在這裏畫畫嗎？", ja: "ここで描いちゃダメ？" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/noah_09.ogg", text: { hk: "唔，諾亞想繼續塗顏色嘛。", ja: "ここで描いちゃダメ？" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/noah_06.ogg", text: { hk: "雨滴打在窗上的顏色好特別喔。", ja: "んー……ちょっと待ってね。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/noah_01.ogg", text: { hk: "手冰冰的話，先畫個小太陽暖暖手♪", ja: "ふんふふ～ん♪" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/noah_06.ogg", text: { hk: "夜空是深藍色的，今天先收好顏料去休息吧。", ja: "んー……ちょっと待ってね。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/noah_01.ogg", text: { hk: "早安♪ 今天也要開心地塗滿一張小卡喔。", ja: "ふんふふ～ん♪" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/noah_07.ogg", text: { hk: "哇～，好漂亮的天氣！", ja: "わあ～、きれい！！" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/noah_07.ogg", text: { hk: "特別的日子，諾亞幫你畫滿亮晶晶的顏色！", ja: "わあ～、きれい！！" } }
      ]
    },
    doneLineIdx: 2,
    swapLineIdx: 3,
    captureLineIdx: 1
  },
  leia: {
    id: "leia",
    prisonerNo: "No. 662",
    name: { hk: "蓮見蕾雅", ja: "蓮見レイア" },
    shortName: { hk: "蕾雅", ja: "レイア" },
    sin: { hk: "舞台上的偶像", ja: "舞台上の偶像《アイドル》" },
    width: 466,
    height: 1040,
    avatar: "/assets/chars/leia_avatar.webp",
    chibi: "/assets/chars/leia_chibi.webp",
    postureUrl: makePostureUrl("leia"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/leia_01.ogg", text: { hk: "嗯……好吧。我叫蓮見蕾雅，請多指教。", ja: "ふうん……まあ、いいか。私の名前は蓮見レイアだよ。よろしく。" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/leia_02.ogg", text: { hk: "旁邊這個位置，我可以坐嗎？", ja: "隣、いいかい？" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/leia_03.ogg", text: { hk: "總之別慌張，冷靜地一步一步整理就好。", ja: "とにかく騒がず、落ち着いて説明を待とうじゃないか。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/leia_04.ogg", text: { hk: "太好了……謝謝你！", ja: "よかった……ありがとう！" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/leia_05.ogg", text: { hk: "謝謝你。", ja: "ありがとう。" } },
      { posture: "pensive", category: "idle", audio: "/assets/audio/voice/leia_06.ogg", text: { hk: "今天的時間差不多到了。大家晚安。", ja: "今日はこれで時間切れのようだ。みんなおやすみ。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/leia_04.ogg", text: { hk: "太好了……謝謝你！", ja: "よかった……ありがとう！" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/leia_10.ogg", text: { hk: "你這種很有責任感的地方，我覺得非常棒喔。", ja: "ヒロくんのそういう責任感が強いところ。私は素敵だと思うよ。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/leia_08.ogg", text: { hk: "欸？等一下，我沒聽說過要這樣做呀？", ja: "え？ ちょっと、そんなの聞いてないよ？" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/leia_07.ogg", text: { hk: "請等一下！", ja: "待ちたまえ！" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/leia_09.ogg", text: { hk: "鬧夠了沒？", ja: "もういいかい？" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/leia_03.ogg", text: { hk: "下雨時先靜下心來，把要做的事逐件列清楚吧。", ja: "とにかく騒がず、落ち着いて説明を待とうじゃないか。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/leia_02.ogg", text: { hk: "天冷了，坐近一點歇會兒也好。", ja: "隣、いいかい？" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/leia_06.ogg", text: { hk: "今天就到此為止吧。晚安。", ja: "今日はこれで時間切れのようだ。みんなおやすみ。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/leia_01.ogg", text: { hk: "早安，準備好開始今天的小舞台了嗎？", ja: "ふうん……まあ、いいか。私の名前は蓮見レイアだよ。よろしく。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/leia_10.ogg", text: { hk: "今天狀態看起來很不錯，我們繼續前進吧。", ja: "ヒロくんのそういう責任感が強いところ。私は素敵だと思うよ。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/leia_04.ogg", text: { hk: "特別的日子，謝謝你一直這麼認真地走著。", ja: "よかった……ありがとう！" } }
      ]
    },
    doneLineIdx: 3,
    swapLineIdx: 2,
    captureLineIdx: 4
  },
  miria: {
    id: "miria",
    prisonerNo: "No. 663",
    name: { hk: "佐伯米莉亞", ja: "佐伯ミリア" },
    shortName: { hk: "米莉亞", ja: "ミリア" },
    sin: { hk: "高中出道辣妹", ja: "高校デビューギャル" },
    width: 427,
    height: 1040,
    avatar: "/assets/chars/miria_avatar.webp",
    chibi: "/assets/chars/miria_chibi.webp",
    postureUrl: makePostureUrl("miria"),
    lines: [
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/miria_01.ogg", text: { hk: "不用放在心上啦。", ja: "気にしないでいいから。" } },
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/miria_02.ogg", text: { hk: "好，我會努力的……。", ja: "はい、頑張ります……。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/miria_03.ogg", text: { hk: "大叔我也會幫忙的，一起加油吧。", ja: "おじさんも手伝うから、２人で頑張ろうね。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/miria_04.ogg", text: { hk: "好咧，那就來看看吧。大叔我幫你解說喔。", ja: "よし、じゃあ見ようか。おじさんが解説してあげるよ。" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/miria_05.ogg", text: { hk: "雖然看電影也不錯，偶爾也能來這裏坐坐嗎？", ja: "娯楽室の映画もいいけど、ここにもたまに来てもいいかい？" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/miria_06.ogg", text: { hk: "你也睡不著嗎……？", ja: "エマちゃんも眠れないんだ……？" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/miria_07.ogg", text: { hk: "嗚嗚……謝謝你……。", ja: "うう……ありがとう……。不甲斐なくてごめんね……。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/miria_01.ogg", text: { hk: "不用這麼客氣啦，慢慢來就好。", ja: "気にしないでいいから。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/miria_08.ogg", text: { hk: "哇啊！", ja: "わぁっ！" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/miria_09.ogg", text: { hk: "哇、哇啊，請、請不要這樣……！", ja: "わ、わあっ、や、やめて……！" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/miria_10.ogg", text: { hk: "叫大叔也無所謂啦……", ja: "おじさんでいいよもう……。" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/miria_05.ogg", text: { hk: "下雨天待在室內看看電影也不錯呢。", ja: "娯楽室の映画もいいけど、ここにもたまに来てもいいかい？" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/miria_01.ogg", text: { hk: "天冷別著涼喔，放鬆一下也沒關係。", ja: "気にしないでいいから。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/miria_06.ogg", text: { hk: "睡不著的話，先陪你把小念頭記下來吧。", ja: "エマちゃんも眠れないんだ……？" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/miria_02.ogg", text: { hk: "早安，今天也一起慢慢來吧。", ja: "はい、頑張ります……。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/miria_04.ogg", text: { hk: "好，抽一張小卡看看吧！", ja: "よし、じゃあ見ようか。おじさんが解説してあげるよ。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/miria_03.ogg", text: { hk: "特別的日子，大叔我陪你一起開心度過。", ja: "おじさんも手伝うから、２人で頑張ろうね。" } }
      ]
    },
    doneLineIdx: 3,
    swapLineIdx: 2,
    captureLineIdx: 1
  },
  margo: {
    id: "margo",
    prisonerNo: "No. 664",
    name: { hk: "寶生瑪格", ja: "宝生マーゴ" },
    shortName: { hk: "瑪格", ja: "マーゴ" },
    sin: { hk: "深諳愛之人", ja: "愛を知る人" },
    width: 457,
    height: 1040,
    avatar: "/assets/chars/margo_avatar.webp",
    chibi: "/assets/chars/margo_chibi.webp",
    postureUrl: makePostureUrl("margo"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/margo_01.ogg", text: { hk: "嗯。聽見可愛的聲音，就來看看情況。", ja: "ええ。可愛いさえずりが聞こえたから、ちょっとのぞきにきたの。" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/margo_02.ogg", text: { hk: "沒關係喔，剛好手邊沒有想看的書，正閒著呢。", ja: "いいのよ。読める本も見当たらないし、暇してたところだったの。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/margo_03.ogg", text: { hk: "呵呵。怎麼樣？是很奇妙的文字對吧？", ja: "ふふ。 どう？ 不思議な文字でしょう？" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/margo_04.ogg", text: { hk: "嗯，有機會請務必來我房間作客。", ja: "ええ。ぜひ私のお部屋へ招待させてちょうだい。" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/margo_05.ogg", text: { hk: "我有個提議，可以聽我說一句嗎？", ja: "提案があるのだけれど、いいかしら。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/margo_06.ogg", text: { hk: "就是這本書喔。", ja: "この本よ。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/margo_07.ogg", text: { hk: "真可愛呢。", ja: "可愛いわね。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/margo_03.ogg", text: { hk: "呵呵，挺會撒嬌的呢。", ja: "ふふ。 どう？ 不思議な文字でしょう？" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/margo_08.ogg", text: { hk: "哎呀。", ja: "――あら。" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/margo_09.ogg", text: { hk: "可以不要再那樣做了嗎？", ja: "それはやめにしない？" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/margo_10.ogg", text: { hk: "真遺憾呢。", ja: "残念だわ。" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/margo_02.ogg", text: { hk: "雨天安靜地翻翻書，挺好的。", ja: "いいのよ。読める本も見当たらないし、暇してたところだったの。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/margo_04.ogg", text: { hk: "外面有些涼，進暖和的書齋休息吧。", ja: "ええ。ぜひ私のお部屋へ招待させてちょうだい。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/margo_05.ogg", text: { hk: "夜色漸深了，今晚早些安歇如何？", ja: "提案があるのだけれど、いいかしら。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/margo_01.ogg", text: { hk: "早安，今天也挑一張有趣的小卡吧。", ja: "ええ。可愛いさえずりが聞こえたから、ちょっとのぞきにきたの。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/margo_06.ogg", text: { hk: "晴朗的日子適合翻開新的一頁呢。", ja: "この本よ。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/margo_07.ogg", text: { hk: "特別的日子，記得對自己溫柔一點。", ja: "可愛いわね。" } }
      ]
    },
    doneLineIdx: 2,
    swapLineIdx: 4,
    captureLineIdx: 5
  },
  nanoka: {
    id: "nanoka",
    prisonerNo: "No. 665",
    name: { hk: "黑部奈乃香", ja: "黒部ナノカ" },
    shortName: { hk: "奈乃香", ja: "ナノカ" },
    sin: { hk: "來自過去的狙擊手", ja: "過去からの狙撃手《スナイパー》" },
    width: 436,
    height: 1040,
    avatar: "/assets/chars/nanoka_avatar.webp",
    chibi: "/assets/chars/nanoka_chibi.webp",
    postureUrl: makePostureUrl("nanoka"),
    lines: [
      { posture: "default", category: "idle", audio: "/assets/audio/voice/nanoka_01.ogg", text: { hk: "……黑部奈乃香。", ja: "……黒部ナノカ。" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/nanoka_02.ogg", text: { hk: "可以稍微打擾一下嗎？", ja: "ちょっといい？" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/nanoka_03.ogg", text: { hk: "……我啊，其實很喜歡做點心。", ja: "……私、お菓子を作るのが好きなの。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/nanoka_04.ogg", text: { hk: "……謝謝。你其實是個不錯的人呢。", ja: "……ありがとう。二階堂ヒロ、あなたは本当は良い人ね。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/nanoka_05.ogg", text: { hk: "我也坐這裏吃，可以嗎？", ja: "私もここで食べさせてもらう。いい？" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/nanoka_06.ogg", text: { hk: "等一下。", ja: "待って。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/nanoka_07.ogg", text: { hk: "……沒甚麼。", ja: "……別に。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/nanoka_04.ogg", text: { hk: "……謝謝。", ja: "……ありがとう。二階堂ヒロ、あなたは本当は良い人ね。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/nanoka_08.ogg", text: { hk: "啊……", ja: "あっ……。" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/nanoka_10.ogg", text: { hk: "！真的嗎？", ja: "！ 本当なの？" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/nanoka_09.ogg", text: { hk: "馬上還給我。", ja: "返して、今すぐ。" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/nanoka_06.ogg", text: { hk: "等雨勢小一點再出發也不遲。", ja: "待って。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/nanoka_03.ogg", text: { hk: "冷的話，烤一點暖暖的小點心如何。", ja: "……私、お菓子を作るのが好きなの。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/nanoka_06.ogg", text: { hk: "……別熬夜太晚。", ja: "待って。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/nanoka_02.ogg", text: { hk: "準備好了就開始第一步吧。", ja: "ちょっといい？" } }
      ],
      clear: [
        { posture: "default", category: "clear", audio: "/assets/audio/voice/nanoka_05.ogg", text: { hk: "今天天氣挺適合專心辦點小事。", ja: "私もここで食べさせてもらう。いい？" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/nanoka_03.ogg", text: { hk: "……這種日子，偶爾做些甜點慶祝也無妨。", ja: "……私、お菓子を作るのが好きなの。" } }
      ]
    },
    doneLineIdx: 3,
    swapLineIdx: 1,
    captureLineIdx: 2
  },
  alisa: {
    id: "alisa",
    prisonerNo: "No. 666",
    name: { hk: "紫藤愛麗莎", ja: "紫藤アリサ" },
    shortName: { hk: "愛麗莎", ja: "アリサ" },
    sin: { hk: "自罰中毒", ja: "自罰中毒" },
    width: 406,
    height: 1040,
    avatar: "/assets/chars/alisa_avatar.webp",
    chibi: "/assets/chars/alisa_chibi.webp",
    postureUrl: makePostureUrl("alisa"),
    lines: [
      { posture: "default", category: "idle", audio: "/assets/audio/voice/alisa_01.ogg", text: { hk: "好，差不多就這樣吧。", ja: "よし、こんなもんか。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/alisa_02.ogg", text: { hk: "不……我才應該跟你說聲謝謝。", ja: "いや……ウチの方こそ、ありがとな。" } },
      { posture: "pensive", category: "idle", audio: "/assets/audio/voice/alisa_03.ogg", text: { hk: "我很喜歡她的畫。", ja: "ウチはあいつの絵、好きだった。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/alisa_04.ogg", text: { hk: "跟花田裏的彩虹一樣吧。", ja: "花畑の虹と一緒だろ。" } },
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/alisa_05.ogg", text: { hk: "喂，沒事吧！？", ja: "おい大丈夫か！？" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/alisa_06.ogg", text: { hk: "……先說好，我沒打算刻意隱瞞。", ja: "……別に隠すつもりもねえ。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/alisa_02.ogg", text: { hk: "不……我才應該說謝謝啦。", ja: "いや……ウチの方こそ、ありがとな。" } },
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/alisa_07.ogg", text: { hk: "……非、非我不可嗎……！？", ja: "……ウ、ウチじゃなきゃ、ダメ……！？" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/alisa_08.ogg", text: { hk: "都、都在等我嗎……！？", ja: "ウ、ウチを待ってる……！？" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/alisa_09.ogg", text: { hk: "哼，誰知道呢。", ja: "ふん、どうだか。" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/alisa_10.ogg", text: { hk: "嘖……", ja: "チッ……。" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/alisa_06.ogg", text: { hk: "下雨天別勉強出門，先把手邊那件解決吧。", ja: "……別に隠すつもりもねえ。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/alisa_05.ogg", text: { hk: "這麼冷，多穿點別著涼了。", ja: "おい大丈夫か！？" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/alisa_01.ogg", text: { hk: "今天做到這裏差不多了，去休息吧。", ja: "よし、こんなもんか。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/alisa_01.ogg", text: { hk: "醒了就挑一件能做到的先幹掉。", ja: "よし、こんなもんか。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/alisa_04.ogg", text: { hk: "外面放晴了呢，跟彩虹一樣。", ja: "花畑の虹と一緒だろ。" } }
      ],
      festival: [
        { posture: "blush", category: "festival", audio: "/assets/audio/voice/alisa_02.ogg", text: { hk: "特別的日子，謝謝你一直在這裏。", ja: "いや……ウチの方こそ、ありがとな。" } }
      ]
    },
    doneLineIdx: 1,
    swapLineIdx: 0,
    captureLineIdx: 5
  },
  sherry: {
    id: "sherry",
    prisonerNo: "No. 667",
    name: { hk: "橘雪莉", ja: "橘シェリー" },
    shortName: { hk: "雪莉", ja: "シェリー" },
    sin: { hk: "毀滅偵探", ja: "破壊探偵《クラッシャー》" },
    width: 450,
    height: 1040,
    avatar: "/assets/chars/sherry_avatar.webp",
    chibi: "/assets/chars/sherry_chibi.webp",
    postureUrl: makePostureUrl("sherry"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/sherry_01.ogg", text: { hk: "呀，這裏簡直就是適合休息的地方呢！", ja: "おお、ここは正に憩いの場ですね！" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/sherry_02.ogg", text: { hk: "你不覺得有點安心嗎？", ja: "なんだか安心しません？" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/sherry_03.ogg", text: { hk: "不試試看，又怎會知道呢？", ja: "いえ、やってみないとわからないじゃないですか。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/sherry_04.ogg", text: { hk: "好厲害好厲害好厲害～！", ja: "すごいすごいすご～い！" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/sherry_05.ogg", text: { hk: "……那麼，我們重新整理一下目前的進度吧！", ja: "……では改めて、今の話の流れを整理しましょうか！" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/sherry_06.ogg", text: { hk: "時間有限，不如先四處看看吧！", ja: "時間も限られていますし、とりあえず見まわってみましょうか！" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/sherry_07.ogg", text: { hk: "哇啊！多謝你啦！", ja: "わあい！ ありがとうございます！" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/sherry_04.ogg", text: { hk: "好厲害好厲害好厲害～！", ja: "すごいすごいすご～い！" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/sherry_08.ogg", text: { hk: "哇呀！", ja: "わわっと！" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/sherry_s3.ogg", text: { hk: "哦哦，偵探的放大鏡差點飛出去了啦！", ja: "おおっと、虫眼鏡が飛ぶところでしたよ！" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/sherry_09.ogg", text: { hk: "我才不會做這麼漏洞百出的事呢！哼哼！", ja: "そんなバレバレな事しませんよ！ぷんぷん！" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/sherry_s4.ogg", text: { hk: "再戳下去，我就用放大鏡反過來調查你喔！", ja: "これ以上突ついたら、逆に取り調べちゃいますよ！" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/sherry_10.ogg", text: { hk: "因為那時候肯定有下雨嘛！", ja: "だって雨が降っていたのは確実なんです！" } },
        { posture: "thinking", category: "rain", audio: "/assets/audio/voice/sherry_s2.ogg", text: { hk: "下雨天最適合躲在書齋裏破解小謎題了！", ja: "雨の日は書斎で小さな謎解き日和ですね！" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/sherry_s2.ogg", text: { hk: "哇，外面好像冷冰冰的，先把手捂暖再動手吧！", ja: "外はひんやりしていますね。手を温めてから始めましょう！" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/sherry_11.ogg", text: { hk: "晚安。", ja: "おやすみなさい。" } },
        { posture: "smile", category: "night", audio: "/assets/audio/voice/sherry_12.ogg", text: { hk: "……辛苦你了。", ja: "……お疲れ様でした。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/sherry_s1.ogg", text: { hk: "早上好！今天的線索也準備好了嗎？", ja: "おはようございまーす！ 今日もいい発見がありますように！" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/sherry_s1.ogg", text: { hk: "晴朗的日子最適合四處探索，要不要先抽一張？", ja: "いいお天気ですね！ とりあえず一枚引いてみます？" } }
      ],
      festival: [
        { posture: "greet", category: "festival", audio: "/assets/audio/voice/sherry_s1.ogg", text: { hk: "節慶日耶！快把今天的心情記進足跡裏吧！", ja: "お祝い日ですね！ 今日のひとことも記録しておきましょう！" } }
      ]
    },
    doneLineIdx: 3,
    swapLineIdx: 2,
    captureLineIdx: 4
  },
  hanna: {
    id: "hanna",
    prisonerNo: "No. 668",
    name: { hk: "遠野漢娜", ja: "遠野ハンナ" },
    shortName: { hk: "漢娜", ja: "ハンナ" },
    sin: { hk: "空想千金", ja: "空想令嬢" },
    width: 670,
    height: 1040,
    avatar: "/assets/chars/hanna_avatar.webp",
    chibi: "/assets/chars/hanna_chibi.webp",
    postureUrl: makePostureUrl("hanna"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/hanna_01.ogg", text: { hk: "請問，我可以問一個問題嗎？", ja: "あの、ひとついいかしら？" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/hanna_02.ogg", text: { hk: "……知道了啦！做給你看就是了！", ja: "……わかりましたわよ！やればいいんでしょ、やれば！" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/hanna_03.ogg", text: { hk: "其實人家浮在半空的時間只有一分鐘左右啦。", ja: "わたくし、実は浮ける時間は１分程度ですの。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/hanna_04.ogg", text: { hk: "哼，看來你的品味還算不差嘛？", ja: "ふん、趣味は悪くないんじゃないかしら？" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/hanna_05.ogg", text: { hk: "喝涼的就好……真是活動了一下筋骨呢。", ja: "冷たいのでいいですわ……いい運動になりましたわ、まったく。" } },
      { posture: "pensive", category: "idle", audio: "/assets/audio/voice/hanna_06.ogg", text: { hk: "哎呀，已經打算回去了嗎？", ja: "あら、もう帰るんですの？" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/hanna_07.ogg", text: { hk: "欸、我、我嗎……？", ja: "えっ、わ、わたくし……？" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/hanna_04.ogg", text: { hk: "哼，算你有點眼光啦。", ja: "ふん、趣味は悪くないんじゃないかしら？" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/hanna_08.ogg", text: { hk: "甚麼……", ja: "なっ……。" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/hanna_09.ogg", text: { hk: "到底在搞甚麼呀──！！", ja: "もうなんなんですのー！！" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/hanna_10.ogg", text: { hk: "喂，你到底在做甚麼呀……？", ja: "ちょっと、何をしていますのあなた……？" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/hanna_06.ogg", text: { hk: "下雨天不適合出門散步呢，留在這裏吧。", ja: "あら、もう帰るんですの？" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/hanna_05.ogg", text: { hk: "天冷的時候動一動也會暖起來喔。", ja: "冷たいのでいいですわ……いい運動になりましたわ、まったく。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/hanna_06.ogg", text: { hk: "晚上了，大小姐我也要準備歇息了喔。", ja: "あら、もう帰るんですの？" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/hanna_01.ogg", text: { hk: "早安，今天也請好好安排日程。", ja: "あの、ひとついいかしら？" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/hanna_04.ogg", text: { hk: "天氣這麼好，偶爾優雅地進一小步吧。", ja: "ふん、趣味は悪くないんじゃないかしら？" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/hanna_04.ogg", text: { hk: "特別的日子，今天便特別讚許你一下吧！", ja: "ふん、趣味は悪くないんじゃないかしら？" } }
      ]
    },
    doneLineIdx: 3,
    swapLineIdx: 1,
    captureLineIdx: 0
  },
  coco: {
    id: "coco",
    prisonerNo: "No. 669",
    name: { hk: "澤渡可可", ja: "沢渡ココ" },
    shortName: { hk: "可可", ja: "ココ" },
    sin: { hk: "孤獨的實況主", ja: "孤独な配信者《ソロ・ストリーマー》" },
    width: 404,
    height: 1040,
    avatar: "/assets/chars/coco_avatar.webp",
    chibi: "/assets/chars/coco_chibi.webp",
    postureUrl: makePostureUrl("coco"),
    lines: [
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/coco_01.ogg", text: { hk: "哦，節奏挺不錯嘛！記得多多分享宣傳呀！", ja: "おっ、同接３！良いペースなんじゃね？ 拡散宣伝よろしくぅ！" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/coco_02.ogg", text: { hk: "不錯不錯！氣氛肯定會很熱鬧的！", ja: "いいじゃんいいじゃん！ 絶対盛り上がるから！" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/coco_03.ogg", text: { hk: "我正在確認昨天的直播回放呢。", ja: "昨日の配信アーカイブの確認。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/coco_04.ogg", text: { hk: "記得再來看喔～！", ja: "また見てね～！ 拡散宣伝よろしくぅ！" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/coco_05.ogg", text: { hk: "謝啦。", ja: "ありがとうエマっち。" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/coco_06.ogg", text: { hk: "……哼，那我就沒甚麼好抱怨的啦？", ja: "……ふん。それなら文句ありませんけどー？" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/coco_05.ogg", text: { hk: "謝、謝啦。", ja: "ありがとうエマっち。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/coco_07.ogg", text: { hk: "欸，嗯，喔～～", ja: "へえっ、ふぅ～ん、ほぉ～～。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/coco_08.ogg", text: { hk: "啊，糟糕……", ja: "あっ、やば……。" } },
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/coco_10.ogg", text: { hk: "……啊！！", ja: "……あっ！！" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/coco_09.ogg", text: { hk: "愛查甚麼隨便你們啦。", ja: "勝手に調査でもなんでもやってろっつーの。" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/coco_06.ogg", text: { hk: "……哼。", ja: "……ふん。それなら文句ありませんけどー？" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/coco_03.ogg", text: { hk: "下雨天最適合在家整理回放和清單啦。", ja: "昨日の配信アーカイブの確認。" } }
      ],
      cold: [
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/coco_07.ogg", text: { hk: "冷的話就先待在被窩旁邊慢慢處理一件小事。", ja: "へえっ、ふぅ～ん、ほぉ～～。" } }
      ],
      night: [
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/coco_04.ogg", text: { hk: "今天先下播啦，記得再來看喔～！", ja: "また見てね～！ 拡散宣伝よろしくぅ！" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/coco_01.ogg", text: { hk: "早啊，今日份的進度準備開跑囉！", ja: "おっ、同接３！良いペースなんじゃね？ 拡散宣伝よろしくぅ！" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/coco_02.ogg", text: { hk: "好天氣！現在抽一張肯定超順的！", ja: "いいじゃんいいじゃん！ 絶対盛り上がるから！" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/coco_02.ogg", text: { hk: "特別的日子就是要熱鬧一下啦！", ja: "いいじゃんいいじゃん！ 絶対盛り上がるから！" } }
      ]
    },
    doneLineIdx: 1,
    swapLineIdx: 2,
    captureLineIdx: 4
  },
  meruru: {
    id: "meruru",
    prisonerNo: "No. 670",
    name: { hk: "冰上梅露露", ja: "氷上メルル" },
    shortName: { hk: "梅露露", ja: "メルル" },
    sin: { hk: "膽怯的天使", ja: "怯える天使" },
    width: 418,
    height: 1040,
    avatar: "/assets/chars/meruru_avatar.webp",
    chibi: "/assets/chars/meruru_chibi.webp",
    postureUrl: makePostureUrl("meruru"),
    lines: [
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/meruru_01.ogg", text: { hk: "不、不要太勉強自己呀……？累了隨時都可以休息的。", ja: "む、無理はしないでくださいね……？疲れたらいつでも休んでください。" } },
      { posture: "smile", category: "idle", audio: "/assets/audio/voice/meruru_02.ogg", text: { hk: "請喝點熱茶吧。", ja: "みなさん、あたたかいお茶をどうぞ。" } },
      { posture: "guide", category: "idle", audio: "/assets/audio/voice/meruru_03.ogg", text: { hk: "要不要幫你沖一杯幫助安眠的花草茶……？", ja: "夜によく眠れるハーブティーを淹れましょうか……？" } },
      { posture: "thinking", category: "idle", audio: "/assets/audio/voice/meruru_04.ogg", text: { hk: "做法跟之前一樣，請你加油……！", ja: "やり方はこれまでと変わらないので、頑張ってください……！" } },
      { posture: "greet", category: "idle", audio: "/assets/audio/voice/meruru_05.ogg", text: { hk: "加、加油……！", ja: "ファ、ファイト……です！" } },
      { posture: "default", category: "idle", audio: "/assets/audio/voice/meruru_06.ogg", text: { hk: "時間……還有很多的。", ja: "時間は……まだあります。" } }
    ],
    reactionLines: {
      headpat: [
        { posture: "blush", category: "headpat", audio: "/assets/audio/voice/meruru_07.ogg", text: { hk: "……好開心。有你這一句……就足夠了……", ja: "……嬉しい。そのひと言で……十分です……。" } },
        { posture: "smile", category: "headpat", audio: "/assets/audio/voice/meruru_02.ogg", text: { hk: "請喝點熱茶吧。", ja: "みなさん、あたたかいお茶をどうぞ。" } }
      ],
      poke_surprised: [
        { posture: "surprised", category: "poke_surprised", audio: "/assets/audio/voice/meruru_08.ogg", text: { hk: "哇……是叫我嗎！？", ja: "わっ……私ですか！？" } },
        { posture: "blush", category: "poke_surprised", audio: "/assets/audio/voice/meruru_s3.ogg", text: { hk: "呀……突然碰過來的話，心跳會加快的……", ja: "ひゃっ……急にされると、びっくりします……" } }
      ],
      poke_angry: [
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/meruru_09.ogg", text: { hk: "不、不可以啦……！", ja: "だ、だめですぅ……！" } },
        { posture: "angry", category: "poke_angry", audio: "/assets/audio/voice/meruru_s4.ogg", text: { hk: "請、請不要再欺負我了……", ja: "そ、そんなに突つかないでください……" } }
      ],
      rain: [
        { posture: "pensive", category: "rain", audio: "/assets/audio/voice/meruru_10.ogg", text: { hk: "別說打雷，連一片雨雲也沒有呢……", ja: "雷どころか雨雲ひとつない空でした……。" } },
        { posture: "guide", category: "rain", audio: "/assets/audio/voice/meruru_s2.ogg", text: { hk: "下雨天空氣微涼，要小心別著涼喔。", ja: "雨の日は冷えますから、風邪をひかないでくださいね。" } }
      ],
      cold: [
        { posture: "smile", category: "cold", audio: "/assets/audio/voice/meruru_11.ogg", text: { hk: "請喝點熱茶吧。", ja: "みなさん、あたたかいお茶をどうぞ。" } },
        { posture: "guide", category: "cold", audio: "/assets/audio/voice/meruru_s1.ogg", text: { hk: "天氣真冷呢……要不要捧著熱杯子慢慢來？", ja: "寒いですね……温かいお茶を飲みながら少しずつ進めましょう。" } }
      ],
      night: [
        { posture: "guide", category: "night", audio: "/assets/audio/voice/meruru_12.ogg", text: { hk: "要不要幫你沖一杯幫助安眠的花草茶……？", ja: "夜によく眠れるハーブティーを淹れましょうか……？" } },
        { posture: "pensive", category: "night", audio: "/assets/audio/voice/meruru_s2.ogg", text: { hk: "已經很晚了呢，如果累了隨時停下來休息吧。", ja: "もう夜ですね。眠かったら無理せずおやすみください。" } }
      ],
      morning: [
        { posture: "greet", category: "morning", audio: "/assets/audio/voice/meruru_s1.ogg", text: { hk: "早、早安……今天也請溫柔地對待自己喔。", ja: "お、おはようございます……今日も無理のないペースでいきましょう。" } }
      ],
      clear: [
        { posture: "smile", category: "clear", audio: "/assets/audio/voice/meruru_s1.ogg", text: { hk: "陽光好柔和呢……希望你今天一切順利。", ja: "穏やかなお天気ですね……今日もいい一日になりますように。" } }
      ],
      festival: [
        { posture: "smile", category: "festival", audio: "/assets/audio/voice/meruru_s1.ogg", text: { hk: "特別的日子呢……我準備了熱茶陪你。", ja: "特別な日ですね……お茶を用意してお待ちしています。" } }
      ]
    },
    doneLineIdx: 4,
    swapLineIdx: 3,
    captureLineIdx: 1
  }
};

export const CHARACTER_ORDER: CharacterId[] = [
  "ema",
  "hiro",
  "anan",
  "noah",
  "leia",
  "miria",
  "margo",
  "nanoka",
  "alisa",
  "sherry",
  "hanna",
  "coco",
  "meruru"
];

export const ROOMS: RoomPack[] = [
  { id: "sakura_library", bg: "/assets/bgs/sakura_library.webp", name: { hk: "櫻花書齋", ja: "桜の図書室" }, particleRgb: "246, 224, 228" },
  { id: "warm_cabin", bg: "/assets/bgs/warm_cabin.webp", name: { hk: "暖燈木屋", ja: "灯りの木造部屋" }, particleRgb: "250, 220, 170" },
  { id: "moonlit_attic", bg: "/assets/bgs/moonlit_attic.webp", name: { hk: "星夜閣樓", ja: "月明かりの屋根裏" }, particleRgb: "228, 236, 250" },
  { id: "stained_cloister", bg: "/assets/bgs/stained_cloister.webp", name: { hk: "彩繪迴廊", ja: "ステンドグラス回廊" }, particleRgb: "242, 212, 222" },
  { id: "velvet_parlour", bg: "/assets/bgs/velvet_parlour.webp", name: { hk: "紅絨壁爐廳", ja: "深紅の暖炉間" }, particleRgb: "244, 198, 190" },
  { id: "chandelier_lounge", bg: "/assets/bgs/chandelier_lounge.webp", name: { hk: "放映娛樂室", ja: "映写の娯楽室" }, particleRgb: "248, 224, 186" },
  { id: "portrait_stairs", bg: "/assets/bgs/portrait_stairs.webp", name: { hk: "畫廊木梯", ja: "肖像画の階段" }, particleRgb: "242, 218, 184" },
  { id: "atelier_studio", bg: "/assets/bgs/atelier_studio.webp", name: { hk: "靜謐畫室", ja: "静かなアトリエ" }, particleRgb: "212, 228, 248" },
  { id: "fountain_courtyard", bg: "/assets/bgs/fountain_courtyard.webp", name: { hk: "噴泉中庭", ja: "噴水の中庭" }, particleRgb: "216, 242, 226" },
  { id: "manor_front", bg: "/assets/bgs/manor_front.webp", name: { hk: "古堡正門", ja: "洋館の正門" }, particleRgb: "224, 232, 248" },
  { id: "emerald_pond", bg: "/assets/bgs/emerald_pond.webp", name: { hk: "林間秘湖", ja: "森のほとり" }, particleRgb: "210, 242, 232" },
  { id: "rainbow_meadow", bg: "/assets/bgs/rainbow_meadow.webp", name: { hk: "虹彩花田", ja: "虹の花畑" }, particleRgb: "246, 232, 248" }
];

export const BGM_TRACKS: BgmTrackPack[] = [
  { id: "manor_box", url: "/assets/audio/bgm/manor_box.ogg", name: { hk: "古堡八音盒", ja: "洋館のオルゴール" } },
  { id: "sunny_parlour", url: "/assets/audio/bgm/sunny_parlour.ogg", name: { hk: "午後暖弦", ja: "午後の陽だまり" } },
  { id: "afternoon_tea", url: "/assets/audio/bgm/afternoon_tea.ogg", name: { hk: "茶會輕步", ja: "ティータイム" } },
  { id: "quiet_piano", url: "/assets/audio/bgm/quiet_piano.ogg", name: { hk: "書齋獨奏", ja: "静かなピアノ" } },
  { id: "starlit_guitar", url: "/assets/audio/bgm/starlit_guitar.ogg", name: { hk: "夜燈木結他", ja: "夜灯りのギター" } },
  { id: "moonlit_harp", url: "/assets/audio/bgm/moonlit_harp.ogg", name: { hk: "星夜豎琴", ja: "星夜のハープ" } }
];

export function resolveRoomBgm(roomId: RoomId): BgmTrackId {
  switch (roomId) {
    case "sakura_library":
    case "portrait_stairs":
      return "manor_box";
    case "warm_cabin":
    case "velvet_parlour":
      return "sunny_parlour";
    case "chandelier_lounge":
    case "fountain_courtyard":
    case "rainbow_meadow":
      return "afternoon_tea";
    case "atelier_studio":
    case "stained_cloister":
      return "quiet_piano";
    case "emerald_pond":
    case "manor_front":
      return "starlit_guitar";
    case "moonlit_attic":
      return "moonlit_harp";
  }
}

export function resolveBgmTrackId(
  selection: BgmSelection,
  roomId: RoomId,
  randomTrackId: BgmTrackId = BGM_TRACKS[0].id
): BgmTrackId {
  if (selection === "auto") return resolveRoomBgm(roomId);
  if (selection === "random") return randomTrackId;
  return selection;
}

export function resolveBgmUrl(
  selection: BgmSelection,
  roomId: RoomId,
  randomTrackId?: BgmTrackId
): string {
  const trackId = resolveBgmTrackId(selection, roomId, randomTrackId);
  return `/assets/audio/bgm/${trackId}.ogg`;
}
