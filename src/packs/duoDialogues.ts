import { DUO_SCENES } from "./duoScenes";
import type { CharacterId, DuoConversation, DuoTurn, LocalizedText, PostureId } from "./types";

export function pairKey(a: CharacterId, b: CharacterId): string {
  return [a, b].sort().join("+");
}

const PREFERRED_PARTNERS: Record<CharacterId, CharacterId> = {
  hiro: "anan",
  ema: "margo",
  anan: "noah",
  noah: "alisa",
  leia: "sherry",
  miria: "meruru",
  margo: "sherry",
  nanoka: "hiro",
  alisa: "noah",
  sherry: "margo",
  hanna: "leia",
  coco: "leia",
  meruru: "miria"
};

export function getPreferredPartner(id: CharacterId): CharacterId {
  return PREFERRED_PARTNERS[id] ?? (id === "hiro" ? "ema" : "hiro");
}

interface RoleLine {
  posture: Exclude<PostureId, "blink">;
  audio: string;
  text: LocalizedText;
}

interface CharChatRoleSet {
  invite: RoleLine;
  agree: RoleLine;
  encourage: RoleLine;
  checkIn: RoleLine;
  playful: RoleLine;
}

const CHAR_CHAT_ROLES: Record<CharacterId, CharChatRoleSet> = {
  ema: {
    invite: { posture: "thinking", audio: "/assets/audio/voice/ema_04.ogg", text: { hk: "這裏放了甚麼書呢？", ja: "どんな本が置いてあるのかな。" } },
    agree: { posture: "guide", audio: "/assets/audio/voice/ema_05.ogg", text: { hk: "嗯，這點小事完全沒關係的。", ja: "うん、それくらいぜんぜんいいよ。" } },
    encourage: { posture: "smile", audio: "/assets/audio/voice/ema_01.ogg", text: { hk: "不算甚麼大問題啦，沒事的！", ja: "大したことないよ、大丈夫！" } },
    checkIn: { posture: "greet", audio: "/assets/audio/voice/ema_02.ogg", text: { hk: "……嗯，明白了。我們來試試看吧……！", ja: "……うん。わかった。やってみよう……！" } },
    playful: { posture: "smile", audio: "/assets/audio/voice/ema_03.ogg", text: { hk: "嗯，完全沒問題！嘿咻！", ja: "うん、へーきへーき！ よいしょっと！" } }
  },
  hiro: {
    invite: { posture: "greet", audio: "/assets/audio/voice/hiro_01.ogg", text: { hk: "啊，你看，差不多要開始了。", ja: "ああほら、そろそろはじまる。" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/hiro_04.ogg", text: { hk: "……謝謝。禮數應該要好好表達才對。", ja: "……ありがとう。礼は正しく伝えるべきだろうな。" } },
    encourage: { posture: "guide", audio: "/assets/audio/voice/hiro_03.ogg", text: { hk: "你不是在找東西嗎？那便得幫你找出來。", ja: "何をって、探し物があるんだろう？ならば見つけないと。" } },
    checkIn: { posture: "pensive", audio: "/assets/audio/voice/hiro_12.ogg", text: { hk: "該不會……一直都沒睡吧？", ja: "もしかして……寝てないのか？" } },
    playful: { posture: "default", audio: "/assets/audio/voice/hiro_06.ogg", text: { hk: "……沒甚麼。我們走吧。", ja: "……いや、なんでもない。行こう。" } }
  },
  anan: {
    invite: { posture: "greet", audio: "/assets/audio/voice/anan_01.ogg", text: { hk: "跟吾輩一起，做更多開心的事吧。", ja: "わがはいと、楽しいことをたくさんしよう。" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/anan_02.ogg", text: { hk: "……吾輩喜歡這幅畫。", ja: "……わがはいは、この絵、好きだ。" } },
    encourage: { posture: "smile", audio: "/assets/audio/voice/anan_10.ogg", text: { hk: "我們不是說好了再一起看電影嗎。", ja: "また一緒に映画を見ようと、約束したじゃないか。" } },
    checkIn: { posture: "pensive", audio: "/assets/audio/voice/anan_06.ogg", text: { hk: "吾輩已經累壞了……想睡覺……", ja: "わがはいはもうへとへとだ……。眠りたい……。" } },
    playful: { posture: "blush", audio: "/assets/audio/voice/anan_07.ogg", text: { hk: "哼哼。", ja: "ふふん。" } }
  },
  noah: {
    invite: { posture: "guide", audio: "/assets/audio/voice/noah_05.ogg", text: { hk: "但是畫畫很好玩的喔？", ja: "でもお絵描きしたら楽しいんだよ？" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/noah_07.ogg", text: { hk: "哇～，好漂亮！！", ja: "わあ～、きれい！！" } },
    encourage: { posture: "greet", audio: "/assets/audio/voice/noah_02.ogg", text: { hk: "嗯，為了答謝大家，諾亞要加油完成這幅畫！", ja: "うん。お礼にみんなの喜んでくれる絵を頑張って完成させるね。" } },
    checkIn: { posture: "default", audio: "/assets/audio/voice/noah_06.ogg", text: { hk: "嗯……你稍微等一下喔。", ja: "んー……ちょっと待ってね。" } },
    playful: { posture: "smile", audio: "/assets/audio/voice/noah_01.ogg", text: { hk: "哼哼哼～哼♪", ja: "ふんふふ～ん♪" } }
  },
  leia: {
    invite: { posture: "default", audio: "/assets/audio/voice/leia_02.ogg", text: { hk: "旁邊這個位置，我可以坐嗎？", ja: "隣、いいかい？" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/leia_04.ogg", text: { hk: "太好了……謝謝你！", ja: "よかった……ありがとう！" } },
    encourage: { posture: "guide", audio: "/assets/audio/voice/dialogue/leia_promise.ogg", text: { hk: "沒事的。我一定會想出辦法。", ja: "大丈夫。私が必ず、なんとかしてみせる。" } },
    checkIn: { posture: "pensive", audio: "/assets/audio/voice/leia_06.ogg", text: { hk: "今天的時間差不多到了。大家晚安。", ja: "今日はこれで時間切れのようだ。みんなおやすみ。" } },
    playful: { posture: "smile", audio: "/assets/audio/voice/leia_05.ogg", text: { hk: "謝謝你。", ja: "ありがとう。" } }
  },
  miria: {
    invite: { posture: "smile", audio: "/assets/audio/voice/miria_04.ogg", text: { hk: "好咧，那就來看看吧。大叔我幫你解說喔。", ja: "よし、じゃあ見ようか。おじさんが解説してあげるよ。" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/miria_01.ogg", text: { hk: "不用放在心上啦。", ja: "気にしないでいいから。" } },
    encourage: { posture: "guide", audio: "/assets/audio/voice/miria_03.ogg", text: { hk: "大叔我也會幫忙的，一起加油吧。", ja: "おじさんも手伝うから、２人で頑張ろうね。" } },
    checkIn: { posture: "thinking", audio: "/assets/audio/voice/miria_05.ogg", text: { hk: "雖然看電影也不錯，偶爾也能來這裏坐坐嗎？", ja: "娯楽室の映画もいいけど、ここにもたまに来てもいいかい？" } },
    playful: { posture: "greet", audio: "/assets/audio/voice/miria_02.ogg", text: { hk: "好，我會努力的……。", ja: "はい、頑張ります……。" } }
  },
  margo: {
    invite: { posture: "thinking", audio: "/assets/audio/voice/margo_05.ogg", text: { hk: "我有個提議，可以聽我說一句嗎？", ja: "提案があるのだけれど、いいかしら。" } },
    agree: { posture: "default", audio: "/assets/audio/voice/margo_02.ogg", text: { hk: "沒關係喔，剛好手邊沒有想看的書，正閒著呢。", ja: "いいのよ。読める本も見当たらないし、暇してたところだったの。" } },
    encourage: { posture: "guide", audio: "/assets/audio/voice/margo_04.ogg", text: { hk: "嗯，有機會請務必來我房間作客。", ja: "ええ。ぜひ私のお部屋へ招待させてちょうだい。" } },
    checkIn: { posture: "greet", audio: "/assets/audio/voice/margo_01.ogg", text: { hk: "嗯。聽見可愛的聲音，就來看看情況。", ja: "ええ。可愛いさえずりが聞こえたから、ちょっとのぞきにきたの。" } },
    playful: { posture: "smile", audio: "/assets/audio/voice/margo_03.ogg", text: { hk: "呵呵。怎麼樣？是很奇妙的文字對吧？", ja: "ふふ。 どう？ 不思議な文字でしょう？" } }
  },
  nanoka: {
    invite: { posture: "thinking", audio: "/assets/audio/voice/nanoka_02.ogg", text: { hk: "可以稍微打擾一下嗎？", ja: "ちょっといい？" } },
    agree: { posture: "blush", audio: "/assets/audio/voice/nanoka_07.ogg", text: { hk: "……沒甚麼。", ja: "……別に。" } },
    encourage: { posture: "smile", audio: "/assets/audio/voice/nanoka_03.ogg", text: { hk: "……我啊，其實很喜歡做點心。", ja: "……私、お菓子を作るのが好きなの。" } },
    checkIn: { posture: "guide", audio: "/assets/audio/voice/nanoka_05.ogg", text: { hk: "我也坐這裏吃，可以嗎？", ja: "私もここで食べさせてもらう。いい？" } },
    playful: { posture: "thinking", audio: "/assets/audio/voice/nanoka_06.ogg", text: { hk: "等一下。", ja: "待って。" } }
  },
  alisa: {
    invite: { posture: "greet", audio: "/assets/audio/voice/alisa_05.ogg", text: { hk: "喂，沒事吧！？", ja: "おい大丈夫か！？" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/alisa_02.ogg", text: { hk: "不……我才應該跟你說聲謝謝。", ja: "いや……ウチの方こそ、ありがとな。" } },
    encourage: { posture: "guide", audio: "/assets/audio/voice/alisa_04.ogg", text: { hk: "跟花田裏的彩虹一樣吧。", ja: "花畑の虹と一緒だろ。" } },
    checkIn: { posture: "default", audio: "/assets/audio/voice/alisa_01.ogg", text: { hk: "好，差不多就這樣吧。", ja: "よし、こんなもんか。" } },
    playful: { posture: "thinking", audio: "/assets/audio/voice/alisa_06.ogg", text: { hk: "……先說好，我沒打算刻意隱瞞。", ja: "……別に隠すつもりもねえ。" } }
  },
  sherry: {
    invite: { posture: "greet", audio: "/assets/audio/voice/sherry_01.ogg", text: { hk: "呀，這裏簡直就是適合休息的地方呢！", ja: "おお、ここは正に憩いの場ですね！" } },
    agree: { posture: "guide", audio: "/assets/audio/voice/sherry_02.ogg", text: { hk: "你不覺得有點安心嗎？", ja: "なんだか安心しません？" } },
    encourage: { posture: "thinking", audio: "/assets/audio/voice/sherry_05.ogg", text: { hk: "……那麼，我們重新整理一下目前的進度吧！", ja: "……では改めて、今の話の流れを整理しましょうか！" } },
    checkIn: { posture: "default", audio: "/assets/audio/voice/sherry_06.ogg", text: { hk: "時間有限，不如先四處看看吧！", ja: "時間も限られていますし、とりあえず見まわってみましょうか！" } },
    playful: { posture: "smile", audio: "/assets/audio/voice/sherry_04.ogg", text: { hk: "好厲害好厲害好厲害～！", ja: "すごいすごいすご～い！" } }
  },
  hanna: {
    invite: { posture: "greet", audio: "/assets/audio/voice/hanna_01.ogg", text: { hk: "請問，我可以問一個問題嗎？", ja: "あの、ひとついいかしら？" } },
    agree: { posture: "smile", audio: "/assets/audio/voice/hanna_04.ogg", text: { hk: "哼，看來你的品味還算不差嘛？", ja: "ふん、趣味は悪くないんじゃないかしら？" } },
    encourage: { posture: "default", audio: "/assets/audio/voice/hanna_02.ogg", text: { hk: "……知道了啦！做給你看就是了！", ja: "……わかりましたわよ！やればいいんでしょ、やれば！" } },
    checkIn: { posture: "pensive", audio: "/assets/audio/voice/hanna_06.ogg", text: { hk: "哎呀，已經打算回去了嗎？", ja: "あら、もう帰るんですの？" } },
    playful: { posture: "thinking", audio: "/assets/audio/voice/hanna_03.ogg", text: { hk: "其實人家浮在半空的時間只有一分鐘左右啦。", ja: "わたくし、実は浮ける時間は１分程度ですの。" } }
  },
  coco: {
    invite: { posture: "smile", audio: "/assets/audio/voice/coco_02.ogg", text: { hk: "不錯不錯！氣氛肯定會很熱鬧的！", ja: "いいじゃんいいじゃん！ 絶対盛り上がるから！" } },
    agree: { posture: "default", audio: "/assets/audio/voice/coco_06.ogg", text: { hk: "……哼，那我就沒甚麼好抱怨的啦？", ja: "……ふん。それなら文句ありませんけどー？" } },
    encourage: { posture: "smile", audio: "/assets/audio/voice/dialogue/coco_comeback.ogg", text: { hk: "記得再來看喔～！", ja: "また見てね～！" } },
    checkIn: { posture: "thinking", audio: "/assets/audio/voice/coco_03.ogg", text: { hk: "我正在確認昨天的直播回放呢。", ja: "昨日の配信アーカイブの確認。" } },
    playful: { posture: "smile", audio: "/assets/audio/voice/coco_07.ogg", text: { hk: "欸，嗯，喔～～", ja: "へえっ、ふぅ～ん、ほぉ～～。" } }
  },
  meruru: {
    invite: { posture: "smile", audio: "/assets/audio/voice/meruru_02.ogg", text: { hk: "請喝點熱茶吧。", ja: "みなさん、あたたかいお茶をどうぞ。" } },
    agree: { posture: "greet", audio: "/assets/audio/voice/meruru_05.ogg", text: { hk: "加、加油……！", ja: "ファ、ファイト……です！" } },
    encourage: { posture: "guide", audio: "/assets/audio/voice/meruru_01.ogg", text: { hk: "不、不要太勉強自己呀……？累了隨時都可以休息的。", ja: "む、無理はしないでくださいね……？疲れたらいつでも休んでください。" } },
    checkIn: { posture: "guide", audio: "/assets/audio/voice/meruru_03.ogg", text: { hk: "要不要幫你沖一杯幫助安眠的花草茶……？", ja: "夜によく眠れるハーブティーを淹れましょうか……？" } },
    playful: { posture: "default", audio: "/assets/audio/voice/meruru_06.ogg", text: { hk: "時間……還有很多的。", ja: "時間は……まだあります。" } }
  }
};

function roleTurn(speaker: CharacterId, role: keyof CharChatRoleSet): DuoTurn {
  const r = CHAR_CHAT_ROLES[speaker][role];
  return { speaker, posture: r.posture, audio: r.audio, text: r.text };
}

export const CANONICAL_DUO_CONVERSATIONS: DuoConversation[] = [
  {
    id: "sherry_margo_tarot",
    pair: ["sherry", "margo"],
    turns: [
      { speaker: "sherry", posture: "smile", audio: "/assets/audio/voice/duo/d_sherry_01.ogg", text: { hk: "這是塔羅牌，對嗎？", ja: "これってタロットカードですよね？" } },
      { speaker: "margo", posture: "smile", audio: "/assets/audio/voice/duo/d_margo_01.ogg", text: { hk: "嗯，放在娛樂室裏我就拿過來了。我本來就很喜歡塔羅牌喔。", ja: "ええ。娯楽室に置いてあったからもらったの。もともと好きだったのよ。" } },
      roleTurn("sherry", "playful"),
      { speaker: "margo", posture: "guide", audio: "/assets/audio/voice/duo/d_margo_02.ogg", text: { hk: "要不要我也幫你們占卜一下呢？", ja: "あなたたちのことも、占ってさしあげましょうか？" } }
    ]
  },
  {
    id: "hiro_anan_pen",
    pair: ["hiro", "anan"],
    turns: [
      { speaker: "hiro", posture: "guide", audio: "/assets/audio/voice/duo/d_hiro_01.ogg", text: { hk: "你的筆就由我來找，暫時先用這支吧。", ja: "君のペンは私の方で探すから、とりあえずはこれを使うといい。" } },
      { speaker: "anan", posture: "blush", audio: "/assets/audio/voice/duo/d_anan_01.ogg", text: { hk: "麻……麻煩你了……", ja: "す……すまない……。" } },
      { speaker: "hiro", posture: "smile", audio: "/assets/audio/voice/duo/d_hiro_02.ogg", text: { hk: "你看，找到你的筆了。這樣就可以集中精神吧。", ja: "ほら、君のペンが見つかった。これで集中できるだろう。" } },
      { speaker: "anan", posture: "default", audio: "/assets/audio/voice/duo/d_anan_02.ogg", text: { hk: "……是啊。", ja: "……そうだな。" } }
    ]
  },
  {
    id: "leia_hiro_manners",
    pair: ["leia", "hiro"],
    turns: [
      { speaker: "leia", posture: "surprised", audio: "/assets/audio/voice/duo/d_leia_01.ogg", text: { hk: "唔……這味道真夠嗆的。你竟然能面不改色地吃下去。", ja: "うっ……ずいぶんな味だな、これは。キミ、よく平気で食べられるね。" } },
      { speaker: "hiro", posture: "thinking", audio: "/assets/audio/voice/duo/d_hiro_03.ogg", text: { hk: "無論味道多糟，都不應該表露在臉上，這樣有失禮數。", ja: "どんなに酷い味でも顔に出すのは失礼だ。" } },
      { speaker: "leia", posture: "smile", audio: "/assets/audio/voice/duo/d_leia_02.ogg", text: { hk: "啊，說得也是呢。抱歉。", ja: "あ、ああ、そうだよね。すまない。" } }
    ]
  },
  {
    id: "hiro_hanna_prefect",
    pair: ["hiro", "hanna"],
    turns: [
      { speaker: "hiro", posture: "default", audio: "/assets/audio/voice/duo/d_hiro_04.ogg", text: { hk: "你們在做甚麼？", ja: "何をしている。" } },
      { speaker: "hanna", posture: "angry", audio: "/assets/audio/voice/duo/d_hanna_01.ogg", text: { hk: "風紀委員大駕光臨了哇……", ja: "出ましたわね。風紀委員……。" } },
      { speaker: "hiro", posture: "thinking", audio: "/assets/audio/voice/duo/d_hiro_05.ogg", text: { hk: "我可不是風紀委員。", ja: "風紀委員ではないが？" } }
    ]
  },
  {
    id: "hiro_sherry_intro",
    pair: ["hiro", "sherry"],
    turns: [
      { speaker: "hiro", posture: "guide", audio: "/assets/audio/voice/duo/d_hiro_06.ogg", text: { hk: "是嘛，那就下一位！", ja: "そう。じゃあ次の子！" } },
      { speaker: "sherry", posture: "surprised", audio: "/assets/audio/voice/duo/d_sherry_02.ogg", text: { hk: "欸～不跟我開開玩笑嗎？", ja: "あれ～、いじってくれないんですか？" } },
      { speaker: "hiro", posture: "default", audio: "/assets/audio/voice/duo/d_hiro_07.ogg", text: { hk: "對你沒興趣。還有誰沒自我介紹？", ja: "君に興味がない。で、他に紹介していない子は誰だ？" } }
    ]
  },
  {
    id: "coco_hiro_intro",
    pair: ["coco", "hiro"],
    turns: [
      { speaker: "coco", posture: "blush", audio: "/assets/audio/voice/duo/d_coco_01.ogg", text: { hk: "我、我叫澤渡可可。", ja: "あ、あてぃしの名前は沢渡ココ、です。" } },
      { speaker: "hiro", posture: "default", audio: "/assets/audio/voice/duo/d_hiro_08.ogg", text: { hk: "謝謝你的介紹。", ja: "紹介ありがとう。" } },
      roleTurn("coco", "agree"),
      roleTurn("hiro", "playful")
    ]
  },
  {
    id: "miria_hiro_intro",
    pair: ["miria", "hiro"],
    turns: [
      { speaker: "miria", posture: "surprised", audio: "/assets/audio/voice/duo/d_miria_01.ogg", text: { hk: "好可怕！大、大叔我的心快要撐不住了……", ja: "怖い！ お、おじさん、もう心が折れそうなんだけど……。" } },
      { speaker: "hiro", posture: "thinking", audio: "/assets/audio/voice/duo/d_hiro_09.ogg", text: { hk: "大叔？總之先報上你的名字吧。", ja: "おじさん？ いいから君の名前を名乗ってくれないか。" } },
      { speaker: "miria", posture: "pensive", audio: "/assets/audio/voice/duo/d_miria_02.ogg", text: { hk: "我叫佐伯米莉亞……", ja: "佐伯ミリア、です……。" } }
    ]
  },
  {
    id: "nanoka_hiro_intro",
    pair: ["nanoka", "hiro"],
    turns: [
      { speaker: "nanoka", posture: "default", audio: "/assets/audio/voice/duo/d_nanoka_01.ogg", text: { hk: "……黑部奈乃香。", ja: "……黒部ナノカ。" } },
      { speaker: "hiro", posture: "default", audio: "/assets/audio/voice/duo/d_hiro_10.ogg", text: { hk: "我的名字是二階堂希羅。", ja: "私の名前は二階堂ヒロだ。" } },
      roleTurn("nanoka", "agree"),
      roleTurn("hiro", "agree")
    ]
  },
  {
    id: "hiro_noah_paint",
    pair: ["hiro", "noah"],
    turns: [
      { speaker: "hiro", posture: "angry", audio: "/assets/audio/voice/duo/d_hiro_11.ogg", text: { hk: "把它擦乾淨！立刻！", ja: "消すんだ！ 今すぐ！" } },
      { speaker: "noah", posture: "surprised", audio: "/assets/audio/voice/duo/d_noah_01.ogg", text: { hk: "欸～為甚麼呀？諾亞只是在畫畫而已喔？", ja: "えー、なんでかな？だってのあ、お絵描きしてるだけだよ？" } },
      roleTurn("hiro", "playful"),
      roleTurn("noah", "checkIn")
    ]
  },
  {
    id: "hiro_meruru_intro",
    pair: ["hiro", "meruru"],
    turns: [
      { speaker: "hiro", posture: "guide", audio: "/assets/audio/voice/duo/d_hiro_12.ogg", text: { hk: "剛才報過名字了，我並不是甚麼大人物。好，下一位！", ja: "先ほど名乗ったとおりだ。別に何者でもない。はい、次、そこの！" } },
      { speaker: "meruru", posture: "surprised", audio: "/assets/audio/voice/duo/d_meruru_01.ogg", text: { hk: "呀！我、我叫冰上梅露露……", ja: "ひぃっ！ひ、氷上メルル、です……っ" } },
      { speaker: "hiro", posture: "greet", audio: "/assets/audio/voice/duo/d_hiro_13.ogg", text: { hk: "下一位！", ja: "次ぃ！" } }
    ]
  },
  {
    id: "ema_margo_books",
    pair: ["ema", "margo"],
    turns: [
      { speaker: "ema", posture: "greet", audio: "/assets/audio/voice/duo/d_ema_01.ogg", text: { hk: "你是瑪格……對吧。原來你在這裏呀。", ja: "マーゴちゃん……だよね。いたんだ。" } },
      { speaker: "margo", posture: "smile", audio: "/assets/audio/voice/duo/d_margo_03.ogg", text: { hk: "嗯，聽見可愛的聲音，就過來看看情況呢。", ja: "ええ。可愛いさえずりが聞こえたから、ちょっとのぞきにきたの。" } },
      { speaker: "ema", posture: "blush", audio: "/assets/audio/voice/duo/d_ema_02.ogg", text: { hk: "不、不好意思吵到你了。", ja: "う、うるさくしてごめん。" } },
      { speaker: "margo", posture: "default", audio: "/assets/audio/voice/duo/d_margo_04.ogg", text: { hk: "沒關係喔，剛好沒找到想看的書，正閒著呢。", ja: "いいのよ。読める本も見当たらないし、暇してたところだったの。" } }
    ]
  },
  {
    id: "sherry_ema_notice",
    pair: ["sherry", "ema"],
    turns: [
      { speaker: "sherry", posture: "greet", audio: "/assets/audio/voice/duo/d_sherry_03.ogg", text: { hk: "啊，對，我也想到了！難道你是名人嗎！？", ja: "あっ、それ、私も思いました！有名人の方でしょうか！？" } },
      { speaker: "ema", posture: "thinking", audio: "/assets/audio/voice/duo/d_ema_03.ogg", text: { hk: "經你這麼一說……我好像也見過呢。", ja: "言われてみれば……ボクも見たような。" } },
      roleTurn("sherry", "playful")
    ]
  },
  {
    id: "ema_noah_drawing",
    pair: ["ema", "noah"],
    turns: [
      { speaker: "ema", posture: "thinking", audio: "/assets/audio/voice/duo/d_ema_04.ogg", text: { hk: "你現在在畫甚麼呢？", ja: "お絵描きって、何を描いてるのかな。" } },
      { speaker: "noah", posture: "default", audio: "/assets/audio/voice/duo/d_noah_02.ogg", text: { hk: "嗯……稍微等我一下喔。", ja: "んー……ちょっと待ってね。" } },
      roleTurn("ema", "agree"),
      roleTurn("noah", "encourage")
    ]
  },
  {
    id: "ema_hanna_talk",
    pair: ["ema", "hanna"],
    turns: [
      { speaker: "ema", posture: "thinking", audio: "/assets/audio/voice/duo/d_ema_05.ogg", text: { hk: "我會不會是誤打誤撞來到這裏的呀？", ja: "ボク、間違えてここに連れてこられたんじゃないかな？" } },
      { speaker: "hanna", posture: "guide", audio: "/assets/audio/voice/duo/d_hanna_02.ogg", text: { hk: "確實有這種可能呢，畢竟也說不清究竟是甚麼時候安排的。", ja: "可能性はありますわね。検査なんて、いつされたのかもわからないですし。" } },
      roleTurn("ema", "encourage")
    ]
  },
  {
    id: "ema_coco_stream",
    pair: ["ema", "coco"],
    turns: [
      { speaker: "ema", posture: "thinking", audio: "/assets/audio/voice/duo/d_ema_06.ogg", text: { hk: "明明在直播裏滔滔不絕聊自己的事……？", ja: "配信で自分語りはするのに……？" } },
      { speaker: "coco", posture: "angry", audio: "/assets/audio/voice/duo/d_coco_02.ogg", text: { hk: "那是兩碼事啦！啊真是煩人──！", ja: "それとこれとは別なんだって。あーもーうっさいなああ！" } },
      roleTurn("ema", "agree"),
      roleTurn("coco", "agree")
    ]
  },
  {
    id: "ema_meruru_care",
    pair: ["ema", "meruru"],
    turns: [
      { speaker: "ema", posture: "default", audio: "/assets/audio/voice/duo/d_ema_07.ogg", text: { hk: "欸、呃，有甚麼事嗎？", ja: "え、えーと、なんだろう？" } },
      { speaker: "meruru", posture: "surprised", audio: "/assets/audio/voice/duo/d_meruru_02.ogg", text: { hk: "你、你好像擦傷了……", ja: "怪我、しちゃってます……っ" } },
      roleTurn("ema", "encourage"),
      roleTurn("meruru", "encourage")
    ]
  },
  {
    id: "leia_ema_hiro",
    pair: ["leia", "ema"],
    turns: [
      { speaker: "leia", posture: "thinking", audio: "/assets/audio/voice/duo/d_leia_03.ogg", text: { hk: "不過在我看來，你們的氣氛好像不太一樣？", ja: "しかし、仲が良さそうには見えなかったけれど？" } },
      { speaker: "ema", posture: "guide", audio: "/assets/audio/voice/duo/d_ema_08.ogg", text: { hk: "因為希羅……希羅一直是個很正直的人。", ja: "ヒロちゃんは……っヒロちゃんは正しい子だから……。" } },
      roleTurn("leia", "agree")
    ]
  },
  {
    id: "noah_anan_broccoli",
    pair: ["noah", "anan"],
    turns: [
      { speaker: "noah", posture: "smile", audio: "/assets/audio/voice/duo/d_noah_03.ogg", text: { hk: "安安，這個黑黑的像西蘭花一樣的東西你吃嗎？", ja: "アンアンちゃん、この真っ黒なブロッコリーみたいの食べる？" } },
      { speaker: "anan", posture: "default", audio: "/assets/audio/voice/duo/d_anan_03.ogg", text: { hk: "不吃。既然不想吃幹嘛還夾過來。", ja: "いらん。食べたくないなら何故取ってきた。" } },
      { speaker: "noah", posture: "blush", audio: "/assets/audio/voice/duo/d_noah_04.ogg", text: { hk: "因為它長得很有趣嘛……嗚，不知道能不能剩下來呢。", ja: "見た目が面白かったから……うぅ、残しちゃっていいかなぁ。" } }
    ]
  },
  {
    id: "miria_anan_movie",
    pair: ["miria", "anan"],
    turns: [
      { speaker: "miria", posture: "smile", audio: "/assets/audio/voice/duo/d_miria_03.ogg", text: { hk: "安安，一直躺著很無聊吧？要不要跟大叔我去看場電影？", ja: "アンアンちゃん、寝てばかりで暇だろう？おじさんと映画を見にいかないかい？" } },
      { speaker: "anan", posture: "greet", audio: "/assets/audio/voice/duo/d_anan_04.ogg", text: { hk: "…………去。", ja: "…………いく。" } },
      roleTurn("miria", "invite")
    ]
  },
  {
    id: "anan_alisa_story",
    pair: ["anan", "alisa"],
    turns: [
      { speaker: "anan", posture: "pensive", audio: "/assets/audio/voice/duo/d_anan_05.ogg", text: { hk: "吾輩寫不出來，希羅察覺到之後就陪吾輩在圖書室一起寫……", ja: "うまく書けなくて、察したヒロが、図書室で一緒に作業してくれて……。" } },
      { speaker: "alisa", posture: "smile", audio: "/assets/audio/voice/duo/d_alisa_01.ogg", text: { hk: "但故事不都是你想出來的嗎？那當然也算你一份啦。", ja: "でもおめえが考えた物語なんだろ？それならやってないわけじゃねえよ。" } },
      roleTurn("anan", "playful")
    ]
  },
  {
    id: "noah_alisa_pretty",
    pair: ["noah", "alisa"],
    turns: [
      { speaker: "noah", posture: "smile", audio: "/assets/audio/voice/duo/d_noah_05.ogg", text: { hk: "哇～好漂亮！！", ja: "わあ～、きれい！！" } },
      { speaker: "alisa", posture: "blush", audio: "/assets/audio/voice/duo/d_alisa_02.ogg", text: { hk: "哪、哪有漂亮啦！", ja: "き、綺麗なもんかよ！" } },
      { speaker: "noah", posture: "greet", audio: "/assets/audio/voice/duo/d_noah_06.ogg", text: { hk: "真的超級漂亮呀？愛麗莎真厲害呢。", ja: "えーすっごくきれいだよ？アリサちゃんってすごいねぇ。" } },
      { speaker: "alisa", posture: "thinking", audio: "/assets/audio/voice/duo/d_alisa_03.ogg", text: { hk: "跟妳講話節奏都被打亂了……", ja: "おめえ調子狂うな……。" } }
    ]
  },
  {
    id: "meruru_alisa_kind",
    pair: ["meruru", "alisa"],
    turns: [
      { speaker: "meruru", posture: "pensive", audio: "/assets/audio/voice/duo/d_meruru_03.ogg", text: { hk: "我這麼膽小，能做到的只有這種小事，對不起。", ja: "臆病で、こんなことしかできなくて、ごめんなさい。" } },
      { speaker: "alisa", posture: "guide", audio: "/assets/audio/voice/duo/d_alisa_04.ogg", text: { hk: "……你幹嘛道歉啊。你一直都在為了別人拼盡全力吧。", ja: "……なんで氷上が謝るんだよ。おめえはいつも誰かのために一生懸命だろうが。" } },
      roleTurn("meruru", "agree")
    ]
  },
  {
    id: "alisa_hanna_agree",
    pair: ["alisa", "hanna"],
    turns: [
      { speaker: "alisa", posture: "thinking", audio: "/assets/audio/voice/duo/d_alisa_05.ogg", text: { hk: "那隻鳥看起來可沒那麼講義氣呢。", ja: "あの鳥、そんな殊勝なやつには見えねえけどな。" } },
      { speaker: "hanna", posture: "default", audio: "/assets/audio/voice/duo/d_hanna_03.ogg", text: { hk: "我也同感呢。", ja: "わたくしも同感ですわ。" } },
      roleTurn("alisa", "checkIn")
    ]
  },
  {
    id: "alisa_coco_banter",
    pair: ["alisa", "coco"],
    turns: [
      { speaker: "alisa", posture: "default", audio: "/assets/audio/voice/duo/d_alisa_06.ogg", text: { hk: "……懶得陪你們鬧。", ja: "……付き合ってらんねえ。" } },
      { speaker: "coco", posture: "angry", audio: "/assets/audio/voice/duo/d_coco_03.ogg", text: { hk: "我也算了……說真的，現在哪有閒情演戲啊。", ja: "あてぃしも……てか、劇て。んなことしてる場合じゃないっつーの。" } },
      roleTurn("alisa", "checkIn")
    ]
  },
  {
    id: "sherry_leia_tease",
    pair: ["sherry", "leia"],
    turns: [
      { speaker: "sherry", posture: "surprised", audio: "/assets/audio/voice/duo/d_sherry_04.ogg", text: { hk: "你剛才是不是悄悄吐槽我了？", ja: "私のことさりげなくディスってません？" } },
      { speaker: "leia", posture: "default", audio: "/assets/audio/voice/duo/d_leia_04.ogg", text: { hk: "哪有這回事，只是希望你能稍為安靜一點罷了。", ja: "そんなことはないさ。少し黙っててほしいとは思うけれど。" } },
      { speaker: "sherry", posture: "smile", audio: "/assets/audio/voice/duo/d_sherry_05.ogg", text: { hk: "欸嘿☆我知道啦～", ja: "てへっ☆ りょーかいしましたー。" } }
    ]
  },
  {
    id: "hanna_leia_speech",
    pair: ["hanna", "leia"],
    turns: [
      { speaker: "hanna", posture: "blush", audio: "/assets/audio/voice/duo/d_hanna_04.ogg", text: { hk: "我、我才沒有在意呢……", ja: "きっ、気にしてないし……っ" } },
      { speaker: "leia", posture: "thinking", audio: "/assets/audio/voice/duo/d_leia_05.ogg", text: { hk: "你這種說話語氣，是父母教你的嗎？", ja: "その話し方は、ご両親に教わったのかい？" } },
      { speaker: "hanna", posture: "angry", audio: "/assets/audio/voice/duo/d_hanna_05.ogg", text: { hk: "別再吐槽了啦！別管我──！就是這樣！！", ja: "もう突っ込まないでいいから！ほっとけ～～っ！！ ですわ！！" } }
    ]
  },
  {
    id: "coco_leia_collab",
    pair: ["coco", "leia"],
    turns: [
      { speaker: "coco", posture: "greet", audio: "/assets/audio/voice/duo/d_coco_04.ogg", text: { hk: "今天竟然請到知名藝人蓮見蕾雅一起聯動直播～", ja: "今日はなんと！ あの！芸能人、蓮見レイアとのコラボ実現回だよ～！" } },
      { speaker: "leia", posture: "smile", audio: "/assets/audio/voice/duo/d_leia_06.ogg", text: { hk: "哈哈，你今天興致真高呢。", ja: "はは、ずいぶんテンションが高いんだね。" } },
      roleTurn("coco", "invite")
    ]
  },
  {
    id: "leia_noah_intro",
    pair: ["leia", "noah"],
    turns: [
      { speaker: "leia", posture: "guide", audio: "/assets/audio/voice/duo/d_leia_07.ogg", text: { hk: "似乎只剩你還沒自我介紹呢，能告訴我你的名字嗎？", ja: "キミ、キミだけまだ名乗っていないんだが。名前を教えてくれないか？" } },
      { speaker: "noah", posture: "smile", audio: "/assets/audio/voice/duo/d_noah_07.ogg", text: { hk: "嗯～？名字？諾亞就是諾亞呀？是城崎諾亞喔。", ja: "ん～？ なまえ？ のあはのあだよ？んーと、城ケ崎ノア。" } },
      roleTurn("leia", "agree"),
      roleTurn("noah", "playful")
    ]
  },
  {
    id: "hanna_coco_collab",
    pair: ["hanna", "coco"],
    turns: [
      { speaker: "hanna", posture: "angry", audio: "/assets/audio/voice/duo/d_hanna_06.ogg", text: { hk: "人家都答應陪你聯動了，這樣說也太過分了吧！？", ja: "コラボしてもらっておいてそれはないんじゃないかしら！？" } },
      { speaker: "coco", posture: "angry", audio: "/assets/audio/voice/duo/d_coco_05.ogg", text: { hk: "我又沒求她，是她約我的嘛！", ja: "あてぃし頼んでねーし！ あっちが誘ったんだし！" } },
      { speaker: "hanna", posture: "angry", audio: "/assets/audio/voice/duo/d_hanna_07.ogg", text: { hk: "真是講不通呢！哼！", ja: "あなたお話になりませんわ！ きいぃ！" } }
    ]
  },
  {
    id: "meruru_coco_tea",
    pair: ["meruru", "coco"],
    turns: [
      { speaker: "meruru", posture: "guide", audio: "/assets/audio/voice/duo/d_meruru_04.ogg", text: { hk: "要不要幫你沖一杯有助安眠的花草茶……？", ja: "夜によく眠れるハーブティーを淹れましょうか……？" } },
      { speaker: "coco", posture: "surprised", audio: "/assets/audio/voice/duo/d_coco_06.ogg", text: { hk: "啊？梅露露妳在盯著我嗎？跟我有甚麼關係嘛。", ja: "あ？ メルちゃんあてぃしのこと見張ってるワケ？別に関係なくね？" } },
      roleTurn("meruru", "encourage")
    ]
  },
  {
    id: "coco_miria_stream",
    pair: ["coco", "miria"],
    turns: [
      { speaker: "coco", posture: "greet", audio: "/assets/audio/voice/duo/d_coco_07.ogg", text: { hk: "有甚麼不好嘛！氣氛肯定會超熱鬧的！", ja: "いいじゃんいいじゃん！ 絶対盛り上がるから！" } },
      { speaker: "miria", posture: "thinking", audio: "/assets/audio/voice/duo/d_miria_04.ogg", text: { hk: "熱鬧甚麼啦……看的人就只有這幾位而已啊……", ja: "盛り上がるって……見てる人がこれだけじゃ……。" } },
      roleTurn("coco", "agree"),
      roleTurn("miria", "playful")
    ]
  },
  {
    id: "coco_sherry_viewers",
    pair: ["coco", "sherry"],
    turns: [
      { speaker: "coco", posture: "greet", audio: "/assets/audio/voice/duo/d_coco_08.ogg", text: { hk: "哦，在線三人！開局節奏不錯嘛，記得幫忙轉發宣傳呀！", ja: "おっ、同接３！良いペースなんじゃね？ 拡散宣伝よろしくぅ！" } },
      { speaker: "sherry", posture: "thinking", audio: "/assets/audio/voice/duo/d_sherry_06.ogg", text: { hk: "可是最高在線人數也只有十一位對吧。", ja: "最高同接でも、１１しかいないですよね。" } },
      roleTurn("coco", "playful")
    ]
  },
  {
    id: "hanna_sherry_detective",
    pair: ["hanna", "sherry"],
    turns: [
      { speaker: "hanna", posture: "surprised", audio: "/assets/audio/voice/duo/d_hanna_08.ogg", text: { hk: "名偵探？？你嗎？？", ja: "名探偵ぃ？？ あなたが？？" } },
      { speaker: "sherry", posture: "smile", audio: "/assets/audio/voice/duo/d_sherry_07.ogg", text: { hk: "沒錯喔！哼哼！畢竟我可是推理迷呢！", ja: "そうですよ！ えっへん！何せミステリマニアですからね！" } },
      roleTurn("hanna", "agree")
    ]
  },
  {
    id: "noah_hanna_proud",
    pair: ["noah", "hanna"],
    turns: [
      { speaker: "noah", posture: "smile", audio: "/assets/audio/voice/duo/d_noah_08.ogg", text: { hk: "諾亞努力過了！怎樣？厲害嗎？厲害嗎？", ja: "のあがんばった！どう？ すごい？ すごい？" } },
      { speaker: "hanna", posture: "surprised", audio: "/assets/audio/voice/duo/d_hanna_09.ogg", text: { hk: "雖、雖然很厲害，但這到底有甚麼意義呢……？", ja: "す、すごいですけど、これってなんか意味あるんですの……？" } },
      roleTurn("noah", "playful"),
      roleTurn("hanna", "agree")
    ]
  },
  {
    id: "nanoka_margo_tease",
    pair: ["nanoka", "margo"],
    turns: [
      { speaker: "nanoka", posture: "angry", audio: "/assets/audio/voice/duo/d_nanoka_02.ogg", text: { hk: "馬上還給我。", ja: "返して、今すぐ。" } },
      { speaker: "margo", posture: "smile", audio: "/assets/audio/voice/duo/d_margo_05.ogg", text: { hk: "不是我拿的喔，大概吧。呵呵。", ja: "私じゃないわよ、たぶんね。フフッ。" } },
      { speaker: "nanoka", posture: "angry", audio: "/assets/audio/voice/duo/d_nanoka_03.ogg", text: { hk: "快還給我。", ja: "返して。" } }
    ]
  },
  {
    id: "noah_margo_hall",
    pair: ["noah", "margo"],
    turns: [
      { speaker: "noah", posture: "greet", audio: "/assets/audio/voice/duo/d_noah_09.ogg", text: { hk: "哇啊，好厲害！好寬敞！", ja: "わあ、すごーい！ ひろーい！" } },
      { speaker: "margo", posture: "smile", audio: "/assets/audio/voice/duo/d_margo_06.ogg", text: { hk: "真是莊嚴的空間呢……好迷人。", ja: "とても神聖な空間ね……。素敵だわ……。" } },
      roleTurn("noah", "agree"),
      roleTurn("margo", "playful")
    ]
  },
  {
    id: "meruru_miria_care",
    pair: ["meruru", "miria"],
    turns: [
      { speaker: "meruru", posture: "pensive", audio: "/assets/audio/voice/duo/d_meruru_05.ogg", text: { hk: "你平時總是很累吧……看起來肩上負擔很重呢……", ja: "いつも、疲れてますよね……！ずぅんって……体重そうで……。" } },
      { speaker: "miria", posture: "surprised", audio: "/assets/audio/voice/duo/d_miria_05.ogg", text: { hk: "那是因為習慣了大叔的作息，才一直顯得疲憊啦！", ja: "それはおじさん仕草がしみついて、常にくたびれちゃってるんだよ！" } },
      { speaker: "meruru", posture: "guide", audio: "/assets/audio/voice/duo/d_meruru_06.ogg", text: { hk: "今、今天請務必讓我照顧你一次吧……", ja: "きょ、今日こそ看病させてください……っ" } }
    ]
  },
  {
    id: "sherry_meruru_magic",
    pair: ["sherry", "meruru"],
    turns: [
      { speaker: "sherry", posture: "surprised", audio: "/assets/audio/voice/duo/d_sherry_08.ogg", text: { hk: "沒想到現實裏真的存在魔法，嚇了我一大跳呢！", ja: "いや現実に魔法があるっていうので私はもうびっくりなんですけどね！" } },
      { speaker: "meruru", posture: "blush", audio: "/assets/audio/voice/duo/d_meruru_07.ogg", text: { hk: "哇、哇哇……哪、哪有這麼厲害……", ja: "は、はわわ……そ、そんなそんな……。" } },
      roleTurn("sherry", "playful")
    ]
  },
  {
    id: "miria_noah_visit",
    pair: ["miria", "noah"],
    turns: [
      { speaker: "miria", posture: "default", audio: "/assets/audio/voice/duo/d_miria_06.ogg", text: { hk: "雖然看電影也不錯，偶爾能來這裏坐坐嗎？", ja: "娯楽室の映画もいいけど、ここにもたまに来てもいいかい？" } },
      { speaker: "noah", posture: "smile", audio: "/assets/audio/voice/duo/d_noah_10.ogg", text: { hk: "當然可以呀～！", ja: "もちろんいいよ～！" } },
      roleTurn("miria", "agree"),
      roleTurn("noah", "playful")
    ]
  },
  {
    id: "sherry_nanoka_check",
    pair: ["sherry", "nanoka"],
    turns: [
      { speaker: "sherry", posture: "greet", audio: "/assets/audio/voice/duo/d_sherry_09.ogg", text: { hk: "啊，奈乃香！你也在調查嗎？", ja: "あ、ナノカさん。ナノカさんも調査中ですか？" } },
      { speaker: "nanoka", posture: "default", audio: "/assets/audio/voice/duo/d_nanoka_04.ogg", text: { hk: "……沒甚麼特別。", ja: "……別に。" } },
      roleTurn("sherry", "invite")
    ]
  }
];

export const PAIR_CONVERSATIONS: DuoConversation[] = [...CANONICAL_DUO_CONVERSATIONS, ...DUO_SCENES];

const BY_PAIR = new Map<string, DuoConversation[]>();
for (const conv of PAIR_CONVERSATIONS) {
  const key = pairKey(conv.pair[0], conv.pair[1]);
  const arr = BY_PAIR.get(key) ?? [];
  arr.push(conv);
  BY_PAIR.set(key, arr);
}

export function getPairSceneCount(a: CharacterId, b: CharacterId): number {
  return BY_PAIR.get(pairKey(a, b))?.length ?? 0;
}

export function pickPairSceneIndex(a: CharacterId, b: CharacterId, roll = Math.random()): number {
  return Math.floor(Math.max(0, Math.min(0.999999, roll)) * getPairSceneCount(a, b));
}

export function getConversationsForPair(a: CharacterId, b: CharacterId): DuoConversation[] {
  const direct = BY_PAIR.get(pairKey(a, b)) ?? [];
  const roleBased: DuoConversation[] = [
    {
      id: `cross_${pairKey(a, b)}_1`,
      pair: [a, b],
      turns: [
        roleTurn(a, "invite"),
        roleTurn(b, "agree"),
        roleTurn(a, "encourage"),
        roleTurn(b, "playful")
      ]
    },
    {
      id: `cross_${pairKey(a, b)}_2`,
      pair: [b, a],
      turns: [
        roleTurn(b, "checkIn"),
        roleTurn(a, "agree"),
        roleTurn(b, "encourage"),
        roleTurn(a, "playful")
      ]
    }
  ];
  return [...direct, ...roleBased];
}
