import type { CharacterId, VoiceLine } from "./types";

export const STORY_LINES: Record<CharacterId, VoiceLine[]> = {
  ema: [
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/ema_01.ogg", "text": {"hk": "（今天是放鬆的日子，換個心情好好享受吧！）", "ja": "（今日は息抜きの日、切り替えて楽しもう！）"}},
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/ema_02.ogg", "text": {"hk": "大家一起盡情玩樂吧！", "ja": "みんなで思いっきり、ぱーっと遊ぼうよ！"}},
    {"posture": "blush", "category": "idle", "audio": "/assets/audio/voice/story/ema_03.ogg", "text": {"hk": "嗯，感覺心情好激動。", "ja": "うん、なんだか興奮しちゃって。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/ema_04.ogg", "text": {"hk": "都還沒開始就想着大鬧一番啊？", "ja": "はしゃぐことだけ先に決めておくの？"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/ema_05.ogg", "text": {"hk": "嗯、嗯，這我多少能感覺到。", "ja": "う、うん。それはなんとなくわかる。"}}
  ],
  hiro: [
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/hiro_01.ogg", "text": {"hk": "……我很在意這幅畫。", "ja": "……特にこの絵が気になるな。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/hiro_02.ogg", "text": {"hk": "我也不是不想看，只是現在我得先打掃。", "ja": "気にならなくもないが、今は掃除をしなければ。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/hiro_03.ogg", "text": {"hk": "（看來有必要徹底打掃一次）", "ja": "（一度本格的に清掃する必要があるな）"}},
    {"posture": "default", "category": "idle", "audio": "/assets/audio/voice/story/hiro_04.ogg", "text": {"hk": "（沒事，我能作出正確行動）", "ja": "（大丈夫だ、私は正しく振舞える）"}},
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/hiro_05.ogg", "text": {"hk": "真的是這樣嗎。", "ja": "本当にそうかな。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/hiro_06.ogg", "text": {"hk": "……很遺憾。畫畫只能在放風時間進行。", "ja": "……残念だが。お絵描きは自由時間のみだ。"}}
  ],
  anan: [
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/anan_01.ogg", "text": {"hk": "……吾輩也想在天上飛。", "ja": "……わがはいだって空を飛びたい。"}},
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/anan_02.ogg", "text": {"hk": "吾輩已經累垮了……好想睡……", "ja": "わがはいはもうへとへとだ……。眠りたい……。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/anan_03.ogg", "text": {"hk": "……吾輩不是說過了嗎，一定會讓你笑起來的。", "ja": "……笑わせてやるって言っただろう。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/anan_04.ogg", "text": {"hk": "唔……唔唔。瓶頸期到了。", "ja": "うぅ……ぐふぅっ。スランプだ。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/anan_05.ogg", "text": {"hk": "呣唔唔……", "ja": "むぅぅぅ……。"}},
    {"posture": "surprised", "category": "idle", "audio": "/assets/audio/voice/story/anan_06.ogg", "text": {"hk": "是不是有雷劈在附近了。", "ja": "雷が近くに落ちたのではないか。"}}
  ],
  noah: [
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/noah_01.ogg", "text": {"hk": "好～高啊。可以畫很多很多畫呢～", "ja": "たかーい。たくさんお絵描きできるね～。"}},
    {"posture": "surprised", "category": "idle", "audio": "/assets/audio/voice/story/noah_02.ogg", "text": {"hk": "哇～，好漂亮！！", "ja": "わあ～、きれい！！"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/noah_03.ogg", "text": {"hk": "哼哼哼～哼♪", "ja": "ふんふふ～ん♪"}},
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/noah_04.ogg", "text": {"hk": "哇，是飯啊！說起來諾亞肚子餓了！", "ja": "わあ、ごはんだ！ そういえばお腹空いてた！"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/noah_05.ogg", "text": {"hk": "但是畫畫很好玩的哦？", "ja": "でもお絵描きしたら楽しいんだよ？"}},
    {"posture": "angry", "category": "idle", "audio": "/assets/audio/voice/story/noah_06.ogg", "text": {"hk": "諾亞討厭洗澡。", "ja": "お風呂きらい。"}}
  ],
  leia: [
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/leia_01.ogg", "text": {"hk": "今天就到此為止了。各位晚安。", "ja": "今日はこれで時間切れのようだ。みんなおやすみ。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/leia_02.ogg", "text": {"hk": "太好了……謝謝你！", "ja": "よかった……ありがとう！"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/leia_03.ogg", "text": {"hk": "我想盡量在一個跟表演場地相近的環境下排練嘛。", "ja": "なるべく本番に近い環境で稽古したいんだよ。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/leia_04.ogg", "text": {"hk": "……知道了，交給我吧！", "ja": "……わかった、任せてくれ！"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/leia_05.ogg", "text": {"hk": "我想一邊研讀劇本，一邊簡單練習一下台詞。", "ja": "台本を読みつつ、軽くセリフの練習をしようかとね。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/leia_06.ogg", "text": {"hk": "哈哈哈哈，隨時歡迎你們，當自己家就行。", "ja": "はははは、好きに使ってもらって構わないよ。"}}
  ],
  miria: [
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/miria_01.ogg", "text": {"hk": "大叔我可是努力了好一番呢～！只管相信我就好！", "ja": "おじさん、はりきっちゃったよ～！ばっちり任せて！"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/miria_02.ogg", "text": {"hk": "大叔我也會幫忙的，我們一起努力吧。", "ja": "おじさんも手伝うから、２人で頑張ろうね。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/miria_03.ogg", "text": {"hk": "但這些遊戲，好像都沒辦法讓大家振作起來呢……", "ja": "どれも元気よく遊ぶ感じではない、かなぁ。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/miria_04.ogg", "text": {"hk": "大叔我也是。哈哈，感覺就像旅遊的前一天晚上一樣興奮。", "ja": "おじさんも。はは、遠足の前みたいだよね。"}},
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/miria_05.ogg", "text": {"hk": "所以偶爾在湖裏痛快地游一場也不錯吧～？", "ja": "だからたまにはぱーっと湖で泳ぐのもアリかな～って。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/miria_06.ogg", "text": {"hk": "看，拍得很可愛哦。", "ja": "はいっ、可愛く撮れてるよ。"}}
  ],
  margo: [
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/margo_01.ogg", "text": {"hk": "好神聖的空間……真是太美了……", "ja": "とても神聖な空間ね……。素敵だわ……。"}},
    {"posture": "default", "category": "idle", "audio": "/assets/audio/voice/story/margo_02.ogg", "text": {"hk": "是的。請開始吧。", "ja": "ええ。始めて構わないわ。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/margo_03.ogg", "text": {"hk": "看來這裏有種不允許閒聊的氛圍？真遺憾。", "ja": "無駄話は許されない空気なのかしら？ 残念。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/margo_04.ogg", "text": {"hk": "呵呵呵。怎樣？這文字很奇特吧？", "ja": "ふふ。 どう？ 不思議な文字でしょう？"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/margo_05.ogg", "text": {"hk": "呵呵呵，不用那麼警惕。今天我不是來推銷的。", "ja": "ウフフ、そんなに警戒しないで。今日は営業じゃないわ。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/margo_06.ogg", "text": {"hk": "那就讓我好好看看你的本事吧。", "ja": "お手並み拝見させてちょうだい。"}}
  ],
  nanoka: [
    {"posture": "blush", "category": "idle", "audio": "/assets/audio/voice/story/nanoka_01.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
    {"posture": "default", "category": "idle", "audio": "/assets/audio/voice/story/nanoka_02.ogg", "text": {"hk": "真的就只是這樣而已。", "ja": "本当にそれだけよ。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/nanoka_03.ogg", "text": {"hk": "也就是說，取決於自己心靈有多堅強吧。", "ja": "心の強さ次第、というところね。"}},
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/nanoka_04.ogg", "text": {"hk": "說實話，我自己也不知道為甚麼。", "ja": "正直、自分でもよくわからないわ。"}},
    {"posture": "blush", "category": "idle", "audio": "/assets/audio/voice/story/nanoka_05.ogg", "text": {"hk": "只是碰巧遇見你罷了。我剛才在找東西，然後……", "ja": "たまたまよ。探し物をしてて、それで……。"}}
  ],
  alisa: [
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/alisa_01.ogg", "text": {"hk": "……是要搞甚麼馬戲表演？", "ja": "……サーカスでも始める気かよ？"}},
    {"posture": "blush", "category": "idle", "audio": "/assets/audio/voice/story/alisa_02.ogg", "text": {"hk": "不……我才應該，跟你說謝謝。", "ja": "いや……ウチの方こそ、ありがとな。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/alisa_03.ogg", "text": {"hk": "只是練習而已，你到其他地方不也照樣能練。", "ja": "練習なら別の場所でもできるだろーが。"}},
    {"posture": "blush", "category": "idle", "audio": "/assets/audio/voice/story/alisa_04.ogg", "text": {"hk": "漂、漂亮個屁啊！", "ja": "き、綺麗なもんかよ！"}},
    {"posture": "default", "category": "idle", "audio": "/assets/audio/voice/story/alisa_05.ogg", "text": {"hk": "好，差不多了。", "ja": "よし、こんなもんか。"}},
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/alisa_06.ogg", "text": {"hk": "我經常會來這裏。這個地方能讓我感到平靜。", "ja": "ウチ、よくここに来るんだ。落ち着くから。"}}
  ],
  sherry: [
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/sherry_01.ogg", "text": {"hk": "因為這是搜查的基礎！", "ja": "捜査の基本ですから！"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/sherry_02.ogg", "text": {"hk": "看來她蠻精神的耶。", "ja": "どうやら元気そうですね。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/sherry_03.ogg", "text": {"hk": "我是名偵探，可飛不起來！", "ja": "私は名探偵ですが、空は飛べません！"}},
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/sherry_04.ogg", "text": {"hk": "當然啦！包在我身上！", "ja": "もっちろん！ 任せてください！"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/sherry_05.ogg", "text": {"hk": "你不覺得有點安心嗎？", "ja": "なんだか安心しません？"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/sherry_06.ogg", "text": {"hk": "這個嘛，暫時保密！", "ja": "それはお楽しみです！"}}
  ],
  hanna: [
    {"posture": "angry", "category": "idle", "audio": "/assets/audio/voice/story/hanna_01.ogg", "text": {"hk": "我可一點都不開心哇！？", "ja": "わたくしは楽しくありませんがっ！？"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/hanna_02.ogg", "text": {"hk": "啊～……在天氣預報裏見到過。", "ja": "あ～……お天気ニュースで見たことありますわ。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/hanna_03.ogg", "text": {"hk": "……你說得對。以後我就自己洗衣服了！", "ja": "……そうですわね。これからはお洗濯してやりますわ！"}},
    {"posture": "angry", "category": "idle", "audio": "/assets/audio/voice/story/hanna_04.ogg", "text": {"hk": "……知道了！試試就試試吧！", "ja": "……わかりましたわよ！やればいいんでしょ、やれば！"}},
    {"posture": "default", "category": "idle", "audio": "/assets/audio/voice/story/hanna_05.ogg", "text": {"hk": "我也這麼覺得。", "ja": "わたくしも同感ですわ。"}},
    {"posture": "blush", "category": "idle", "audio": "/assets/audio/voice/story/hanna_06.ogg", "text": {"hk": "是朋友沒錯哦。", "ja": "友だちって認識で合ってますわよ。"}}
  ],
  coco: [
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/coco_01.ogg", "text": {"hk": "還是說你想和我一起播？", "ja": "それとも一緒に配信する？"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/coco_02.ogg", "text": {"hk": "我會帶給你笑容的……等着我。", "ja": "あてぃしが笑顔にしてあげるから……待っててよ。"}},
    {"posture": "surprised", "category": "idle", "audio": "/assets/audio/voice/story/coco_03.ogg", "text": {"hk": "啊，對了！是在今天早上的夢裏看到的！", "ja": "あっ、そうだ！ 今朝の夢の中で見たんだ！"}},
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/coco_04.ogg", "text": {"hk": "鏘鏘～！大家看看這個！", "ja": "じゃじゃーん！ これ見て見て！"}},
    {"posture": "default", "category": "idle", "audio": "/assets/audio/voice/story/coco_05.ogg", "text": {"hk": "我在確認昨天直播的回放。", "ja": "昨日の配信アーカイブの確認。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/coco_06.ogg", "text": {"hk": "搞不清狀況啦，快點結束快點回家吧～", "ja": "なんかよくわからんけど、さっさと済まして帰ろ帰ろ。"}}
  ],
  meruru: [
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/meruru_01.ogg", "text": {"hk": "好安靜啊……", "ja": "静かですね……。"}},
    {"posture": "smile", "category": "idle", "audio": "/assets/audio/voice/story/meruru_02.ogg", "text": {"hk": "我們不能認輸，得打起精神來才行。", "ja": "負けていられません、元気にならなくちゃ。"}},
    {"posture": "greet", "category": "idle", "audio": "/assets/audio/voice/story/meruru_03.ogg", "text": {"hk": "大家請喝點熱茶吧。", "ja": "みなさん、あたたかいお茶をどうぞ。"}},
    {"posture": "guide", "category": "idle", "audio": "/assets/audio/voice/story/meruru_04.ogg", "text": {"hk": "要不要幫你泡一杯助眠的香草茶……？", "ja": "夜によく眠れるハーブティーを淹れましょうか……？"}},
    {"posture": "pensive", "category": "idle", "audio": "/assets/audio/voice/story/meruru_05.ogg", "text": {"hk": "雖然有點擔心……但休息一下應該就會好起來的。", "ja": "心配ですけど……少し休めば良くなるかと。"}},
    {"posture": "thinking", "category": "idle", "audio": "/assets/audio/voice/story/meruru_06.ogg", "text": {"hk": "開心的事，是指……？", "ja": "楽しいこと、ですか……？"}}
  ]
};
