import type { DuoConversation } from "./types";

export const DUO_SCENES: DuoConversation[] = [
  {
    "id": "ema_hiro_breakfast",
    "pair": ["ema", "hiro"],
    "turns": [
      {"speaker": "hiro", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv11_hiro001.ogg", "text": {"hk": "……早安，艾瑪。", "ja": "……おはよう、エマ。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv11_ema009.ogg", "text": {"hk": "……那個，希羅。要不要一起吃早飯？", "ja": "……ねえ、ヒロちゃん。朝ご飯、一緒に食べに行かないかな？"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv11_hiro016.ogg", "text": {"hk": "……不，沒甚麼。走吧。", "ja": "……いや、なんでもない。行こう。"}}
    ]
  },
  {
    "id": "ema_hiro_promise",
    "pair": ["ema", "hiro"],
    "turns": [
      {"speaker": "ema", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0205adv08_ema027.ogg", "text": {"hk": "希羅，我們還能再見面的吧？", "ja": "ヒロちゃん、ボクらまた会えるよね？"}},
      {"speaker": "hiro", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205adv08_hiro016.ogg", "text": {"hk": "因為你都哭得稀里嘩啦的了。沒辦法，就待在你身邊吧。", "ja": "君がわんわん泣くからな。仕方ないから傍にいてやる。"}},
      {"speaker": "ema", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0205adv08_ema028.ogg", "text": {"hk": "明明希羅自己也在哭，還說我。", "ja": "ヒロちゃんも泣いてるくせに。"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0205adv08_hiro017.ogg", "text": {"hk": "……你好煩。", "ja": "……うるさい。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205adv08_ema029.ogg", "text": {"hk": "我想跟希羅一直聊下去，聊好多好多呢。畢竟，屬於我們兩個人的時間，現在才剛剛開始。", "ja": "たくさんたくさん話そうね。ボクらの時間はまだこれからだから。"}}
    ]
  },
  {
    "id": "ema_hiro_relief",
    "pair": ["ema", "hiro"],
    "turns": [
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv11_ema001.ogg", "text": {"hk": "啊，希羅，早安……其實我睡了一會，但還是擔心瑪格，很快就醒了……", "ja": "あ、ヒロちゃん、おはよう……。いや少しは寝たけど、やっぱりマーゴちゃんが気になって、すぐ目が覚めちゃって……。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv11_hiro002.ogg", "text": {"hk": "不用擔心瑪格。昨天我也去醫務室探望了幾次，她已經完全恢復精神了。", "ja": "マーゴはもう心配ない。昨日も何度か医務室へ様子を見に行ったが、すっかり元気だった。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv11_ema002.ogg", "text": {"hk": "是嗎！？太好了～～", "ja": "そうなの！？ 良かった～～。"}}
    ]
  },
  {
    "id": "ema_hiro_sweets",
    "pair": ["ema", "hiro"],
    "turns": [
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/hiro_sugar.ogg", "text": {"hk": "至少想補充一點糖分。", "ja": "せめて糖分がほしいな。"}},
      {"speaker": "ema", "posture": "greet", "audio": "/assets/audio/voice/dialogue/ema_tea.ogg", "text": {"hk": "首先來開茶會吧！", "ja": "まずはお茶会！"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/hiro_yes.ogg", "text": {"hk": "啊、啊啊，說得也是。", "ja": "あ、ああそうだな。"}}
    ]
  },
  {
    "id": "ema_anan_morning",
    "pair": ["ema", "anan"],
    "turns": [
      {"speaker": "ema", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv23_ema002.ogg", "text": {"hk": "早安安安。你起得好早！身體怎麼樣了？", "ja": "アンアンちゃん、おはよう。早いね！ 具合はもういいの？"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102trial01_anan003.ogg", "text": {"hk": "……嗯。", "ja": "……うん。"}},
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0103adv04_ema003.ogg", "text": {"hk": "你這是要去吃早餐嗎？", "ja": "これから朝食に行くの？"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_go.ogg", "text": {"hk": "…………去。", "ja": "…………いく。"}}
    ]
  },
  {
    "id": "ema_anan_fun",
    "pair": ["ema", "anan"],
    "turns": [
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv01_ema025.ogg", "text": {"hk": "嗯。所以，讓我們多做些開心的事吧。", "ja": "うん。だから、楽しいことをもっとしようよ。"}},
      {"speaker": "anan", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv06_anan018.ogg", "text": {"hk": "……例如呢？幹甚麼好？", "ja": "……例えばなんだ？"}},
      {"speaker": "ema", "posture": "greet", "audio": "/assets/audio/voice/dialogue/ema_tea.ogg", "text": {"hk": "首先來開茶會吧！", "ja": "まずはお茶会！"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202trial09_anan006.ogg", "text": {"hk": "……這樣啊。", "ja": "……なるほど。"}}
    ]
  },
  {
    "id": "ema_anan_masterpiece",
    "pair": ["ema", "anan"],
    "turns": [
      {"speaker": "anan", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv09_anan008.ogg", "text": {"hk": "下次吾輩一定會寫出一部讓所有人感動得說不出話的鉅作……！", "ja": "次こそ皆をあっと言わせる、大傑作を仕上げてみせる……！"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv09_ema005.ogg", "text": {"hk": "說得對……嗯，加油吧！", "ja": "そうだよね……うん、頑張ろう！"}},
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203bad01_anan003.ogg", "text": {"hk": "別抱那麼大的期待。", "ja": "あまり期待はするな。"}}
    ]
  },
  {
    "id": "ema_anan_casting",
    "pair": ["ema", "anan"],
    "turns": [
      {"speaker": "anan", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv06_anan013.ogg", "text": {"hk": "……艾瑪演温蒂，不好。", "ja": "……エマがウェンディ役なのが良くない。"}},
      {"speaker": "ema", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv07_ema004.ogg", "text": {"hk": "可是……選我真的好嗎。", "ja": "でも……本当にボクなんかでいいのかな。"}},
      {"speaker": "anan", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0203adv06_anan014.ogg", "text": {"hk": "因為……", "ja": "それは……。"}}
    ]
  },
  {
    "id": "ema_noah_supper",
    "pair": ["ema", "noah"],
    "turns": [
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0101adv19_ema008.ogg", "text": {"hk": "諾亞，今天你還是不去用餐嗎？", "ja": "ノアちゃん、今日もごはん行かないの？"}},
      {"speaker": "noah", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv19_noah001.ogg", "text": {"hk": "啊，艾瑪，梅露露。諾亞沒事哦？大家都對諾亞很好。", "ja": "あ、エマちゃん、メルルちゃん。のあはへーきだよ？ みんな優しいんだあ。"}},
      {"speaker": "ema", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0101adv19_ema009.ogg", "text": {"hk": "大家？", "ja": "みんな？"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv19_noah002.ogg", "text": {"hk": "嗯。她們有時會給諾亞送飯，有時會陪諾亞聊天。", "ja": "うん。差し入れもってきてくれたり、声をかけてくれたりする。"}}
    ]
  },
  {
    "id": "ema_noah_notscared",
    "pair": ["ema", "noah"],
    "turns": [
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv19_noah003-0101adv19_noah004.ogg", "text": {"hk": "雖然看到諾亞的魔法，大家有點吃驚……不過，這裏神奇的事情太多了。大家也不害怕諾亞的魔法。欸嘿嘿，好開心。", "ja": "のあの魔法を見て、みんな驚いてたけど……でも、ここは不思議なことがたくさんで。のあの魔法、怖がられたりしないんだ。えへへ、嬉しいな。"}},
      {"speaker": "ema", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv19_ema011.ogg", "text": {"hk": "那就好。", "ja": "それなら良かった。"}},
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv19_noah005.ogg", "text": {"hk": "嗯。為了報答大家，諾亞要加油畫完這幅畫。大家看到一定會喜歡。", "ja": "うん。お礼にみんなの喜んでくれる絵を頑張って完成させるね。"}}
    ]
  },
  {
    "id": "ema_noah_butterfly",
    "pair": ["ema", "noah"],
    "turns": [
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/noah_showoff.ogg", "text": {"hk": "快看快看～嘿嘿，諾亞呀，最擅長畫蝴蝶了。", "ja": "見てみて～。えへへえ、のあね、蝶の絵は得意なんだよ。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/ema_thanks.ogg", "text": {"hk": "謝謝你。", "ja": "ありがとう。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/noah_shy.ogg", "text": {"hk": "嘿嘿，好開心呀。", "ja": "えへへ、嬉しいな。"}}
    ]
  },
  {
    "id": "ema_leia_errand",
    "pair": ["ema", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv21_leia007-0101adv21_leia008.ogg", "text": {"hk": "啊，對了。今天我去醫務室的時候，不小心錯拿了安安的手機。我等一下有直播要開……真是不好意思，希望你可以幫我還給她。", "ja": "ああ、そうだ。今日医務室に行った時、間違ってアンアンくんのスマホを持ってきてしまったらしい。届けてくれると助かる。私はこれから、配信の予定があって……申し訳ないんだが。"}},
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0101adv21_ema006-0101adv21_ema007.ogg", "text": {"hk": "嗯，這麼點小事沒關係的。我、我想說，我覺得蕾雅你在做的事情真的很棒！", "ja": "うん、それくらいぜんぜんいいよ。あの、あのさ、レイアちゃんのやってること、すごく偉いと思う！"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv21_leia009.ogg", "text": {"hk": "謝謝你。", "ja": "ありがとう。"}}
    ]
  },
  {
    "id": "ema_leia_spirit",
    "pair": ["ema", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv09_leia005.ogg", "text": {"hk": "雖然中斷了一段時間，表演舞台劇這件事也要繼續推進。好，繼續加油吧！", "ja": "少し中断してしまっていたけれど、劇の発表も進めないと。よーし、頑張ろう！"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv09_ema005.ogg", "text": {"hk": "說得對……嗯，加油吧！", "ja": "そうだよね……うん、頑張ろう！"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_leia005.ogg", "text": {"hk": "讓我們一起創作出最精彩的舞台劇吧！", "ja": "みんなで、最高の舞台を作り上げよう！"}}
    ]
  },
  {
    "id": "ema_leia_stream",
    "pair": ["ema", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv21_leia003.ogg", "text": {"hk": "對了，我等一下準備直播。你們願意的話，希望你們也能看一下。", "ja": "そうだ、これから配信もしようと思っているんだ。良かったら、見てほしい。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv11_ema004.ogg", "text": {"hk": "當然可以呀！", "ja": "もちろん大丈夫だよ！"}},
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/leia_lively.ogg", "text": {"hk": "我想一定能讓大家看到熱鬧又有趣的內容。", "ja": "きっとにぎやかで楽しいものを見せられると思う。"}}
    ]
  },
  {
    "id": "ema_miria_praise",
    "pair": ["ema", "miria"],
    "turns": [
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/ema_otsu.ogg", "text": {"hk": "嗯，辛苦了！", "ja": "うん、おつかれさま！"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv15_miria006.ogg", "text": {"hk": "小艾你真是個好孩子。你一直那麼努力，真的很了不起。", "ja": "エマちゃんはいい子だね。いつも頑張ってて、本当にえらいよ。"}},
      {"speaker": "ema", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102adv15_ema012.ogg", "text": {"hk": "呃，怎、怎麼突然誇我！？我、我沒有很了不起啦……！？", "ja": "えっ、と、突然どうしたの！？そ、そんなことないよ……！？"}}
    ]
  },
  {
    "id": "ema_miria_photo",
    "pair": ["ema", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv07_miria014-0203adv07_miria015.ogg", "text": {"hk": "盡心盡力的艾瑪那麼的楚楚可憐……那麼可愛的樣子一定得拍下來才行！", "ja": "一生懸命なエマちゃんがなんかもう、いじらしくて……。これはもう、写真に残すしかないなって！"}},
      {"speaker": "ema", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv07_ema003.ogg", "text": {"hk": "唔唔……你別這樣，太難為情了。", "ja": "うぅ……恥ずかしいからやめてほしいな。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_kind.ogg", "text": {"hk": "你一直都這麼努力，真的很了不起哦。", "ja": "いつも頑張ってて、本当にえらいよ。"}}
    ]
  },
  {
    "id": "ema_miria_noise",
    "pair": ["ema", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102adv11_miria003-0102adv11_miria004.ogg", "text": {"hk": "抱、抱歉，吵到你了。因為安安非要纏着我讓我放恐怖片看，我就只好放了。", "ja": "う、うるさくしちゃってごめんね。アンアンちゃんがどうしても見たいって言うから、ホラー映画を見てて。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv11_ema003.ogg", "text": {"hk": "原來是這樣啊，那就好。我還以為出甚麼事了。", "ja": "なんだ、良かった。何かあったのかと思った。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_movie.ogg", "text": {"hk": "要不要跟大叔一起看齣電影？", "ja": "おじさんといっしょに映画でも見る？"}}
    ]
  },
  {
    "id": "ema_miria_movie",
    "pair": ["ema", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_movie.ogg", "text": {"hk": "要不要跟大叔一起看齣電影？", "ja": "おじさんといっしょに映画でも見る？"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv04_ema020.ogg", "text": {"hk": "當然可以！", "ja": "もちろん！"}},
      {"speaker": "miria", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv14_miria015.ogg", "text": {"hk": "好嘞，那我們就去看電影吧。大叔我會給你解說的。", "ja": "よし、じゃあ見ようか。おじさんが解説してあげるよ。"}}
    ]
  },
  {
    "id": "ema_margo_reading",
    "pair": ["ema", "margo"],
    "turns": [
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0103adv11_ema001.ogg", "text": {"hk": "瑪格，那本書是……", "ja": "マーゴちゃん、その本って……。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_reads.ogg", "text": {"hk": "最近我已經能讀懂不少了。", "ja": "最近ずいぶん読めるようになってきたの。"}},
      {"speaker": "ema", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0103adv11_ema002.ogg", "text": {"hk": "欸！？真的嗎！？", "ja": "え！？ 本当に！？"}},
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv11_margo003.ogg", "text": {"hk": "是啊，只要找到規律，其實並不難。艾瑪要不要也試試看？", "ja": "ええ、法則さえ見つけてしまえば、そんなに難しくないわ。エマちゃんも読んでみる？"}},
      {"speaker": "ema", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0103adv11_ema003.ogg", "text": {"hk": "呃……我對學習這種事，不太擅長……", "ja": "う……ボク、勉強とか、あんまり得意じゃなくって……。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv11_margo004.ogg", "text": {"hk": "呵呵，看起來確實是這樣呢。不過艾瑪，我覺得你其實很聰明。感覺你是在故意裝作不行的樣子。", "ja": "ふふ、そんな感じがするわ。でもエマちゃん、本当はとっても冴えてると思うの。わざとできないフリをしているようにも見えるわ。"}},
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0103adv11_ema004.ogg", "text": {"hk": "哪有……你太高看我了。", "ja": "そんな……買いかぶりだよ。"}}
    ]
  },
  {
    "id": "ema_margo_coco",
    "pair": ["ema", "margo"],
    "turns": [
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0102adv10_ema009.ogg", "text": {"hk": "我是不是打擾到你們了……？", "ja": "なんかボク、邪魔しちゃったのかな……？"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv10_margo011.ogg", "text": {"hk": "可可應該是想找人陪她玩吧。", "ja": "ココちゃん、遊び相手がほしいのでしょうね。"}},
      {"speaker": "ema", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0102adv10_ema010.ogg", "text": {"hk": "聽說最近米莉亞經常陪她玩。", "ja": "最近よくミリアちゃんが遊んでくれてるみたい。"}},
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0102adv10_margo012.ogg", "text": {"hk": "是啊。雖然會給米莉亞增添負擔，但她確實是最適合的人選。", "ja": "ええ。ミリアちゃんに苦労をかけてしまうけれど、彼女が一番の適任者ね。"}}
    ]
  },
  {
    "id": "ema_margo_cards",
    "pair": ["ema", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/margo_look.ogg", "text": {"hk": "要看看嗎？", "ja": "見てみる？"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv04_ema020.ogg", "text": {"hk": "當然可以！", "ja": "もちろん！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_tarot.ogg", "text": {"hk": "呵呵，別害怕。代表未來的牌，也可以當成是一種提醒。", "ja": "ふふ、怖がらないで。未来のカードは警告という考え方もできるわ。"}}
    ]
  },
  {
    "id": "ema_nanoka_wait",
    "pair": ["ema", "nanoka"],
    "turns": [
      {"speaker": "ema", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0104adv06_ema013.ogg", "text": {"hk": "你是我們的同伴嘛。既然我們處境相同，就該互相幫助才對。", "ja": "ナノカちゃんはボクらの仲間だよ。同じ境遇なんだから、助け合っていこうよ。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0104adv06_nanoka011-0104adv06_nanoka012.ogg", "text": {"hk": "……櫻羽艾瑪，你人還真好。明白了。我的身後就交給你守護了。但我希望你不要誤會。這是交易。", "ja": "……桜羽エマ。あなたはお人好しね。わかった。あなたに背中を預けるわ。ただ勘違いしないでほしい。これは取引。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/ema_thanks.ogg", "text": {"hk": "謝謝你。", "ja": "ありがとう。"}}
    ]
  },
  {
    "id": "ema_nanoka_together",
    "pair": ["ema", "nanoka"],
    "turns": [
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0104adv06_ema016-0104adv06_ema018.ogg", "text": {"hk": "……說好了，我會相信奈乃香到底。你說的交易……就是這麼回事對吧！", "ja": "……ボク、約束するよ。絶対ナノカちゃんのこと信じるって。取引って……そういうことだよね！"}},
      {"speaker": "nanoka", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0104adv06_nanoka015-0104adv06_nanoka016.ogg", "text": {"hk": "……呼。如果是跟你們一起的話……", "ja": "……ふ。あなたたちとなら……。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/ema_together.ogg", "text": {"hk": "有人陪在身邊，絕對會更開心。", "ja": "誰かと一緒にいる方が、絶対楽しい。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_go.ogg", "text": {"hk": "我們快點走吧。", "ja": "さっさと行きましょう。"}}
    ]
  },
  {
    "id": "ema_nanoka_baking",
    "pair": ["ema", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "ema", "posture": "greet", "audio": "/assets/audio/voice/dialogue/ema_tea.ogg", "text": {"hk": "首先來開茶會吧！", "ja": "まずはお茶会！"}},
      {"speaker": "nanoka", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka016.ogg", "text": {"hk": "食材的話，我能籌措得到。我知道不少秘密通路，就交給我吧。", "ja": "材料なら、調達できる。私は色々と抜け道を知ってるから任せて。"}}
    ]
  },
  {
    "id": "ema_alisa_phone",
    "pair": ["ema", "alisa"],
    "turns": [
      {"speaker": "ema", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0102adv24_ema004.ogg", "text": {"hk": "咦，我的手機……！？", "ja": "あれ、ボクのスマホ……！？"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0102adv24_alisa003.ogg", "text": {"hk": "你洗澡的時候丟在這裏了吧。就放在你的衣櫃裏。", "ja": "おめえさ、シャワー浴びた時に忘れてったろ。桜羽のロッカーに入ってた。"}},
      {"speaker": "ema", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102adv24_ema005.ogg", "text": {"hk": "呃、嗯，可能是。", "ja": "う、うん。そうかも。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102adv24_alisa004.ogg", "text": {"hk": "你小心點啊。要是放進衣服裏沒拿出來可就要弄丟了。", "ja": "気をつけろよ。着てる服に入れたままにしたら、なくしちまうとこだった。"}}
    ]
  },
  {
    "id": "ema_alisa_ask",
    "pair": ["ema", "alisa"],
    "turns": [
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0102adv05_ema018.ogg", "text": {"hk": "……我們需要你，愛麗莎！這件事只能由你來做！", "ja": "……アリサちゃんがボクたちには必要なんだ！アリサちゃんじゃなきゃダメなんだよ！"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102adv05_alisa007.ogg", "text": {"hk": "……只、只能由我、做……！？", "ja": "……ウ、ウチじゃなきゃ、ダメ……！？"}},
      {"speaker": "ema", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0102adv05_ema019.ogg", "text": {"hk": "沒錯。只有你能做到。我們都在等着你。", "ja": "そう。アリサちゃんにしかできないんだよ。みんなアリサちゃんのことを待ってる。"}},
      {"speaker": "alisa", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0102adv05_alisa008.ogg", "text": {"hk": "都、都在等我……！？", "ja": "ウ、ウチを待ってる……！？"}}
    ]
  },
  {
    "id": "ema_alisa_snack",
    "pair": ["ema", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv17_alisa002.ogg", "text": {"hk": "你餓了吧？要我從食堂給你帶點甚麼嗎？", "ja": "腹減ってるだろ？食堂からなんか持ってきてやろうか？"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0104adv02_ema007.ogg", "text": {"hk": "啊，謝謝你，愛麗莎……真暖和。", "ja": "ああ、ありがとうアリサちゃん……あったかい。"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0104adv03_alisa021.ogg", "text": {"hk": "不……我才應該，跟你說謝謝。", "ja": "いや……ウチの方こそ、ありがとな。"}}
    ]
  },
  {
    "id": "ema_sherry_plan",
    "pair": ["ema", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv01_sherry003.ogg", "text": {"hk": "艾瑪，我們一起來吧！", "ja": "エマさん、やりましょう。"}},
      {"speaker": "ema", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0103adv01_ema017.ogg", "text": {"hk": "雪莉……？做、做甚麼？", "ja": "シェリーちゃん……？ な、何を？"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0103adv01_sherry004-0103adv01_sherry006.ogg", "text": {"hk": "組建好朋友小組啊！那就讓她們見識見識！！我們絕對不會分開！！要永遠做好朋友！！", "ja": "仲良しグループをです！なら見せつけてやりましょう！！私たちは離れたりしません！！ ずっと仲良し！！"}}
    ]
  },
  {
    "id": "ema_sherry_rooms",
    "pair": ["ema", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_invite.ogg", "text": {"hk": "我想着今天要跟大家一起玩！那麼那麼，馬上出發吧！", "ja": "今日はみなさんと遊ぼうと思いまして！ではでは早速行きましょう！"}},
      {"speaker": "ema", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0101adv18_ema014-0101adv18_ema015.ogg", "text": {"hk": "我試試看能不能爬上去。你看，那裏有一小塊能落腳的地方。嗚、嗚嗚……", "ja": "ボク、のぼってみようかな。ほら、少しなら足場もある。う、うう……。"}},
      {"speaker": "sherry", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0101adv18_sherry014.ogg", "text": {"hk": "行不通呢。", "ja": "ダメでしたねぇ。"}}
    ]
  },
  {
    "id": "ema_sherry_wake",
    "pair": ["ema", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv10_sherry001.ogg", "text": {"hk": "艾瑪，艾瑪～天亮了哦～？快起牀啦。", "ja": "エマさん、エマさーん、朝ですよ～？ 起きてくださーい。"}},
      {"speaker": "ema", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0101adv10_ema003.ogg", "text": {"hk": "……嗯，也好。我去洗個臉，你等我一下。", "ja": "……うん、そうだね。顔洗うからちょっと待ってて。"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_weather.ogg", "text": {"hk": "今天天氣也很好哦！", "ja": "今日もいい天気ですよ！"}}
    ]
  },
  {
    "id": "ema_hanna_gift",
    "pair": ["ema", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv28_hanna001-0103adv28_hanna002.ogg", "text": {"hk": "那個……我是在給艾瑪做禮物，希望能讓你開心起來。因為艾瑪你最近一直卧牀，我就想給你做些東西，當作是慰問品……", "ja": "その……エマさんが少しでも元気になるように、プレゼントを作っていますの。エマさん、最近寝込んでいましたし、お見舞いにもなるかなと……。"}},
      {"speaker": "ema", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0103adv28_ema002.ogg", "text": {"hk": "禮物……？", "ja": "プレゼント……？"}},
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv28_hanna003.ogg", "text": {"hk": "不用大驚小怪的啦！？不是甚麼很了不起的東西！", "ja": "騒がなくってもよろしくてよ！？ぜんぜん大したものじゃありませんから！"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/ema_dolls.ogg", "text": {"hk": "很了不起啊……做了這麼多人偶……", "ja": "大したものだよ……こんなにたくさんのお人形……。"}}
    ]
  },
  {
    "id": "ema_hanna_cheer",
    "pair": ["ema", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0204adv10_hanna003.ogg", "text": {"hk": "希望能讓你稍微打起精神來……", "ja": "エマさんに少しでも元気になってもらいたくて……。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv10_ema003.ogg", "text": {"hk": "哇，漢娜好厲害。謝謝……！", "ja": "わぁ、すごいやハンナちゃん。ありがとう……！"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv02_hanna008.ogg", "text": {"hk": "哼、哼……！這麼明顯的奉承，人家才不會高興呢！", "ja": "ふ、ふんっ……！見え透いたお世辞を言われたって、嬉しくもなんともないですわ！"}}
    ]
  },
  {
    "id": "ema_hanna_laundry",
    "pair": ["ema", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hanna_laundry.ogg", "text": {"hk": "接下來要洗這個籃子裏的份了哦。", "ja": "次は、こっちのカゴにある分を洗っていきますわよ。"}},
      {"speaker": "ema", "posture": "guide", "audio": "/assets/audio/voice/dialogue/ema_help.ogg", "text": {"hk": "要我幫忙做甚麼？", "ja": "何を手伝えばいい？"}},
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/hanna_dry.ogg", "text": {"hk": "別說了，乖乖晾你的衣服去！", "ja": "いいから黙って干しやがれですわ！"}}
    ]
  },
  {
    "id": "ema_coco_here",
    "pair": ["ema", "coco"],
    "turns": [
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0105adv04_ema021.ogg", "text": {"hk": "從這裏應該能進去！", "ja": "ここから中に入れそう！"}},
      {"speaker": "coco", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0105adv04_coco008.ogg", "text": {"hk": "艾瑪親，你該不會是想進去吧……？", "ja": "まさかエマっち、行く気じゃないよな……？"}},
      {"speaker": "ema", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0105adv04_ema022.ogg", "text": {"hk": "我們進去看看……！", "ja": "入ってみよう……！"}},
      {"speaker": "coco", "posture": "default", "audio": "/assets/audio/voice/dialogue/0105adv04_coco009.ogg", "text": {"hk": "真的假的啊。", "ja": "マジかぁ～。"}}
    ]
  },
  {
    "id": "ema_coco_machine",
    "pair": ["ema", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0105adv04_coco013.ogg", "text": {"hk": "喂，艾瑪親。快過來！我發現了個厲害的玩意！", "ja": "おーいエマっちこっち来て！なんかスゲーもん見つけた！"}},
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0105adv04_ema030.ogg", "text": {"hk": "這是可可你打開的嗎？", "ja": "これココちゃんが開けたの？"}},
      {"speaker": "coco", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0105adv04_coco014.ogg", "text": {"hk": "不是啦，一開始就是開着的。", "ja": "いや最初から開いてた。"}},
      {"speaker": "ema", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0105adv04_ema031.ogg", "text": {"hk": "這樣啊……", "ja": "そうなんだ……。"}}
    ]
  },
  {
    "id": "ema_coco_signoff",
    "pair": ["ema", "coco"],
    "turns": [
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/ema_otsu.ogg", "text": {"hk": "嗯，辛苦了！", "ja": "うん、おつかれさま！"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_signoff.ogg", "text": {"hk": "辛苦啦～記得看我直播哦。", "ja": "おつかれ～。配信、見ろよ。"}},
      {"speaker": "ema", "posture": "greet", "audio": "/assets/audio/voice/dialogue/ema_night.ogg", "text": {"hk": "晚安！", "ja": "おやすみ！"}}
    ]
  },
  {
    "id": "ema_meruru_bento",
    "pair": ["ema", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv04_meruru004.ogg", "text": {"hk": "如果去森林那邊，還能找到蘑菇和野果。不過採蘑菇的時候要特別小心……", "ja": "森の方まで行けば、キノコや木の実もあるんですよ。キノコは気をつけないといけませんけど……。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv04_ema006.ogg", "text": {"hk": "欸……！之前我都不知道……！", "ja": "へええ……！ 知らなかった……！"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0103adv04_meruru005-0103adv04_meruru006.ogg", "text": {"hk": "我覺得如果總是吃食堂的東西會很單調。我希望能讓大家露出哪怕一點笑容。這是我唯一能做到的事了……", "ja": "食堂でいつも食べているものじゃ、寂しいかなと思ったんです。少しでもみんなに、笑顔になってほしいんです。私にできることなんて、これくらいで……。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv04_ema007.ogg", "text": {"hk": "梅露露真是温柔啊……", "ja": "メルルちゃんは優しいね……。"}}
    ]
  },
  {
    "id": "ema_meruru_scrape",
    "pair": ["ema", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0101adv34_meruru001.ogg", "text": {"hk": "嗚、嗚嗚……大家好可怕……", "ja": "う、うぅ……皆さん怖いです……。"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv34_ema005.ogg", "text": {"hk": "梅露露，沒事的。我們要相信彼此，互相加油。", "ja": "メルルちゃん、大丈夫。ボクらは信じ合って頑張ろう。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0101adv34_meruru002.ogg", "text": {"hk": "嗯、嗯……謝謝你，艾瑪小姐。", "ja": "は、はい……ありがとうございます、エマさん。"}}
    ]
  },
  {
    "id": "ema_meruru_walk",
    "pair": ["ema", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0104adv01_meruru003.ogg", "text": {"hk": "……艾瑪小姐，我們要不去散散步？", "ja": "……エマさん、少しお散歩しませんか？"}},
      {"speaker": "ema", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv11_ema004.ogg", "text": {"hk": "當然可以呀！", "ja": "もちろん大丈夫だよ！"}},
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0104adv01_meruru006.ogg", "text": {"hk": "嗯……我們走吧，艾瑪小姐！", "ja": "はい……っ、行きましょう、エマさん！"}}
    ]
  },
  {
    "id": "hiro_anan_novel",
    "pair": ["hiro", "anan"],
    "turns": [
      {"speaker": "hiro", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv09_hiro006-0203adv09_hiro007.ogg", "text": {"hk": "你胸懷如此強大的意志，今後會有長足進步的。你將來不是要當文豪嗎？努力創作下一部作品就好。我很期待哦。", "ja": "それだけ大きな気持ちがあったのなら、君はこれからもっと成長する。君は将来文豪になるのだろう？次回作を頑張ればいい。期待しているよ。"}},
      {"speaker": "anan", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv09_anan007-0203adv09_anan008.ogg", "text": {"hk": "沒、沒錯……！吾輩終有一天會當上文豪。等、等着瞧吧……！下次吾輩一定會寫出一部讓所有人感動得說不出話的鉅作……！", "ja": "そ、そうだ……！わがはいはいずれ文豪になるのだ。み、見ていろ……！次こそ皆をあっと言わせる、大傑作を仕上げてみせる……！"}},
      {"speaker": "hiro", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv09_hiro008.ogg", "text": {"hk": "好。期待你的傑作。", "ja": "ああ。期待しているよ。"}}
    ]
  },
  {
    "id": "hiro_anan_mess",
    "pair": ["hiro", "anan"],
    "turns": [
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv06_anan009.ogg", "text": {"hk": "吾輩的筆在哪裏……天啓快要降臨了啊……", "ja": "わがはいのペンはどこだ……。天啓が降りてきそうだったのに……。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hiro_tidy.ogg", "text": {"hk": "你們應該把周圍收拾得更整潔一點。", "ja": "君たちはもっと周囲を綺麗に整理整頓するべきだな。"}},
      {"speaker": "anan", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv10_anan001.ogg", "text": {"hk": "少、少廢話……！", "ja": "う、うるさい……！"}}
    ]
  },
  {
    "id": "hiro_anan_offer",
    "pair": ["hiro", "anan"],
    "turns": [
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hiro_offer.ogg", "text": {"hk": "也讓我幫點忙吧。", "ja": "私にも何か手伝わせてほしい。"}},
      {"speaker": "anan", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv06_anan018.ogg", "text": {"hk": "……例如呢？幹甚麼好？", "ja": "……例えばなんだ？"}},
      {"speaker": "hiro", "posture": "smile", "audio": "/assets/audio/voice/dialogue/hiro_able.ogg", "text": {"hk": "基本上甚麼工作我都有信心做好。", "ja": "基本的にどんな作業でもこなす自信がある。"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201trial02_anan001.ogg", "text": {"hk": "……有道理。", "ja": "……一理ある。"}}
    ]
  },
  {
    "id": "hiro_noah_tree",
    "pair": ["hiro", "noah"],
    "turns": [
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv13_hiro024.ogg", "text": {"hk": "……喂，諾亞，你想幹甚麼？", "ja": "……おいノア、何をするつもりだ？"}},
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv13_noah001-0201adv13_noah002.ogg", "text": {"hk": "啊，希羅。嘿嘿，諾亞在想，如果把這棵樹塗得五顏六色一定會超級棒的。大家肯定會很高興的～！", "ja": "あ、ヒロちゃん。えへへ、あのね、この木をカラフルにしたらきっとすごいことになるなーって思うんだあ。絶対みんな大喜びだよ～！"}},
      {"speaker": "hiro", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0201adv13_hiro025.ogg", "text": {"hk": "駁回。", "ja": "却下。"}},
      {"speaker": "noah", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0201adv13_noah003.ogg", "text": {"hk": "欸～不行嗎～？明明一定會變得很漂亮的～", "ja": "えーダメかなー？ 絶対綺麗になるのにー。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv13_hiro026.ogg", "text": {"hk": "……快走吧。在圖書室要保持安靜。", "ja": "……早く出よう。図書室は静粛にするものだ。"}}
    ]
  },
  {
    "id": "hiro_noah_banned",
    "pair": ["hiro", "noah"],
    "turns": [
      {"speaker": "noah", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv08_noah007.ogg", "text": {"hk": "你看，乾淨了吧～！這樣可以了嗎？", "ja": "ほら、綺麗になったよ～！ これでいいかな？"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv08_hiro010.ogg", "text": {"hk": "嗯……是啊。那就這樣吧。", "ja": "まあ……そうだね。良しとしよう。"}},
      {"speaker": "noah", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0201adv08_noah008.ogg", "text": {"hk": "那諾亞就開始畫下一幅畫啦。", "ja": "じゃあ次の絵を描こうっと。"}},
      {"speaker": "hiro", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0201adv08_hiro011.ogg", "text": {"hk": "不行不行，你有沒有聽我說話？這裏禁止畫畫。", "ja": "いや待て待て、私の話を聞いていたか？ここでお絵描きは禁止だ。"}}
    ]
  },
  {
    "id": "hiro_noah_vacation",
    "pair": ["hiro", "noah"],
    "turns": [
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0203adv06_noah008.ogg", "text": {"hk": "啊，是希羅。希羅，你有沒有看到安安的筆？", "ja": "あ、ヒロちゃん。ヒロちゃん、アンアンちゃんのペン見なかった？"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv06_hiro003.ogg", "text": {"hk": "我才剛來，肯定沒看見啊。你們要把身邊收拾得更加整潔才行。", "ja": "今来たところで見ているわけないだろう。君たちはもっと周囲を綺麗に整理整頓するべきだな。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv06_noah009.ogg", "text": {"hk": "啊，真的，到處都亂糟糟的……", "ja": "あ、ほんとだ、めちゃくちゃ散らかってるね……。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv06_hiro004.ogg", "text": {"hk": "算了。正好我也在找有甚麼能幫忙的地方。我來幫你們收拾，你們就繼續做好自己的工作吧。", "ja": "まあいい。ちょうど手伝えることを探していたところだ。片付けは私の方でやってやる。君たちは制作を進めてくれ。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv06_noah010.ogg", "text": {"hk": "嘿嘿，希羅，謝謝你。對了，那個，諾亞我啊……", "ja": "えへへ、ありがとうヒロちゃん。そうだ、あのね、のあ……。"}}
    ]
  },
  {
    "id": "hiro_leia_stagehand",
    "pair": ["hiro", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv07_leia005.ogg", "text": {"hk": "讓我們一起創作出最精彩的舞台劇吧！", "ja": "みんなで、最高の舞台を作り上げよう！"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv07_hiro006.ogg", "text": {"hk": "……真是熱情四溢啊。", "ja": "……ずいぶん熱心だな。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_leia006.ogg", "text": {"hk": "因為我享受舞台啊。既然要做，就要做到最好。", "ja": "私は舞台に立つのが好きだからね。やるからには本気でやりたい。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hiro_offer.ogg", "text": {"hk": "也讓我幫點忙吧。", "ja": "私にも何か手伝わせてほしい。"}}
    ]
  },
  {
    "id": "hiro_leia_nogiveup",
    "pair": ["hiro", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0203adv05_leia013.ogg", "text": {"hk": "對了，希羅。", "ja": "ああ、ところでヒロくん。"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_hiro010.ogg", "text": {"hk": "變臉變得真快啊。怎麼有一種不祥的預感……", "ja": "切り替えが早いな。というか嫌な予感がするんだが……。"}},
      {"speaker": "leia", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv05_leia014.ogg", "text": {"hk": "我啊，還是想讓你也來演小仙子。", "ja": "君にもやはり妖精役をやってほしいと思うんだ。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv05_hiro011.ogg", "text": {"hk": "怎麼又是小仙子。", "ja": "妖精はもういいだろう。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv05_leia015.ogg", "text": {"hk": "可是你想想，小仙子們圍繞着我這個主演，是給周圍增色的角色！我認為這是舞台劇中非常重要的一點！", "ja": "しかし、主演である私の周囲を華やかに彩る妖精！これは劇にとってとても大切だと思うんだよ！"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_hiro012.ogg", "text": {"hk": "請容我拒絕。我再找找看有甚麼能幫忙的。", "ja": "遠慮しておく。他に手伝えることを探すことにするよ。"}}
    ]
  },
  {
    "id": "hiro_leia_rush",
    "pair": ["hiro", "leia"],
    "turns": [
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv07_hiro024.ogg", "text": {"hk": "我吃好了。", "ja": "ごちそうさま。"}},
      {"speaker": "leia", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0201adv07_leia007.ogg", "text": {"hk": "希羅，你不是已經吃完了嗎？", "ja": "ヒロくん、もう食べ終えたんじゃないのかい？"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv07_hiro025.ogg", "text": {"hk": "啊，這不是我的。是給城崎諾亞的。", "ja": "ああこれは私のじゃない。城ケ崎ノアの分だ。"}},
      {"speaker": "leia", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0201adv07_leia008-0201adv07_leia009.ogg", "text": {"hk": "啊……原來如此。你真是個體貼的人啊。", "ja": "ああ……なるほど。優しいんだね。"}}
    ]
  },
  {
    "id": "hiro_miria_practice",
    "pair": ["hiro", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv07_miria006.ogg", "text": {"hk": "看，拍得很可愛哦。", "ja": "はいっ、可愛く撮れてるよ。"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv07_hiro003.ogg", "text": {"hk": "……你這是想幹甚麼？", "ja": "……どういうつもりかな？"}},
      {"speaker": "miria", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv07_miria007.ogg", "text": {"hk": "突、突然給你拍照，對不起！最近大叔我有點沉迷攝影嘛。", "ja": "い、いきなりごめんね！最近おじさん、写真を撮るのにハマってて。"}}
    ]
  },
  {
    "id": "hiro_miria_gentle",
    "pair": ["hiro", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv14_miria001.ogg", "text": {"hk": "咦？希羅你怎麼了？", "ja": "あれっ？ヒロちゃんどうしたの？"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv14_hiro002.ogg", "text": {"hk": "……是諾亞。", "ja": "……ノアが。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_isee.ogg", "text": {"hk": "啊～原來如此。", "ja": "あー、なるほど。"}}
    ]
  },
  {
    "id": "hiro_miria_rest",
    "pair": ["hiro", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv12_miria002.ogg", "text": {"hk": "欸、那個，希羅啊。是不是該休息一下比較好？這樣下去會凍僵的……", "ja": "ね、ねぇヒロちゃん。一度休んだ方がいいんじゃないかな？凍えちゃうよ……。"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/hiro_yes.ogg", "text": {"hk": "啊、啊啊，說得也是。", "ja": "あ、ああそうだな。"}},
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/miria_bed.ogg", "text": {"hk": "嗚嗚，好想窩在暖暖的被窩裏。", "ja": "うぅ、布団でぬくぬくしたい。"}}
    ]
  },
  {
    "id": "hiro_margo_kind",
    "pair": ["hiro", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv14_margo003.ogg", "text": {"hk": "我之前好像有點誤會希羅了呢。你其實很體貼的。", "ja": "私、ヒロちゃんのこと少し誤解していたみたい。とっても優しいのね。"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0201adv14_hiro003.ogg", "text": {"hk": "我只是在說理所當然的事情。", "ja": "私は当たり前のことを言ってるだけだ。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_thanks.ogg", "text": {"hk": "真的很謝謝你。", "ja": "本当にありがとう。"}}
    ]
  },
  {
    "id": "hiro_margo_cards",
    "pair": ["hiro", "margo"],
    "turns": [
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv08_hiro001.ogg", "text": {"hk": "這到底是怎麼回事……", "ja": "一体なんだ、これは……。"}},
      {"speaker": "margo", "posture": "default", "audio": "/assets/audio/voice/dialogue/0105trial09_margo012.ogg", "text": {"hk": "是【占卜】……怎麼了？", "ja": "【占い】……だけど？"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv14_hiro014.ogg", "text": {"hk": "嗯……挺有意思的。能不能給我演示一下？", "ja": "ふうん……興味があるな。一度やってみせてくれないか。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103trial07_margo006.ogg", "text": {"hk": "當然可以。", "ja": "ええ、いいわよ。"}}
    ]
  },
  {
    "id": "hiro_margo_escort",
    "pair": ["hiro", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_escort.ogg", "text": {"hk": "……你有本事當我的護花使者嗎？", "ja": "……あなたに私のエスコートができるかしら？"}},
      {"speaker": "hiro", "posture": "smile", "audio": "/assets/audio/voice/dialogue/hiro_able.ogg", "text": {"hk": "基本上甚麼工作我都有信心做好。", "ja": "基本的にどんな作業でもこなす自信がある。"}},
      {"speaker": "margo", "posture": "blush", "audio": "/assets/audio/voice/dialogue/margo_glad.ogg", "text": {"hk": "哎呀哎呀，你肯奉陪，我真高興♡", "ja": "あらあら、ノッてきてくれて嬉しいわ♡"}}
    ]
  },
  {
    "id": "hiro_nanoka_bush",
    "pair": ["hiro", "nanoka"],
    "turns": [
      {"speaker": "hiro", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv09_hiro003.ogg", "text": {"hk": "又是你啊。難道說你的愛好就是從樹叢裏冒出來？", "ja": "また君か。もしかして、茂みから出てくるのが趣味か？"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka001.ogg", "text": {"hk": "我可沒有那種癖好。", "ja": "別に、そういうわけじゃない。"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv09_hiro004.ogg", "text": {"hk": "那麼，你是又想觸碰我了嗎？", "ja": "じゃあ、また私に触れようとしたのかな。"}},
      {"speaker": "nanoka", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka002-0202adv09_nanoka003.ogg", "text": {"hk": "……不。只是碰巧遇見你罷了。我剛才在找東西，然後……", "ja": "……いいえ。たまたまよ。探し物をしてて、それで……。"}}
    ]
  },
  {
    "id": "hiro_nanoka_looks",
    "pair": ["hiro", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka006.ogg", "text": {"hk": "你，這是在……？", "ja": "あなた、何を……？"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv09_hiro009.ogg", "text": {"hk": "你不是在找東西嗎？那我得幫你找到。", "ja": "何をって、探し物があるんだろう？ならば見つけないと。"}},
      {"speaker": "nanoka", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka007.ogg", "text": {"hk": "……你不問原因嗎？", "ja": "……事情を聞かないの？"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv09_hiro010.ogg", "text": {"hk": "你不想說的話，我也不會多過問。畢竟我也有不願提起的過去。", "ja": "言いたくないことを無理に聞き出すつもりはない。私にも話したくない過去はある。"}},
      {"speaker": "nanoka", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka008.ogg", "text": {"hk": "……哦。", "ja": "……そう。"}}
    ]
  },
  {
    "id": "hiro_nanoka_sugar",
    "pair": ["hiro", "nanoka"],
    "turns": [
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/hiro_sugar.ogg", "text": {"hk": "至少想補充一點糖分。", "ja": "せめて糖分がほしいな。"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka013-0202adv09_nanoka014.ogg", "text": {"hk": "糖分……嗯。……我啊，其實很喜歡做點心。", "ja": "糖分……ね。……私、お菓子を作るのが好きなの。"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0201adv16_hiro004.ogg", "text": {"hk": "……我運動能力還可以吧。", "ja": "……運動は得意なんだ。"}}
    ]
  },
  {
    "id": "hiro_alisa_nap",
    "pair": ["hiro", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv07_alisa001.ogg", "text": {"hk": "好，差不多了。", "ja": "よし、こんなもんか。"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv07_hiro011.ogg", "text": {"hk": "你在做甚麼？", "ja": "何をしているのかな。"}},
      {"speaker": "alisa", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0202adv07_alisa002.ogg", "text": {"hk": "這都看不出嗎。我在做吊牀。", "ja": "見ればわかんだろ。ハンモックを作ってんだよ。"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv07_hiro012.ogg", "text": {"hk": "……為甚麼要做這個？", "ja": "……なんのために？"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv07_alisa003-0202adv07_alisa004.ogg", "text": {"hk": "哈？當然是用來睡覺的啊。", "ja": "は？寝るために決まってんだろ。"}}
    ]
  },
  {
    "id": "hiro_alisa_courtyard",
    "pair": ["hiro", "alisa"],
    "turns": [
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_hiro001.ogg", "text": {"hk": "你不打算參加舞台劇製作嗎？", "ja": "君は劇の制作には参加しないのか？"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_alisa001.ogg", "text": {"hk": "誰要幹那種事。", "ja": "するわけねえだろ。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv05_hiro002.ogg", "text": {"hk": "為甚麼？你應該多提升自己和他人的協作能力。", "ja": "何故？ もう少し協調性を持つべきだ。"}},
      {"speaker": "alisa", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv05_alisa002.ogg", "text": {"hk": "嘖……煩不煩啊。而且說回來，你一開始不是也反對嗎。", "ja": "チッ……うるせえな。大体、おめえだって最初は否定的だっただろ。"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv05_hiro003.ogg", "text": {"hk": "是啊。但是，我現在認為這是有必要的。", "ja": "そうだな。だけど、今はやるべきだと感じている。"}}
    ]
  },
  {
    "id": "hiro_alisa_deal",
    "pair": ["hiro", "alisa"],
    "turns": [
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hiro_cooperate.ogg", "text": {"hk": "來幫忙。", "ja": "協力しろ。"}},
      {"speaker": "alisa", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102trial12_alisa002.ogg", "text": {"hk": "……我無所謂。", "ja": "……ウチはいいぜ。"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0201adv24_hiro003.ogg", "text": {"hk": "……謝謝。我應該向你們好好表達謝意才對。", "ja": "……ありがとう。礼は正しく伝えるべきだろうな。"}}
    ]
  },
  {
    "id": "hiro_sherry_laundry",
    "pair": ["hiro", "sherry"],
    "turns": [
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205adv04_hiro009.ogg", "text": {"hk": "辛苦。", "ja": "ご苦労。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv08_sherry006.ogg", "text": {"hk": "啊，希羅！嗯哼！我們在洗衣服哦！", "ja": "あっ、ヒロさん！えっへん！ 私たち洗濯をしているんですよ！"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv08_hiro002.ogg", "text": {"hk": "看起來是這樣呢。", "ja": "そのようだな。"}}
    ]
  },
  {
    "id": "hiro_sherry_explore",
    "pair": ["hiro", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv21_sherry002.ogg", "text": {"hk": "難得的自由時間，要不要和我一起去探索一下！？", "ja": "せっかくの自由時間ですし、私と探索をしませんか！？"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv21_hiro007.ogg", "text": {"hk": "我拒絕。", "ja": "断る。"}},
      {"speaker": "sherry", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0201adv21_sherry003.ogg", "text": {"hk": "啊……？", "ja": "はー……？"}}
    ]
  },
  {
    "id": "hiro_sherry_soccer",
    "pair": ["hiro", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv12_sherry001.ogg", "text": {"hk": "希羅！希羅！要不要一起踢冰球！很好玩的哦……！", "ja": "ヒロさんヒロさん！一緒にやりませんか氷サッカー！楽しいですよー！"}},
      {"speaker": "hiro", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0204adv12_hiro013.ogg", "text": {"hk": "不許玩。", "ja": "遊ぶな。"}},
      {"speaker": "sherry", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/sherry_sorry.ogg", "text": {"hk": "對不起嘛～！", "ja": "ごめんなさい～！"}}
    ]
  },
  {
    "id": "hiro_hanna_chores",
    "pair": ["hiro", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv08_hanna008.ogg", "text": {"hk": "希羅要是有空的話也給我來幫忙！", "ja": "ヒロさんも、一緒にいるなら手伝えですわ！"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv08_hiro003-0203adv08_hiro004.ogg", "text": {"hk": "欸？為甚麼連我也要洗衣服？", "ja": "え？何故私まで？"}},
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv08_hanna009.ogg", "text": {"hk": "自己穿的衣服，就應該自己洗自己晾！這不是理所當然的嗎！", "ja": "自分で着るものなんですから、ちゃんと自分で洗って自分で干す！当たり前のことでしょう？"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv08_hiro005.ogg", "text": {"hk": "……這麼一說，我確實也無話可說。", "ja": "……そう言われると返す言葉もないな。"}}
    ]
  },
  {
    "id": "hiro_hanna_washing",
    "pair": ["hiro", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0203trial10_hanna005.ogg", "text": {"hk": "……希羅，你沒有洗過衣服嗎！？", "ja": "……ヒロさん、お洗濯したことないんですの！？"}},
      {"speaker": "hiro", "posture": "smile", "audio": "/assets/audio/voice/dialogue/hiro_able.ogg", "text": {"hk": "基本上甚麼工作我都有信心做好。", "ja": "基本的にどんな作業でもこなす自信がある。"}},
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv08_hanna008.ogg", "text": {"hk": "希羅要是有空的話也給我來幫忙！", "ja": "ヒロさんも、一緒にいるなら手伝えですわ！"}},
      {"speaker": "hiro", "posture": "blush", "audio": "/assets/audio/voice/dialogue/hiro_yes.ogg", "text": {"hk": "啊、啊啊，說得也是。", "ja": "あ、ああそうだな。"}}
    ]
  },
  {
    "id": "hiro_coco_studio",
    "pair": ["hiro", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv08_coco015.ogg", "text": {"hk": "這裏隔音很好，可能是因為牆壁厚吧。所以我想試着在這裏播一次看看。", "ja": "ここ壁が厚いのか、音漏れしないんだよね。だから１回試しにやってみようかと思って。"}},
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv08_hiro011.ogg", "text": {"hk": "……可是說不定會有人來淋浴啊。", "ja": "……シャワーを浴びに来る人がいるんじゃないか。"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv08_coco016-0202adv08_coco017-0202adv08_coco018.ogg", "text": {"hk": "這個時間不會有人來啦！而且要是真有人來我就不播了。行了，別礙事，走開走開！還是說你想和我一起播？", "ja": "こんな時間にいないって！それに来たらやめるし。ほら、邪魔だから行った行った！それとも一緒に配信する？"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv08_hiro012.ogg", "text": {"hk": "……不必了。", "ja": "……遠慮しておく。"}}
    ]
  },
  {
    "id": "hiro_coco_review",
    "pair": ["hiro", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv16_coco005.ogg", "text": {"hk": "哇，真討厭。話說回來，希羅親有在看我的直播嗎？我從到這第一天就在播了哦。", "ja": "うわウッザ。つかさ、ヒロっちあてぃしの配信見てくれてる～？初日からやってんだけど。"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv16_hiro034.ogg", "text": {"hk": "直播……嗯，看過了。", "ja": "配信……ああ、見たよ。"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0201adv16_coco006.ogg", "text": {"hk": "就這麼點感想啊。", "ja": "感想そんだけかよ。"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv16_hiro035.ogg", "text": {"hk": "沒甚麼特別的感想。", "ja": "特に思うところがなかった。"}}
    ]
  },
  {
    "id": "hiro_meruru_nurse",
    "pair": ["hiro", "meruru"],
    "turns": [
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv14_hiro008.ogg", "text": {"hk": "既然瑪格睡着了，你也稍微休息一下吧。", "ja": "マーゴが寝ているのだから、君も少し休むといい。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0201adv14_meruru006.ogg", "text": {"hk": "啊，我絕對沒有覺得麻煩……！是我自願的……！", "ja": "あっ、決して嫌とかじゃありません……！好きでやってるんです……！"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hiro_offer.ogg", "text": {"hk": "也讓我幫點忙吧。", "ja": "私にも何か手伝わせてほしい。"}}
    ]
  },
  {
    "id": "hiro_meruru_delivery",
    "pair": ["hiro", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0205adv04_meruru001.ogg", "text": {"hk": "那、那個，希羅小姐，我拿來了……這個……", "ja": "あ、あの、ヒロさん、持ってきました……。これを……。"}},
      {"speaker": "hiro", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205adv04_hiro009.ogg", "text": {"hk": "辛苦。", "ja": "ご苦労。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/meruru_glad.ogg", "text": {"hk": "我非常高興。", "ja": "私、とっても嬉しいです。"}}
    ]
  },
  {
    "id": "hiro_meruru_quiet",
    "pair": ["hiro", "meruru"],
    "turns": [
      {"speaker": "hiro", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv14_hiro010.ogg", "text": {"hk": "安安沒甚麼問題吧？", "ja": "アンアンに心配はないのか？"}},
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0201adv14_meruru009-0201adv14_meruru010.ogg", "text": {"hk": "那個……她有點發燒，可能是因為環境劇烈變化導致疲勞過度。雖然有點擔心……但休息一下應該就會好起來的。", "ja": "えっと……微熱が出ていて、環境の劇的変化で疲れが大きいのだと思います。心配ですけど……少し休めば良くなるかと。"}},
      {"speaker": "hiro", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv14_hiro011.ogg", "text": {"hk": "這樣啊。那最好不要太吵鬧。瑪格也睡着了，我們出去吧。", "ja": "そう。それならあまりうるさくするのは良くないな。マーゴも眠ったようだし、私たちは出よう。"}}
    ]
  },
  {
    "id": "anan_noah_blank",
    "pair": ["anan", "noah"],
    "turns": [
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv06_anan017.ogg", "text": {"hk": "可是……完全寫不下去……", "ja": "しかし……筆が進まない……。"}},
      {"speaker": "noah", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv06_noah016.ogg", "text": {"hk": "嗯……不在狀態的時候索性找其他事情幹，轉換一下心情也挺好的吧？", "ja": "うーん、こういう時は思い切って、別のことやるのもいいんじゃないかなぁ？"}},
      {"speaker": "anan", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv06_anan018.ogg", "text": {"hk": "……例如呢？幹甚麼好？", "ja": "……例えばなんだ？"}},
      {"speaker": "noah", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv06_noah017.ogg", "text": {"hk": "嗯……幹你喜歡的事就好哦。安安喜歡幹甚麼呢？", "ja": "んー、好きなことでいいんだよ。アンアンちゃんは何が好きなの？"}},
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv06_anan019.ogg", "text": {"hk": "……吾輩喜歡寫小說。", "ja": "……わがはいは、小説を書くのが好きだ。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv06_noah018.ogg", "text": {"hk": "這個好！諾亞，想看安安寫的小說～", "ja": "いいね！アンアンちゃんの小説、読んでみたいなぁ～。"}}
    ]
  },
  {
    "id": "anan_noah_laugh",
    "pair": ["anan", "noah"],
    "turns": [
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv20_noah014.ogg", "text": {"hk": "……謝謝你，安安！", "ja": "……アンアンちゃん、ありがとー！"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv20_anan015-0202adv20_anan016-0202adv20_anan017.ogg", "text": {"hk": "……你還是笑起來更好看。和吾輩一起，體驗更多快樂的事吧。吾輩會帶給諾亞很多很多笑容的。", "ja": "……笑っているノアの方がいい。わがはいと、楽しいことをたくさんしよう。わがはいが、ノアをたくさん笑わせてやる。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv20_noah015.ogg", "text": {"hk": "嗯！", "ja": "うんっ"}}
    ]
  },
  {
    "id": "anan_noah_prank",
    "pair": ["anan", "noah"],
    "turns": [
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv14_anan001.ogg", "text": {"hk": "……怎麼樣？很好玩對吧！", "ja": "……どうだ？ 面白いだろう！"}},
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0203adv14_noah002-0203adv14_noah003.ogg", "text": {"hk": "嗯嗯嗯！這肯定能嚇到大家！安安真厲害！諾亞可想不出來這種惡作劇。", "ja": "うんうんうん！みんなびっくりすると思う！アンアンちゃんってすごいね！そんなイタズラ、のあ思いつけなかった。"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv14_anan002.ogg", "text": {"hk": "哼哼。", "ja": "ふふん。"}}
    ]
  },
  {
    "id": "anan_leia_thunder",
    "pair": ["anan", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv15_leia001.ogg", "text": {"hk": "剛才那個聲音好大啊……！", "ja": "今の音すごかったね……！"}},
      {"speaker": "anan", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv15_anan001.ogg", "text": {"hk": "是不是有雷劈在附近了。", "ja": "雷が近くに落ちたのではないか。"}},
      {"speaker": "leia", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv05_leia005.ogg", "text": {"hk": "結果我們也全身濕透了啊……", "ja": "結局私たちもずぶ濡れになってしまったね……。"}}
    ]
  },
  {
    "id": "anan_leia_script",
    "pair": ["anan", "leia"],
    "turns": [
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv02_anan003.ogg", "text": {"hk": "劇本……我跟米莉亞已經寫出來了一部分。", "ja": "脚本……ミリアと少しだけ書いた。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv02_leia013-leia_script.ogg", "text": {"hk": "噢噢，安安，米莉亞，謝謝你們！真是一份精彩的劇本！", "ja": "おお、ありがとうアンアンくん、ミリアくん！本当に素晴らしい台本だよ！"}},
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203bad01_anan003.ogg", "text": {"hk": "別抱那麼大的期待。", "ja": "あまり期待はするな。"}}
    ]
  },
  {
    "id": "anan_leia_cast",
    "pair": ["anan", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0203adv02_leia020.ogg", "text": {"hk": "請你務必跟我一同站上舞台！", "ja": "ぜひ私と一緒に舞台に立ってほしい！"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205trial14_anan003.ogg", "text": {"hk": "……吾輩拒絕。", "ja": "……断る。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_nogiveup.ogg", "text": {"hk": "不過，我可不會放棄哦……呵呵呵。", "ja": "けど、私は諦めないよ……ふふふ。"}}
    ]
  },
  {
    "id": "anan_miria_blocked",
    "pair": ["anan", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "greet", "audio": "/assets/audio/voice/dialogue/miria_script.ogg", "text": {"hk": "劇本寫得出來嗎？", "ja": "脚本は書けそう？"}},
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv06_anan017.ogg", "text": {"hk": "可是……完全寫不下去……", "ja": "しかし……筆が進まない……。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_movie.ogg", "text": {"hk": "要不要跟大叔一起看齣電影？", "ja": "おじさんといっしょに映画でも見る？"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_go.ogg", "text": {"hk": "…………去。", "ja": "…………いく。"}}
    ]
  },
  {
    "id": "anan_miria_friends",
    "pair": ["anan", "miria"],
    "turns": [
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102trial08_anan025.ogg", "text": {"hk": "……米莉亞願意陪吾輩一起看電影。", "ja": "……ミリアはわがはいと一緒に、映画を見てくれたのだ。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205adv07_miria003.ogg", "text": {"hk": "回去之後，我們也還是朋友吧？", "ja": "帰った後も、おじさんたちは友だちだよね？"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_yes.ogg", "text": {"hk": "……說得也是。", "ja": "……そうだな。"}}
    ]
  },
  {
    "id": "anan_miria_draft",
    "pair": ["anan", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv09_miria001.ogg", "text": {"hk": "安安，劇本已經沒有甚麼需要修改的地方了對吧？", "ja": "アンアンちゃん、台本で直したほうがいい部分とか、もうないよね？"}},
      {"speaker": "anan", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201trial06_anan008.ogg", "text": {"hk": "……好了。", "ja": "……よし、と。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_wow.ogg", "text": {"hk": "好厲害啊……", "ja": "すごいね……。"}}
    ]
  },
  {
    "id": "anan_margo_reader",
    "pair": ["anan", "margo"],
    "turns": [
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv06_anan019.ogg", "text": {"hk": "……吾輩喜歡寫小說。", "ja": "……わがはいは、小説を書くのが好きだ。"}},
      {"speaker": "margo", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/margo_goon.ogg", "text": {"hk": "原來如此，然後呢？", "ja": "なるほど、それで？"}},
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203bad01_anan002.ogg", "text": {"hk": "……要是你們想看，吾輩也不是不能給你們看……", "ja": "……読みたいと言うなら、読ませてやらないこともない……。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103trial07_margo006.ogg", "text": {"hk": "當然可以。", "ja": "ええ、いいわよ。"}}
    ]
  },
  {
    "id": "anan_margo_solitude",
    "pair": ["anan", "margo"],
    "turns": [
      {"speaker": "anan", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0205trial17_anan005.ogg", "text": {"hk": "吾輩真正渴望的是深遠的孤獨與靜寂……！", "ja": "わがはいが真に欲するは深遠なる孤独と静寂……！"}},
      {"speaker": "margo", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/margo_canyou.ogg", "text": {"hk": "你做得到嗎？", "ja": "あなたにそれができる？"}},
      {"speaker": "anan", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0205trial17_anan007.ogg", "text": {"hk": "不要干涉吾輩！", "ja": "わがはいに干渉するな！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205trial09_margo022.ogg", "text": {"hk": "……呵呵呵♡", "ja": "……ふふふ♡"}}
    ]
  },
  {
    "id": "anan_margo_cards",
    "pair": ["anan", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "default", "audio": "/assets/audio/voice/dialogue/0105trial09_margo012.ogg", "text": {"hk": "是【占卜】……怎麼了？", "ja": "【占い】……だけど？"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/anan_omen.ogg", "text": {"hk": "……真是好兆頭。", "ja": "……縁起がいい。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102trial06_margo016.ogg", "text": {"hk": "呵呵，謝謝你♡", "ja": "ふふ、ありがと♡"}}
    ]
  },
  {
    "id": "anan_nanoka_quiet",
    "pair": ["anan", "nanoka"],
    "turns": [
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205trial17_anan001.ogg", "text": {"hk": "吾輩只是想安靜地生活！", "ja": "わがはいは静かに暮らしたいだけだ！"}},
      {"speaker": "nanoka", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0102trial01_nanoka002.ogg", "text": {"hk": "……我也是。", "ja": "……私もそうね。"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203bad01_anan005.ogg", "text": {"hk": "……哦。", "ja": "……ほう。"}}
    ]
  },
  {
    "id": "anan_nanoka_baking",
    "pair": ["anan", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "anan", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201trial12_anan001.ogg", "text": {"hk": "……嗯。", "ja": "……ふむ。"}},
      {"speaker": "nanoka", "posture": "guide", "audio": "/assets/audio/voice/dialogue/nanoka_supply.ogg", "text": {"hk": "材料的話，我可以弄到手。", "ja": "材料なら、調達できる。"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/anan_omen.ogg", "text": {"hk": "……真是好兆頭。", "ja": "……縁起がいい。"}}
    ]
  },
  {
    "id": "anan_nanoka_novel",
    "pair": ["anan", "nanoka"],
    "turns": [
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv06_anan019.ogg", "text": {"hk": "……吾輩喜歡寫小說。", "ja": "……わがはいは、小説を書くのが好きだ。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102trial08_nanoka010.ogg", "text": {"hk": "是嗎，真叫人期待。", "ja": "そう、楽しみね。"}},
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203bad01_anan003.ogg", "text": {"hk": "別抱那麼大的期待。", "ja": "あまり期待はするな。"}}
    ]
  },
  {
    "id": "anan_alisa_thirsty",
    "pair": ["anan", "alisa"],
    "turns": [
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_thirsty.ogg", "text": {"hk": "……吾輩口渴了。", "ja": "……わがはいは喉が乾いている。"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/alisa_food.ogg", "text": {"hk": "要不要我從食堂拿點甚麼給你？", "ja": "食堂からなんか持ってきてやろうか？"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_yes.ogg", "text": {"hk": "……說得也是。", "ja": "……そうだな。"}}
    ]
  },
  {
    "id": "anan_alisa_curfew",
    "pair": ["anan", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0204adv10_alisa002.ogg", "text": {"hk": "嘖，該回去了。", "ja": "チッ、部屋に戻る時間だ。"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102trial01_anan010.ogg", "text": {"hk": "……回去吧。", "ja": "……戻ろう。"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/alisa_ok.ogg", "text": {"hk": "……知道了啦。", "ja": "……わかったよ。"}}
    ]
  },
  {
    "id": "anan_sherry_soccer",
    "pair": ["anan", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv01_sherry002.ogg", "text": {"hk": "今天，我打算和大家一起玩點甚麼！", "ja": "今日はみなさんと遊ぼうと思いまして！"}},
      {"speaker": "anan", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv06_anan018.ogg", "text": {"hk": "……例如呢？幹甚麼好？", "ja": "……例えばなんだ？"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_soccer.ogg", "text": {"hk": "要不要一起玩冰上足球？很好玩的哦！", "ja": "一緒にやりませんか氷サッカー！楽しいですよー！"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205trial14_anan003.ogg", "text": {"hk": "……吾輩拒絕。", "ja": "……断る。"}}
    ]
  },
  {
    "id": "anan_sherry_broom",
    "pair": ["anan", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv12_sherry012.ogg", "text": {"hk": "這把掃帚可是承載着全人類的夢想！", "ja": "このほうきには全人類の夢がつまってるんです！"}},
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv06_anan015.ogg", "text": {"hk": "……吾輩也想在天上飛。", "ja": "……わがはいだって空を飛びたい。"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_letsgo.ogg", "text": {"hk": "那麼那麼，馬上出發吧！", "ja": "ではでは早速行きましょう！"}}
    ]
  },
  {
    "id": "anan_sherry_advice",
    "pair": ["anan", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0102adv04_sherry003.ogg", "text": {"hk": "不過話說回來，我看不懂這本書耶。", "ja": "それにしてもこの本私には読めないみたいです。"}},
      {"speaker": "anan", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202trial04_anan005.ogg", "text": {"hk": "……沒必要考慮得太複雜。", "ja": "……難しいことを考える必要はない。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/sherry_haughty.ogg", "text": {"hk": "……嗚哇～～這麼高高在上，真是謝謝你啦！", "ja": "……ウワ～～上から目線でありがとうございます！"}}
    ]
  },
  {
    "id": "anan_hanna_costume",
    "pair": ["anan", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0204adv04_hanna012.ogg", "text": {"hk": "如果真的要演舞台劇，服裝還需要再做些調整呢……", "ja": "舞台をやるつもりなら、もう少し衣装も手直ししないといけませんし……っ"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205adv07_anan001.ogg", "text": {"hk": "……吾輩要求的不是彩虹色，應該是暗黑城堡才對。", "ja": "……わがはいは虹ではなく、暗黒城みたいにしたいと要望したはず。"}},
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0203trial10_hanna007.ogg", "text": {"hk": "求你千萬住手～！！", "ja": "それはやめて欲しいですわ～！！"}}
    ]
  },
  {
    "id": "anan_hanna_teaparty",
    "pair": ["anan", "hanna"],
    "turns": [
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_thirsty.ogg", "text": {"hk": "……吾輩口渴了。", "ja": "……わがはいは喉が乾いている。"}},
      {"speaker": "hanna", "posture": "greet", "audio": "/assets/audio/voice/dialogue/hanna_teaparty.ogg", "text": {"hk": "約好了要開茶會的哦！", "ja": "お茶会をする約束ですわ！"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_go.ogg", "text": {"hk": "…………去。", "ja": "…………いく。"}}
    ]
  },
  {
    "id": "anan_hanna_praise",
    "pair": ["anan", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/hanna_sew.ogg", "text": {"hk": "我本來的興趣就是縫紉呢。", "ja": "元々お裁縫が趣味ですのよ。"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203bad01_anan007.ogg", "text": {"hk": "不管看幾次都覺得好厲害。", "ja": "何度見てもすごい。"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv02_hanna008.ogg", "text": {"hk": "哼、哼……！這麼明顯的奉承，人家才不會高興呢！", "ja": "ふ、ふんっ……！見え透いたお世辞を言われたって、嬉しくもなんともないですわ！"}}
    ]
  },
  {
    "id": "anan_coco_hobby",
    "pair": ["anan", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_hobby.ogg", "text": {"hk": "我的興趣就是為推應援哦。", "ja": "あてぃしは推し活が趣味なのね。"}},
      {"speaker": "anan", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv06_anan019.ogg", "text": {"hk": "……吾輩喜歡寫小說。", "ja": "……わがはいは、小説を書くのが好きだ。"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/coco_hot.ogg", "text": {"hk": "直播效果肯定很好嘛！", "ja": "配信ウケしそーじゃん！"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201trial06_anan005.ogg", "text": {"hk": "……那又怎樣？", "ja": "……それがどうした？"}}
    ]
  },
  {
    "id": "anan_coco_worn",
    "pair": ["anan", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0105adv05_coco001.ogg", "text": {"hk": "快點結束吧～，我已經累趴下啦～", "ja": "さっさと終わらせようぜ～、あてぃしもうへとへと～。"}},
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/anan_tired.ogg", "text": {"hk": "吾輩已經累壞了……", "ja": "わがはいはもうへとへとだ……。"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_otsu.ogg", "text": {"hk": "辛苦啦～", "ja": "おつかれ～。"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102trial01_anan010.ogg", "text": {"hk": "……回去吧。", "ja": "……戻ろう。"}}
    ]
  },
  {
    "id": "anan_coco_stream",
    "pair": ["anan", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/coco_chat.ogg", "text": {"hk": "我想着要不要開個閒聊直播～……！", "ja": "雑談配信でもしようかと思って～……！"}},
      {"speaker": "anan", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0205trial17_anan007.ogg", "text": {"hk": "不要干涉吾輩！", "ja": "わがはいに干渉するな！"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/coco_noask.ogg", "text": {"hk": "我又沒有拜託你！", "ja": "あてぃし頼んでねーし！"}}
    ]
  },
  {
    "id": "anan_meruru_tea",
    "pair": ["anan", "meruru"],
    "turns": [
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_thirsty.ogg", "text": {"hk": "……吾輩口渴了。", "ja": "……わがはいは喉が乾いている。"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv14_meruru011.ogg", "text": {"hk": "安安小姐，我這就給你倒茶……！", "ja": "アンアンさん、私が今お茶をお出ししますね……！"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/anan_yes.ogg", "text": {"hk": "……說得也是。", "ja": "……そうだな。"}}
    ]
  },
  {
    "id": "anan_meruru_rest",
    "pair": ["anan", "meruru"],
    "turns": [
      {"speaker": "anan", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv06_anan017.ogg", "text": {"hk": "可是……完全寫不下去……", "ja": "しかし……筆が進まない……。"}},
      {"speaker": "meruru", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0102adv06_meruru005.ogg", "text": {"hk": "不、不要太勉強自己哦……？要是累了就休息一下吧。", "ja": "む、無理はしないでくださいね……？疲れたらいつでも休んでください。"}},
      {"speaker": "anan", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102trial01_anan003.ogg", "text": {"hk": "……嗯。", "ja": "……うん。"}}
    ]
  },
  {
    "id": "anan_meruru_pantry",
    "pair": ["anan", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0103adv15_meruru002.ogg", "text": {"hk": "快、快看，這裏有好多罐頭……！", "ja": "み、見てください、缶詰がたくさんあります……！"}},
      {"speaker": "anan", "posture": "smile", "audio": "/assets/audio/voice/dialogue/anan_omen.ogg", "text": {"hk": "……真是好兆頭。", "ja": "……縁起がいい。"}},
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv15_meruru003.ogg", "text": {"hk": "如果能找到麪粉和白糖的話，就可以做點心和麪包了……！", "ja": "小麦粉や砂糖があれば、お菓子やパンなんかも作れます……！"}}
    ]
  },
  {
    "id": "noah_leia_backdrop",
    "pair": ["noah", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_leia002-0202adv07_leia003.ogg", "text": {"hk": "這是舞台背景的草圖。是諾亞幫忙畫的。如何？畫得很美吧？諾亞簡直是靈感之神！", "ja": "舞台の背景イメージだよ。ノアくんに描いてもらったんだ。どうだい？ 素晴らしいだろう？ノアくんはセンスの塊だ！"}},
      {"speaker": "noah", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv07_noah001.ogg", "text": {"hk": "欸嘿嘿，說得諾亞都不好意思了～", "ja": "えへへ照れちゃうなー。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_thanks.ogg", "text": {"hk": "真的很感謝你。", "ja": "本当にありがとう。"}}
    ]
  },
  {
    "id": "noah_leia_acting",
    "pair": ["noah", "leia"],
    "turns": [
      {"speaker": "leia", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv07_leia008.ogg", "text": {"hk": "真的嗎！？", "ja": "本当かい！？"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_noah006.ogg", "text": {"hk": "太好啦，蕾雅。", "ja": "やったねー、レイアちゃん。"}},
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv07_leia009-0202adv07_leia010.ogg", "text": {"hk": "嗯，我越來越有幹勁了。「那就與我同行吧，前往那夢想誕生之地！在那裏，連時間都無法將我們束縛！」", "ja": "ああ、ますます意欲が湧いてきたよ。『なら僕と行こう。夢がいっぱいで、時間になんて縛られない場所へ！』。"}},
      {"speaker": "noah", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv07_noah007.ogg", "text": {"hk": "好厲害！真的像變了個人一樣！", "ja": "すごーい！ほんとにレイアちゃんじゃないみたい！"}}
    ]
  },
  {
    "id": "noah_miria_movie",
    "pair": ["noah", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv14_miria012.ogg", "text": {"hk": "……那諾亞要不要和大叔我一起看電影呀？", "ja": "……じゃあノアちゃん、おじさんといっしょに映画でも見る？"}},
      {"speaker": "noah", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv14_noah006.ogg", "text": {"hk": "……電影？", "ja": "……映画？"}},
      {"speaker": "miria", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv14_miria013.ogg", "text": {"hk": "嗯。是個在街頭牆壁上塗鴉的街頭藝術家的故事。", "ja": "うん。街の壁に落書きする、ストリートアーティストの話。"}},
      {"speaker": "noah", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv14_noah007.ogg", "text": {"hk": "……感覺很無聊。", "ja": "……面白くなさそう。"}},
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv14_miria014.ogg", "text": {"hk": "那你想被希羅教訓？", "ja": "じゃあヒロちゃんにお説教される？"}},
      {"speaker": "noah", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0202adv14_noah008.ogg", "text": {"hk": "……諾亞要看電影。", "ja": "……映画見る。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv14_miria015.ogg", "text": {"hk": "好嘞，那我們就去看電影吧。大叔我會給你解說的。", "ja": "よし、じゃあ見ようか。おじさんが解説してあげるよ。"}}
    ]
  },
  {
    "id": "noah_miria_mischief",
    "pair": ["noah", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv14_miria003.ogg", "text": {"hk": "……哈哈我懂了。是不是被希羅教訓了呀。諾亞幹了甚麼壞事吧～？", "ja": "……ははーん。さてはヒロちゃんに怒られたんだね。いたずらでもしちゃったのかな～？"}},
      {"speaker": "noah", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0202adv14_noah001.ogg", "text": {"hk": "諾亞才沒幹壞事呢。", "ja": "のあ、べつに悪いことしてないもん。"}},
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv14_miria004-0202adv14_miria005.ogg", "text": {"hk": "這樣啊～。也是哦～。那諾亞你到底做了甚麼呀？", "ja": "そっかぁ～。そうだよね～。じゃあノアちゃんは、何をしてたの？"}},
      {"speaker": "noah", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv14_noah002.ogg", "text": {"hk": "…………畫畫。", "ja": "…………お絵描き。"}}
    ]
  },
  {
    "id": "noah_margo_picture",
    "pair": ["noah", "margo"],
    "turns": [
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv20_noah002.ogg", "text": {"hk": "快看快看～這樣就可以畫很多畫了吧？", "ja": "見てみて～。これならいっぱい絵が描けるよね？"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_cute.ogg", "text": {"hk": "還真是可愛呢。", "ja": "ずいぶん、かわいらしいのね。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/noah_shy.ogg", "text": {"hk": "嘿嘿，好開心呀。", "ja": "えへへ、嬉しいな。"}}
    ]
  },
  {
    "id": "noah_margo_library",
    "pair": ["noah", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/margo_books.ogg", "text": {"hk": "這裏不是有各種各樣的書嗎？", "ja": "ここにはいろいろな本があるでしょう？"}},
      {"speaker": "noah", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv14_noah007.ogg", "text": {"hk": "……感覺很無聊。", "ja": "……面白くなさそう。"}},
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/margo_pictures.ogg", "text": {"hk": "不過，這本書有很多圖解哦。", "ja": "ただこの本、図解が多いの。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv15_noah006.ogg", "text": {"hk": "哇～，好漂亮！！", "ja": "わあ～、きれい！！"}}
    ]
  },
  {
    "id": "noah_nanoka_magic",
    "pair": ["noah", "nanoka"],
    "turns": [
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/noah_showoff.ogg", "text": {"hk": "快看快看～嘿嘿，諾亞呀，最擅長畫蝴蝶了。", "ja": "見てみて～。えへへえ、のあね、蝶の絵は得意なんだよ。"}},
      {"speaker": "nanoka", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv09_nanoka001.ogg", "text": {"hk": "……你的魔法是操縱液體，對吧。", "ja": "……あなたの魔法は液体操作、なのね。"}},
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv09_noah002-0201adv09_noah003.ogg", "text": {"hk": "對呀。諾亞的魔法就是讓畫自己動起來。只要是液體，都能讓它動起來哦。不過只能對畫起作用啦。看！", "ja": "そうだよ？ のあの魔法はね、絵が勝手に動くの。液体ならなんでも動かせるよ。絵にしかできないんだけどね。ほら！"}}
    ]
  },
  {
    "id": "noah_nanoka_sweets",
    "pair": ["noah", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_noah005.ogg", "text": {"hk": "嗯，諾亞也很期待～", "ja": "うん、のあも楽しみ～。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv16_nanoka010.ogg", "text": {"hk": "……好吧。", "ja": "……わかったわ。"}}
    ]
  },
  {
    "id": "noah_nanoka_canvas",
    "pair": ["noah", "nanoka"],
    "turns": [
      {"speaker": "noah", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/noah_banned.ogg", "text": {"hk": "這裏也不准畫畫嗎？", "ja": "ここもお絵描き禁止なの？"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_asyou.ogg", "text": {"hk": "……隨你喜歡吧。", "ja": "……好きにすればいい。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/noah_place.ogg", "text": {"hk": "是專門用來畫畫的地方！", "ja": "お絵描きするための場所だあ！"}}
    ]
  },
  {
    "id": "noah_alisa_backdrop",
    "pair": ["noah", "alisa"],
    "turns": [
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv09_noah004.ogg", "text": {"hk": "做佈景的時候啊，愛麗莎幫了諾亞很多很多哦。", "ja": "書き割りね、アリサちゃんがたくさん手伝ってくれたんだよ。"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv09_alisa002.ogg", "text": {"hk": "嘖，誰叫你老在中庭晃悠，我是沒辦法才做。", "ja": "チッ、中庭でうろちょろしてたから仕方なくだ。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/noah_shy.ogg", "text": {"hk": "嘿嘿，好開心呀。", "ja": "えへへ、嬉しいな。"}}
    ]
  },
  {
    "id": "noah_alisa_junk",
    "pair": ["noah", "alisa"],
    "turns": [
      {"speaker": "noah", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv15_noah003.ogg", "text": {"hk": "把那個那個還有那個堆疊起來做成裝置藝術，應該會很好玩～", "ja": "あれとあれとあれを積み重ねてオブジェにしたら、楽しそう～。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv15_alisa013.ogg", "text": {"hk": "隨你們便。我還想再調查一下這附近。", "ja": "勝手にしろ。ウチはもう少し、この辺りを調べるつもりだ。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv09_noah008.ogg", "text": {"hk": "哼哼哼～哼♪", "ja": "ふんふふ～ん♪"}}
    ]
  },
  {
    "id": "noah_sherry_autograph",
    "pair": ["noah", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv10_sherry006.ogg", "text": {"hk": "好厲害好厲害好厲害～！諾亞，請你給我簽個名！！", "ja": "すごいすごいすご～い！ノアさん、サインください！！"}},
      {"speaker": "noah", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0101adv10_noah002.ogg", "text": {"hk": "簽名？", "ja": "さいん？"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv10_sherry007.ogg", "text": {"hk": "諾亞，你就是【氣球】，對嗎！？", "ja": "ノアさん、【バルーン】なんですよね！？"}},
      {"speaker": "noah", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0101adv10_noah003.ogg", "text": {"hk": "嗯？哦～對哦～？嘿嘿～好羞人啊～", "ja": "ん？ ああ～そうだよ～？へへ～照れるな～。"}}
    ]
  },
  {
    "id": "noah_sherry_door",
    "pair": ["noah", "sherry"],
    "turns": [
      {"speaker": "noah", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0201adv15_noah004.ogg", "text": {"hk": "氣氣……進不去啊？這樣就沒法畫畫了。", "ja": "むー、中に入れないんだよ？ここじゃお絵描きできないね。"}},
      {"speaker": "sherry", "posture": "guide", "audio": "/assets/audio/voice/dialogue/sherry_detective.ogg", "text": {"hk": "請交給我這個名偵探吧！", "ja": "この名探偵にお任せください！"}},
      {"speaker": "noah", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0201adv17_noah004.ogg", "text": {"hk": "欸……！？真的開了！欸……！？", "ja": "えー！？ 本当に開いた！ えー！？"}}
    ]
  },
  {
    "id": "noah_sherry_outing",
    "pair": ["noah", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv01_sherry002.ogg", "text": {"hk": "今天，我打算和大家一起玩點甚麼！", "ja": "今日はみなさんと遊ぼうと思いまして！"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_noah005.ogg", "text": {"hk": "嗯，諾亞也很期待～", "ja": "うん、のあも楽しみ～。"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_letsgo.ogg", "text": {"hk": "那麼那麼，馬上出發吧！", "ja": "ではでは早速行きましょう！"}}
    ]
  },
  {
    "id": "noah_hanna_atelier",
    "pair": ["noah", "hanna"],
    "turns": [
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv17_noah010.ogg", "text": {"hk": "嗯！諾亞要把這裏命名為【諾亞的畫室】！", "ja": "うん！ここを【ノアのアトリエ】と名付けます！"}},
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv17_hanna001.ogg", "text": {"hk": "這裏真是太適合做手工了～！也讓我用用這裏哇！", "ja": "ここは作業するにはうってつけですわ～！わたくしも使わせてもらいますわね！"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv17_noah011.ogg", "text": {"hk": "當然可以啦～！", "ja": "もちろんいいよ～！"}}
    ]
  },
  {
    "id": "noah_hanna_laundry",
    "pair": ["noah", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hanna_laundry.ogg", "text": {"hk": "接下來要洗這個籃子裏的份了哦。", "ja": "次は、こっちのカゴにある分を洗っていきますわよ。"}},
      {"speaker": "noah", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv19_noah002.ogg", "text": {"hk": "每天都要洗嗎？三天洗一次不行嗎？", "ja": "毎日洗わなきゃだめかな？３日に１回くらいで良くないかな？"}},
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv08_hanna007.ogg", "text": {"hk": "你話真多呢！快閉嘴給我乖乖晾衣服去好嗎！", "ja": "うるせーですわね！いいから黙って干しやがれですわ！"}}
    ]
  },
  {
    "id": "noah_coco_announcement",
    "pair": ["noah", "coco"],
    "turns": [
      {"speaker": "noah", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv19_noah004.ogg", "text": {"hk": "啊，是可可。她在哪裏呢？？", "ja": "あ、ココちゃんだ。どこにいるんだろう？？"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv19_coco001-0201adv19_coco002.ogg", "text": {"hk": "大家好～我是可可碳～！今天我提前預告過了，大家都在看吧～？嘿嘿嘿～今天我要宣佈一件大事哦。", "ja": "どもども～ココたんだよ～！今日は予告しといたからみんな見てくれてるよな～？ふっふっふ～、今日のあてぃしは重大発表しちゃいまーす。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_noah005.ogg", "text": {"hk": "嗯，諾亞也很期待～", "ja": "うん、のあも楽しみ～。"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv19_coco003.ogg", "text": {"hk": "鏘鏘～！大家看看這個！", "ja": "じゃじゃーん！ これ見て見て！"}}
    ]
  },
  {
    "id": "noah_coco_hiding",
    "pair": ["noah", "coco"],
    "turns": [
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201bad02_noah005.ogg", "text": {"hk": "可可，很會玩捉迷藏呢。", "ja": "ココちゃん、かくれんぼ上手なんだね。"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/coco_magic.ogg", "text": {"hk": "怎麼樣，我的魔法很厲害吧？", "ja": "どう、あてぃしの魔法すごくね？"}},
      {"speaker": "noah", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0201adv08_noah005.ogg", "text": {"hk": "……是這樣啊，諾亞沒注意到……", "ja": "……そうなんだあ、気付かなかった……。"}}
    ]
  },
  {
    "id": "noah_coco_viral",
    "pair": ["noah", "coco"],
    "turns": [
      {"speaker": "noah", "posture": "guide", "audio": "/assets/audio/voice/dialogue/noah_magic.ogg", "text": {"hk": "諾亞的魔法呀，會讓畫自己動起來。", "ja": "のあの魔法はね、絵が勝手に動くの。"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/coco_hot.ogg", "text": {"hk": "直播效果肯定很好嘛！", "ja": "配信ウケしそーじゃん！"}},
      {"speaker": "noah", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv07_noah001.ogg", "text": {"hk": "欸嘿嘿，說得諾亞都不好意思了～", "ja": "えへへ照れちゃうなー。"}}
    ]
  },
  {
    "id": "noah_meruru_butterfly",
    "pair": ["noah", "meruru"],
    "turns": [
      {"speaker": "noah", "posture": "greet", "audio": "/assets/audio/voice/dialogue/noah_butterfly.ogg", "text": {"hk": "嘿嘿，諾亞呀，最擅長畫蝴蝶了。", "ja": "えへへえ、のあね、蝶の絵は得意なんだよ。"}},
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0105bad01_meruru018.ogg", "text": {"hk": "我覺得很漂亮，所以蠻喜歡的哦。", "ja": "私は綺麗だから好きですよ。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/noah_shy.ogg", "text": {"hk": "嘿嘿，好開心呀。", "ja": "えへへ、嬉しいな。"}}
    ]
  },
  {
    "id": "noah_meruru_lunch",
    "pair": ["noah", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/meruru_hungry.ogg", "text": {"hk": "肚子餓不餓？", "ja": "お腹空いてないですか？"}},
      {"speaker": "noah", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv07_noah002.ogg", "text": {"hk": "諾亞今天不去吃飯哦？諾亞才剛畫到一半呢。", "ja": "のあは今日、ごはん食べないんだよ？まだお絵描きの途中だから。"}},
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/meruru_worry.ogg", "text": {"hk": "我好擔心……", "ja": "心配です……。"}}
    ]
  },
  {
    "id": "noah_meruru_smile",
    "pair": ["noah", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/meruru_smile.ogg", "text": {"hk": "哪怕只是一點點，我也希望大家能展露笑容。", "ja": "少しでもみんなに、笑顔になってほしいんです。"}},
      {"speaker": "noah", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0105adv10_noah003.ogg", "text": {"hk": "嗯。為了報答大家，諾亞要加油畫完這幅畫。大家看到一定會喜歡。", "ja": "うん。お礼にみんなの喜んでくれる絵を頑張って完成させるね。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/meruru_glad.ogg", "text": {"hk": "我非常高興。", "ja": "私、とっても嬉しいです。"}}
    ]
  },
  {
    "id": "leia_miria_flying",
    "pair": ["leia", "miria"],
    "turns": [
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0202adv05_miria011.ogg", "text": {"hk": "說到小飛俠的名場面就是空中飄浮，我們能用吊威亞之類的方法復現出來嗎？", "ja": "ピーター・パンといえば空中浮遊だけど、ワイヤーとか使って再現するのかな？"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv07_leia006.ogg", "text": {"hk": "因為我享受舞台啊。既然要做，就要做到最好。", "ja": "私は舞台に立つのが好きだからね。やるからには本気でやりたい。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_wow.ogg", "text": {"hk": "好厲害啊……", "ja": "すごいね……。"}}
    ]
  },
  {
    "id": "leia_miria_star",
    "pair": ["leia", "miria"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv07_leia010.ogg", "text": {"hk": "「那就與我同行吧，前往那夢想誕生之地！在那裏，連時間都無法將我們束縛！」", "ja": "『なら僕と行こう。夢がいっぱいで、時間になんて縛られない場所へ！』。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_beauty.ogg", "text": {"hk": "小蕾真的很漂亮呢……", "ja": "本当に綺麗だよねぇ、レイアちゃんは……。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_course.ogg", "text": {"hk": "那當然啦。", "ja": "当然じゃないか。"}}
    ]
  },
  {
    "id": "leia_miria_soaked",
    "pair": ["leia", "miria"],
    "turns": [
      {"speaker": "leia", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv05_leia005.ogg", "text": {"hk": "結果我們也全身濕透了啊……", "ja": "結局私たちもずぶ濡れになってしまったね……。"}},
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/miria_bed.ogg", "text": {"hk": "嗚嗚，好想窩在暖暖的被窩裏。", "ja": "うぅ、布団でぬくぬくしたい。"}},
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/leia_rest.ogg", "text": {"hk": "在這裏休息一會，應該就會好起來的。", "ja": "しばらくここで休めば落ち着くだろう。"}}
    ]
  },
  {
    "id": "leia_margo_invite",
    "pair": ["leia", "margo"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0203adv02_leia020.ogg", "text": {"hk": "請你務必跟我一同站上舞台！", "ja": "ぜひ私と一緒に舞台に立ってほしい！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_escort.ogg", "text": {"hk": "……你有本事當我的護花使者嗎？", "ja": "……あなたに私のエスコートができるかしら？"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_course.ogg", "text": {"hk": "那當然啦。", "ja": "当然じゃないか。"}}
    ]
  },
  {
    "id": "leia_margo_actress",
    "pair": ["leia", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201trial13_margo027.ogg", "text": {"hk": "我的演技……很棒吧？", "ja": "私の演技……とっても上手だったでしょう？"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv02_leia017.ogg", "text": {"hk": "啊啊，簡直好極了！", "ja": "ああ、なんて素晴らしいんだ！"}},
      {"speaker": "margo", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102trial06_margo016.ogg", "text": {"hk": "呵呵，謝謝你♡", "ja": "ふふ、ありがと♡"}}
    ]
  },
  {
    "id": "leia_margo_premiere",
    "pair": ["leia", "margo"],
    "turns": [
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv09_leia004.ogg", "text": {"hk": "明天，我們的舞台劇終於要正式開演。", "ja": "明日はいよいよ、劇を発表する日だ。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_event.ogg", "text": {"hk": "聽起來是個很有趣的活動呢。", "ja": "楽しそうな催しね。"}},
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv07_leia005.ogg", "text": {"hk": "讓我們一起創作出最精彩的舞台劇吧！", "ja": "みんなで、最高の舞台を作り上げよう！"}}
    ]
  },
  {
    "id": "leia_nanoka_play",
    "pair": ["leia", "nanoka"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0202adv02_leia015.ogg", "text": {"hk": "讓我們來攜手創作舞台劇吧！大家團結一心，共演一幕好戲！", "ja": "みんなで、劇を作ろうじゃないか！一丸となって、舞台を作り上げるんだ！"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0202adv02_nanoka002.ogg", "text": {"hk": "……隨你們便吧。但我不會參加。我有自己必須要做的事。", "ja": "……好きにすればいい。でも、参加はしない。私は私で、やることがある。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_nogiveup.ogg", "text": {"hk": "不過，我可不會放棄哦……呵呵呵。", "ja": "けど、私は諦めないよ……ふふふ。"}}
    ]
  },
  {
    "id": "leia_nanoka_favour",
    "pair": ["leia", "nanoka"],
    "turns": [
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv17_leia003.ogg", "text": {"hk": "只要是我力所能及之事，我都願意幫忙。", "ja": "私にできることなら、喜んで協力させてほしい。"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102trial10_nanoka010.ogg", "text": {"hk": "既然你們願意幫忙……那我很感謝。", "ja": "協力してくれるというなら……感謝しておくわ。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_course.ogg", "text": {"hk": "那當然啦。", "ja": "当然じゃないか。"}}
    ]
  },
  {
    "id": "leia_nanoka_stream",
    "pair": ["leia", "nanoka"],
    "turns": [
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv21_leia003-leia_lively.ogg", "text": {"hk": "對了，我等一下準備直播。你們願意的話，希望你們也能看一下。我想一定能讓大家看到熱鬧又有趣的內容。", "ja": "そうだ、これから配信もしようと思っているんだ。良かったら、見てほしい。きっとにぎやかで楽しいものを見せられると思う。"}},
      {"speaker": "nanoka", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102trial08_nanoka010.ogg", "text": {"hk": "是嗎，真叫人期待。", "ja": "そう、楽しみね。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_thanks.ogg", "text": {"hk": "真的很感謝你。", "ja": "本当にありがとう。"}}
    ]
  },
  {
    "id": "leia_alisa_request",
    "pair": ["leia", "alisa"],
    "turns": [
      {"speaker": "leia", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0203adv05_leia005.ogg", "text": {"hk": "我想一邊研讀劇本，一邊簡單練習一下台詞。", "ja": "台本を読みつつ、軽くセリフの練習をしようかとね。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_alisa006.ogg", "text": {"hk": "給我到其他地方練習去啊……", "ja": "どっか他でやってくれよ……。"}},
      {"speaker": "leia", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv05_leia006.ogg", "text": {"hk": "不好意思，那可能有點難。因為正式表演我也打算在這裏辦。", "ja": "悪いが、それは難しい。本番もここで劇をやるつもりだからね。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_alisa007.ogg", "text": {"hk": "只是練習而已，你到其他地方不也照樣能練。", "ja": "練習なら別の場所でもできるだろーが。"}},
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv05_leia007.ogg", "text": {"hk": "我想盡量在一個跟表演場地相近的環境下排練嘛。", "ja": "なるべく本番に近い環境で稽古したいんだよ。"}}
    ]
  },
  {
    "id": "leia_alisa_role",
    "pair": ["leia", "alisa"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0203adv05_leia008.ogg", "text": {"hk": "啊對了，正好你在這裏。其實我有事想拜託愛麗莎幫忙。", "ja": "ああそうだ、ちょうどよかった。実はアリサくんにお願いがあったんだ。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0203adv05_alisa008.ogg", "text": {"hk": "啊？突然說的甚麼啊。", "ja": "あ？ なんだよ、いきなり。"}},
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0203adv05_leia009.ogg", "text": {"hk": "我想在劇中增加角色。希望愛麗莎也能……", "ja": "劇に役を追加したいと考えていてね。そこでアリサくんにも……。"}},
      {"speaker": "alisa", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv05_alisa009.ogg", "text": {"hk": "我絕對不會答應。", "ja": "ぜってー嫌だね。"}}
    ]
  },
  {
    "id": "leia_alisa_softie",
    "pair": ["leia", "alisa"],
    "turns": [
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv06_leia004.ogg", "text": {"hk": "或許，愛麗莎其實是個心地善良的人呢……", "ja": "アリサくんは、本当は優しいのかもしれないね。"}},
      {"speaker": "alisa", "posture": "angry", "audio": "/assets/audio/voice/dialogue/alisa_tch.ogg", "text": {"hk": "嘖……吵死了。", "ja": "チッ……うるせえな。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_nogiveup.ogg", "text": {"hk": "不過，我可不會放棄哦……呵呵呵。", "ja": "けど、私は諦めないよ……ふふふ。"}}
    ]
  },
  {
    "id": "leia_sherry_basement",
    "pair": ["leia", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv08_sherry001.ogg", "text": {"hk": "哎呀，真巧啊！這不是蕾雅和希羅嗎！", "ja": "いやあ偶然ですね！レイアさん、ヒロさん！"}},
      {"speaker": "leia", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0204adv08_leia001.ogg", "text": {"hk": "雪莉該不會是來探索地下的？", "ja": "もしかしてシェリーくんは地下探索にでも来たのかい？"}},
      {"speaker": "sherry", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0204adv08_sherry002-0204adv08_sherry003.ogg", "text": {"hk": "答對了！說到調查的話，果然還是這裏最合適！正好你們來了，要不要一起去地下探索？", "ja": "ご名答！やっぱり調査するならここしかないですよね！ちょうど良かったです。一緒に地下探索に行きませんか？"}}
    ]
  },
  {
    "id": "leia_sherry_games",
    "pair": ["leia", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv01_sherry004.ogg", "text": {"hk": "不一定要玩這裏有的東西，我想，可以玩一些大家一起參加的遊戲！", "ja": "何もここにあるものでなくとも、みんなで遊ぶことはできると思うんです！"}},
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/leia_fun.ogg", "text": {"hk": "機會難得，大家開開心心地玩吧！", "ja": "ここはひとつ、楽しくやろう！"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/sherry_again.ogg", "text": {"hk": "再來一次吧，再來一次！", "ja": "もう１回やりましょう、もう１回！"}}
    ]
  },
  {
    "id": "leia_hanna_dress",
    "pair": ["leia", "hanna"],
    "turns": [
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv04_leia002.ogg", "text": {"hk": "哎呀！漢娜真是心靈手巧。每天還會為大家洗衣服，我做家務可一點不拿手，真的很羨慕你。", "ja": "へえ！ ハンナくんは本当に器用だね。洗濯も毎日してくれるし、私はそういった家事なんかはてんでダメだから羨ましいよ。"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0204adv04_hanna005.ogg", "text": {"hk": "羨慕……？", "ja": "羨ましい……？"}},
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0204adv04_leia003.ogg", "text": {"hk": "漢娜親手製作的演出禮服……真是精美絕倫。", "ja": "ハンナくんが作ってくれた舞台用のドレス……本当に見事だ。"}}
    ]
  },
  {
    "id": "leia_hanna_costumes",
    "pair": ["leia", "hanna"],
    "turns": [
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv04_leia005.ogg", "text": {"hk": "雖然最美麗的還是要數主角的服裝！但這頂王冠也精緻得不分伯仲。", "ja": "もちろん主役が一番だけどね！この王冠なんて、とても良い仕上がりじゃないか。"}},
      {"speaker": "hanna", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0204adv04_hanna006.ogg", "text": {"hk": "那可不是我做的哦。", "ja": "それはわたくしが作ったものじゃねーですわよ。"}},
      {"speaker": "leia", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0204adv04_leia006.ogg", "text": {"hk": "呃，這、這樣啊……", "ja": "うっ、そ、そうかい……。"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0204adv04_hanna007.ogg", "text": {"hk": "那是米莉亞按照安安的要求製作的。", "ja": "アンアンさんのリクエストで、ミリアさんが作りましたの。"}}
    ]
  },
  {
    "id": "leia_hanna_greeting",
    "pair": ["leia", "hanna"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv21_leia001.ogg", "text": {"hk": "……你們沒事吧？", "ja": "……キミたち、大丈夫かい？"}},
      {"speaker": "hanna", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv21_hanna003.ogg", "text": {"hk": "本、本小姐可用不着你來關心！", "ja": "べ、別にあなたに気を遣ってもらわなくてもけっこうですわ！"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv21_leia002.ogg", "text": {"hk": "……我做了甚麼害你討厭的事情嗎？真頭疼，我可是想和大家友好相處的。", "ja": "……私はキミに嫌われるようなことをしただろうか？仲良くやっていきたいんだけど、困ったね。"}}
    ]
  },
  {
    "id": "leia_coco_apple",
    "pair": ["leia", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv22_coco006.ogg", "text": {"hk": "接下來，我要把這顆蘋果丟出去，而蕾雅就會用刺劍戳中它～！", "ja": "このリンゴを投げて、レイアにレイピアで受け止めてもらいま～す！"}},
      {"speaker": "leia", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0101adv22_leia002.ogg", "text": {"hk": "欸？等一下，我可沒聽說過要表演這個？", "ja": "え？ ちょっと、そんなの聞いてないよ？"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv22_coco007.ogg", "text": {"hk": "有甚麼不好的啦！肯定能炒熱氣氛的！", "ja": "いいじゃんいいじゃん！ 絶対盛り上がるから！"}}
    ]
  },
  {
    "id": "leia_coco_collab",
    "pair": ["leia", "coco"],
    "turns": [
      {"speaker": "leia", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv21_leia003.ogg", "text": {"hk": "對了，我等一下準備直播。你們願意的話，希望你們也能看一下。", "ja": "そうだ、これから配信もしようと思っているんだ。良かったら、見てほしい。"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_collab.ogg", "text": {"hk": "我在做直播啦，總之先來跟我合作！！", "ja": "あてぃし配信しててさ、とりあえずコラボして！！"}},
      {"speaker": "leia", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv07_leia008.ogg", "text": {"hk": "真的嗎！？", "ja": "本当かい！？"}}
    ]
  },
  {
    "id": "leia_meruru_thanks",
    "pair": ["leia", "meruru"],
    "turns": [
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_meruru.ogg", "text": {"hk": "梅露露幫了我很多忙呢。", "ja": "メルルくんにずいぶん助けられたよ。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/meruru_like.ogg", "text": {"hk": "我是因為喜歡才這樣做的……！", "ja": "好きでやってるんです……！"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_thanks.ogg", "text": {"hk": "真的很感謝你。", "ja": "本当にありがとう。"}}
    ]
  },
  {
    "id": "leia_meruru_soaked",
    "pair": ["leia", "meruru"],
    "turns": [
      {"speaker": "leia", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv05_leia005.ogg", "text": {"hk": "結果我們也全身濕透了啊……", "ja": "結局私たちもずぶ濡れになってしまったね……。"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/meruru_tea.ogg", "text": {"hk": "我、我現在就去泡茶。", "ja": "い、今、お茶をいれますね。"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/leia_quick.ogg", "text": {"hk": "這麼快就來幫忙，謝謝你。", "ja": "早速ありがとう。"}}
    ]
  },
  {
    "id": "leia_meruru_bento",
    "pair": ["leia", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/meruru_bento.ogg", "text": {"hk": "我們來做讓大家都露出笑容的便當吧……！", "ja": "みんなが笑顔になるお弁当、作りましょう……！"}},
      {"speaker": "leia", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv02_leia017.ogg", "text": {"hk": "啊啊，簡直好極了！", "ja": "ああ、なんて素晴らしいんだ！"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0104adv03_meruru017.ogg", "text": {"hk": "真、真的嗎……？", "ja": "ほ、本当ですか……っ？"}}
    ]
  },
  {
    "id": "miria_margo_movie",
    "pair": ["miria", "margo"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_movie.ogg", "text": {"hk": "要不要跟大叔一起看齣電影？", "ja": "おじさんといっしょに映画でも見る？"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103trial07_margo006.ogg", "text": {"hk": "當然可以。", "ja": "ええ、いいわよ。"}},
      {"speaker": "miria", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0202adv14_miria015.ogg", "text": {"hk": "好嘞，那我們就去看電影吧。大叔我會給你解說的。", "ja": "よし、じゃあ見ようか。おじさんが解説してあげるよ。"}}
    ]
  },
  {
    "id": "miria_margo_cards",
    "pair": ["miria", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "default", "audio": "/assets/audio/voice/dialogue/0105trial09_margo012.ogg", "text": {"hk": "是【占卜】……怎麼了？", "ja": "【占い】……だけど？"}},
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0206trial05_miria001.ogg", "text": {"hk": "真、真的會有這麼順利嗎……？", "ja": "そ、そんなに上手くいくかな……？"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_calm.ogg", "text": {"hk": "呵呵，別害怕。", "ja": "ふふ、怖がらないで。"}}
    ]
  },
  {
    "id": "miria_margo_escort",
    "pair": ["miria", "margo"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_escort.ogg", "text": {"hk": "……你有本事當我的護花使者嗎？", "ja": "……あなたに私のエスコートができるかしら？"}},
      {"speaker": "miria", "posture": "guide", "audio": "/assets/audio/voice/dialogue/miria_leave.ogg", "text": {"hk": "……交給我吧。", "ja": "……任せて。"}},
      {"speaker": "margo", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0205trial09_margo022.ogg", "text": {"hk": "……呵呵呵♡", "ja": "……ふふふ♡"}}
    ]
  },
  {
    "id": "miria_nanoka_baking",
    "pair": ["miria", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_wow.ogg", "text": {"hk": "好厲害啊……", "ja": "すごいね……。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_nothing.ogg", "text": {"hk": "……沒甚麼。", "ja": "……別に。"}}
    ]
  },
  {
    "id": "miria_nanoka_movie",
    "pair": ["miria", "nanoka"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_movie.ogg", "text": {"hk": "要不要跟大叔一起看齣電影？", "ja": "おじさんといっしょに映画でも見る？"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv16_nanoka010.ogg", "text": {"hk": "……好吧。", "ja": "……わかったわ。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0202adv14_miria015.ogg", "text": {"hk": "好嘞，那我們就去看電影吧。大叔我會給你解說的。", "ja": "よし、じゃあ見ようか。おじさんが解説してあげるよ。"}}
    ]
  },
  {
    "id": "miria_nanoka_cold",
    "pair": ["miria", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_go.ogg", "text": {"hk": "我們快點走吧。", "ja": "さっさと行きましょう。"}},
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv12_miria001.ogg", "text": {"hk": "大叔我這老骨頭實在扛不住這嚴寒啊……嗚嗚，好想回到被窩裏暖暖。", "ja": "おじさんにはこの寒さは厳しすぎるよ……。うぅ、布団でぬくぬくしたい。"}},
      {"speaker": "nanoka", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/nanoka_time.ogg", "text": {"hk": "我沒有時間了。", "ja": "時間がないの。"}}
    ]
  },
  {
    "id": "miria_alisa_energy",
    "pair": ["miria", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/alisa_head.ogg", "text": {"hk": "你腦袋沒事吧？", "ja": "頭大丈夫か？"}},
      {"speaker": "miria", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102adv02_miria005.ogg", "text": {"hk": "沒有不舒服啦！我好着呢！大叔我好得很啦！", "ja": "体調悪くなんかないよ！ ぜんぜん平気！おじさんは元気だよ！"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/alisa_ok.ogg", "text": {"hk": "……知道了啦。", "ja": "……わかったよ。"}}
    ]
  },
  {
    "id": "miria_alisa_snack",
    "pair": ["miria", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv17_alisa002.ogg", "text": {"hk": "你餓了吧？要我從食堂給你帶點甚麼嗎？", "ja": "腹減ってるだろ？食堂からなんか持ってきてやろうか？"}},
      {"speaker": "miria", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/miria_really.ogg", "text": {"hk": "真的嗎！？", "ja": "本当かい！？"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/alisa_promise.ogg", "text": {"hk": "我答應你。", "ja": "約束する。"}}
    ]
  },
  {
    "id": "miria_alisa_friends",
    "pair": ["miria", "alisa"],
    "turns": [
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205adv07_miria003.ogg", "text": {"hk": "回去之後，我們也還是朋友吧？", "ja": "帰った後も、おじさんたちは友だちだよね？"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/alisa_promise.ogg", "text": {"hk": "我答應你。", "ja": "約束する。"}},
      {"speaker": "miria", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/miria_really.ogg", "text": {"hk": "真的嗎！？", "ja": "本当かい！？"}}
    ]
  },
  {
    "id": "miria_sherry_duo",
    "pair": ["miria", "sherry"],
    "turns": [
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0102adv06_miria002.ogg", "text": {"hk": "大叔我總是拖大家的後腿，好丟臉……都怪我，小沙也被嚇跑了。", "ja": "足を引っ張ってばかりで、情けない……。おじさんのせいでアリサちゃんもいなくなったし。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv06_sherry001.ogg", "text": {"hk": "那不是大叔你的錯！啊，不小心叫你大叔了。", "ja": "おじさんのせいじゃありませんよ！あ、おじさんって言っちゃいました。"}},
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102adv06_miria003.ogg", "text": {"hk": "隨你怎麼喊都好了……", "ja": "おじさんでいいよもう……。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/sherry_healing.ogg", "text": {"hk": "跟米莉亞在一起，整個人都會放鬆下來呢。某種意義上算是治癒系哦。", "ja": "なんだかミリアさんといると、脱力してしまいますね。ある意味癒し系ですよ。"}}
    ]
  },
  {
    "id": "miria_sherry_cold",
    "pair": ["miria", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_soccer.ogg", "text": {"hk": "要不要一起玩冰上足球？很好玩的哦！", "ja": "一緒にやりませんか氷サッカー！楽しいですよー！"}},
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv12_miria001.ogg", "text": {"hk": "大叔我這老骨頭實在扛不住這嚴寒啊……嗚嗚，好想回到被窩裏暖暖。", "ja": "おじさんにはこの寒さは厳しすぎるよ……。うぅ、布団でぬくぬくしたい。"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_letsgo.ogg", "text": {"hk": "那麼那麼，馬上出發吧！", "ja": "ではでは早速行きましょう！"}}
    ]
  },
  {
    "id": "miria_sherry_games",
    "pair": ["miria", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv01_sherry002.ogg", "text": {"hk": "今天，我打算和大家一起玩點甚麼！", "ja": "今日はみなさんと遊ぼうと思いまして！"}},
      {"speaker": "miria", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0204adv01_miria003.ogg", "text": {"hk": "娛樂室會被你弄壞的！", "ja": "娯楽室が壊れちゃう！"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/sherry_noproblem.ogg", "text": {"hk": "沒問題的啦！", "ja": "大丈夫ですよー！"}}
    ]
  },
  {
    "id": "miria_hanna_balcony",
    "pair": ["miria", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv17_hanna001.ogg", "text": {"hk": "這裏真是太適合做手工了～！也讓我用用這裏哇！", "ja": "ここは作業するにはうってつけですわ～！わたくしも使わせてもらいますわね！"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv17_miria001.ogg", "text": {"hk": "真是個氛圍不錯的地方。陽台的景色也很好，真讓人放鬆啊。", "ja": "いい雰囲気のところだねえ。ベランダからの眺めもいいし、いやあ落ち着くなあ。"}},
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/hanna_sew.ogg", "text": {"hk": "我本來的興趣就是縫紉呢。", "ja": "元々お裁縫が趣味ですのよ。"}}
    ]
  },
  {
    "id": "miria_hanna_washday",
    "pair": ["miria", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0202adv14_hanna003.ogg", "text": {"hk": "我看下雨了，趕緊把衣服收進來……這下又得重洗了！", "ja": "雨が降ってきたから取り込んだのに……これじゃあまた洗い直しですわー！"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_kind.ogg", "text": {"hk": "你一直都這麼努力，真的很了不起哦。", "ja": "いつも頑張ってて、本当にえらいよ。"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv02_hanna008.ogg", "text": {"hk": "哼、哼……！這麼明顯的奉承，人家才不會高興呢！", "ja": "ふ、ふんっ……！見え透いたお世辞を言われたって、嬉しくもなんともないですわ！"}}
    ]
  },
  {
    "id": "miria_hanna_teaparty",
    "pair": ["miria", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "greet", "audio": "/assets/audio/voice/dialogue/hanna_teaparty.ogg", "text": {"hk": "約好了要開茶會的哦！", "ja": "お茶会をする約束ですわ！"}},
      {"speaker": "miria", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/miria_really.ogg", "text": {"hk": "真的嗎！？", "ja": "本当かい！？"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/hanna_nice.ogg", "text": {"hk": "說、說得也是，我覺得這主意不壞。", "ja": "そ、そうね、悪くない考えだと思いますわ。"}}
    ]
  },
  {
    "id": "miria_coco_show",
    "pair": ["miria", "coco"],
    "turns": [
      {"speaker": "miria", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0101adv22_miria001.ogg", "text": {"hk": "請問……為甚麼要把大叔我喊來呢……", "ja": "あの……おじさんはなんで呼ばれてるのか……。"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv22_coco003.ogg", "text": {"hk": "你就是單純用來暖場的！你就是個龍套！", "ja": "アンタはただの賑やかし！ ザコだし！"}},
      {"speaker": "miria", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0101adv22_miria002.ogg", "text": {"hk": "龍套……", "ja": "ザコ……。"}},
      {"speaker": "coco", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv22_coco004.ogg", "text": {"hk": "說來「大叔」又是演哪一齣啦！你怎麼看都是辣妹吧！", "ja": "てかおじさんってなんだよ！どう見てもギャルじゃねーかよ！"}}
    ]
  },
  {
    "id": "miria_coco_alarm",
    "pair": ["miria", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0102adv14_coco003.ogg", "text": {"hk": "我想幾點睡就幾點睡，想幾點起就幾點起，又沒影響到其他人。", "ja": "別にいつ寝ていつ起きたっていいじゃん。誰に迷惑かけるわけでもないんだし。"}},
      {"speaker": "miria", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0102adv14_miria001.ogg", "text": {"hk": "小可，早起心情會更好哦。手機裏面也有鬧鐘功能呢。", "ja": "ココちゃん、朝起きたほうが気持ちいいよ。このスマホ、目覚まし機能もあるんだよ。"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/coco_noask.ogg", "text": {"hk": "我又沒有拜託你！", "ja": "あてぃし頼んでねーし！"}},
      {"speaker": "miria", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0102adv14_miria002.ogg", "text": {"hk": "你看，還可以把鈴聲改成音樂哦！聽到喜歡的音樂就能開開心心地起牀啦。怎麼樣！？", "ja": "ほらっ、着信音も音楽に変えられるんだよ！好きな音楽なら気持ちよく起きられるかも。どうだい！？"}}
    ]
  },
  {
    "id": "miria_meruru_posture",
    "pair": ["miria", "meruru"],
    "turns": [
      {"speaker": "miria", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102adv02_miria005.ogg", "text": {"hk": "沒有不舒服啦！我好着呢！大叔我好得很啦！", "ja": "体調悪くなんかないよ！ ぜんぜん平気！おじさんは元気だよ！"}},
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102adv02_meruru003.ogg", "text": {"hk": "不、不是的。我一直有點擔心你……感覺你特別消沉，我就很擔心……", "ja": "い、いえっ、ず、ずっと気になってたんです……っミリアさん、すごく肩が落ちていて、心配で……っ"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_isee.ogg", "text": {"hk": "啊～原來如此。", "ja": "あー、なるほど。"}}
    ]
  },
  {
    "id": "miria_meruru_warmup",
    "pair": ["miria", "meruru"],
    "turns": [
      {"speaker": "miria", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0204adv12_miria001.ogg", "text": {"hk": "大叔我這老骨頭實在扛不住這嚴寒啊……嗚嗚，好想回到被窩裏暖暖。", "ja": "おじさんにはこの寒さは厳しすぎるよ……。うぅ、布団でぬくぬくしたい。"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/meruru_tea.ogg", "text": {"hk": "我、我現在就去泡茶。", "ja": "い、今、お茶をいれますね。"}},
      {"speaker": "miria", "posture": "smile", "audio": "/assets/audio/voice/dialogue/miria_kind.ogg", "text": {"hk": "你一直都這麼努力，真的很了不起哦。", "ja": "いつも頑張ってて、本当にえらいよ。"}}
    ]
  },
  {
    "id": "margo_nanoka_baking",
    "pair": ["margo", "nanoka"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101trial08_margo001.ogg", "text": {"hk": "呵呵，真是餓肚子的話就情有可原呢。", "ja": "ふふ、お腹が空いたならしょうがないわよねぇ。"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0205trial12_nanoka030.ogg", "text": {"hk": "別拿我開玩笑了……", "ja": "冗談は、やめて……。"}}
    ]
  },
  {
    "id": "margo_nanoka_future",
    "pair": ["margo", "nanoka"],
    "turns": [
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/margo_card.ogg", "text": {"hk": "代表未來的牌，也可以當成是一種提醒。", "ja": "未来のカードは警告という考え方もできるわ。"}},
      {"speaker": "nanoka", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0205trial10_nanoka020.ogg", "text": {"hk": "……真的嗎。", "ja": "……本当かしら。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102bad01_margo004.ogg", "text": {"hk": "呵呵，這個就任君想像了。", "ja": "フフ、意味はご想像にお任せするわ。"}}
    ]
  },
  {
    "id": "margo_alisa_cards",
    "pair": ["margo", "alisa"],
    "turns": [
      {"speaker": "margo", "posture": "default", "audio": "/assets/audio/voice/dialogue/0105trial09_margo012.ogg", "text": {"hk": "是【占卜】……怎麼了？", "ja": "【占い】……だけど？"}},
      {"speaker": "alisa", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0103trial04_alisa012.ogg", "text": {"hk": "……那東西真的靠譜嗎？", "ja": "……それって信用できるのか？"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102bad01_margo004.ogg", "text": {"hk": "呵呵，這個就任君想像了。", "ja": "フフ、意味はご想像にお任せするわ。"}}
    ]
  },
  {
    "id": "margo_alisa_hungry",
    "pair": ["margo", "alisa"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101trial08_margo001.ogg", "text": {"hk": "呵呵，真是餓肚子的話就情有可原呢。", "ja": "ふふ、お腹が空いたならしょうがないわよねぇ。"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/alisa_food.ogg", "text": {"hk": "要不要我從食堂拿點甚麼給你？", "ja": "食堂からなんか持ってきてやろうか？"}},
      {"speaker": "margo", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102trial06_margo016.ogg", "text": {"hk": "呵呵，謝謝你♡", "ja": "ふふ、ありがと♡"}}
    ]
  },
  {
    "id": "margo_alisa_gem",
    "pair": ["margo", "alisa"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_gem.ogg", "text": {"hk": "真的好像漂亮的寶石。", "ja": "本当に、綺麗な宝石みたい。"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0201adv15_alisa011.ogg", "text": {"hk": "漂、漂亮個屁啊！", "ja": "き、綺麗なもんかよ！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205trial09_margo022.ogg", "text": {"hk": "……呵呵呵♡", "ja": "……ふふふ♡"}}
    ]
  },
  {
    "id": "margo_sherry_room",
    "pair": ["margo", "sherry"],
    "turns": [
      {"speaker": "margo", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0102adv03_margo002.ogg", "text": {"hk": "不好意思，這裏空間太小了。", "ja": "狭いところでごめんなさいね。"}},
      {"speaker": "sherry", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0102adv03_sherry003.ogg", "text": {"hk": "這些是你用魔法變出來的嗎？變化大得太誇張了。", "ja": "これはマーゴさんの魔法でしょうか？劇的なびふぉーあふたーみたいな感じの。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv03_margo003.ogg", "text": {"hk": "呵呵，不是哦。畢竟我們有大把的時間，所以我就把這裏改造得更宜居了一些。", "ja": "ふふ、違うわよ。時間はたっぷりあったでしょう？過ごしやすいようにリノベーションしたの。"}}
    ]
  },
  {
    "id": "margo_sherry_curious",
    "pair": ["margo", "sherry"],
    "turns": [
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/margo_look.ogg", "text": {"hk": "要看看嗎？", "ja": "見てみる？"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_tell.ogg", "text": {"hk": "請務必告訴我～！", "ja": "ぜひ教えてください～！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103trial07_margo006.ogg", "text": {"hk": "當然可以。", "ja": "ええ、いいわよ。"}}
    ]
  },
  {
    "id": "margo_hanna_book",
    "pair": ["margo", "hanna"],
    "turns": [
      {"speaker": "margo", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0102adv04_margo009.ogg", "text": {"hk": "我就說很有意思吧？能從中解讀出我們的魔法會怎樣進化。", "ja": "ね？ 興味深いでしょう？私たちの魔法がどう進化するか読み解ける。"}},
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv04_hanna002.ogg", "text": {"hk": "如果這本書的內容沒錯的話……那我的魔法變強以後就可以飛得更高了！", "ja": "この本の情報が正しければ……わたくしの魔法は強くなったらもっと上空を飛べますわ！"}},
      {"speaker": "margo", "posture": "blush", "audio": "/assets/audio/voice/dialogue/margo_glad.ogg", "text": {"hk": "哎呀哎呀，你肯奉陪，我真高興♡", "ja": "あらあら、ノッてきてくれて嬉しいわ♡"}}
    ]
  },
  {
    "id": "margo_hanna_cards",
    "pair": ["margo", "hanna"],
    "turns": [
      {"speaker": "margo", "posture": "default", "audio": "/assets/audio/voice/dialogue/0105trial09_margo012.ogg", "text": {"hk": "是【占卜】……怎麼了？", "ja": "【占い】……だけど？"}},
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0102bad01_hanna009.ogg", "text": {"hk": "你們該不會就這麼信了吧！？", "ja": "まさかそれ、すんなり信じてるんですの！？"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102bad01_margo004.ogg", "text": {"hk": "呵呵，這個就任君想像了。", "ja": "フフ、意味はご想像にお任せするわ。"}}
    ]
  },
  {
    "id": "margo_hanna_sewing",
    "pair": ["margo", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "smile", "audio": "/assets/audio/voice/dialogue/hanna_sew.ogg", "text": {"hk": "我本來的興趣就是縫紉呢。", "ja": "元々お裁縫が趣味ですのよ。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_cute.ogg", "text": {"hk": "還真是可愛呢。", "ja": "ずいぶん、かわいらしいのね。"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0203adv02_hanna008.ogg", "text": {"hk": "哼、哼……！這麼明顯的奉承，人家才不會高興呢！", "ja": "ふ、ふんっ……！見え透いたお世辞を言われたって、嬉しくもなんともないですわ！"}}
    ]
  },
  {
    "id": "margo_coco_collab",
    "pair": ["margo", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0102adv10_coco001.ogg", "text": {"hk": "瑪格，跟我一起直播嘛。你的模仿特技絕對能爆紅的。來試試模仿動畫配音嘛～", "ja": "マーゴさぁ、コラボ配信しようって。モノマネ芸、絶対バズるから。アニメの声マネとかやってよ～。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv10_margo002-0102adv10_margo004.ogg", "text": {"hk": "對不起，我只能模仿聽過的聲音。啊，不過蕾雅和諾亞都算是名人吧。她們的聲音我有聽過，這個我倒是可以模仿。", "ja": "ごめんなさい。聞いたことのある声しかマネできないのよ。あ、でもレイアちゃんとノアちゃんは有名人なのよね。彼女たちの声は聞いたことがあるから、それならできるわ。"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0102adv10_coco002.ogg", "text": {"hk": "我不是那個意思啦～！", "ja": "そういうんじゃないんだって～！"}}
    ]
  },
  {
    "id": "margo_coco_fan",
    "pair": ["margo", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_hobby.ogg", "text": {"hk": "我的興趣就是為推應援哦。", "ja": "あてぃしは推し活が趣味なのね。"}},
      {"speaker": "margo", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/margo_goon.ogg", "text": {"hk": "原來如此，然後呢？", "ja": "なるほど、それで？"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/coco_oshi.ogg", "text": {"hk": "為推應援就是我的人生！", "ja": "推し活こそ我が人生！"}}
    ]
  },
  {
    "id": "margo_coco_money",
    "pair": ["margo", "coco"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_money.ogg", "text": {"hk": "因為我喜歡賺錢嘛。", "ja": "私、お金を稼ぐのが好きだから。"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/coco_money.ogg", "text": {"hk": "我還想給我推課金呢！！", "ja": "あてぃしまだ推しに貢ぎたいのにぃ！！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0205trial09_margo022.ogg", "text": {"hk": "……呵呵呵♡", "ja": "……ふふふ♡"}}
    ]
  },
  {
    "id": "margo_meruru_patient",
    "pair": ["margo", "meruru"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0201adv14_margo004.ogg", "text": {"hk": "真是的，梅露露。你真愛擔心呢♡", "ja": "もう、メルルちゃんったら。本当に心配症なんだから♡"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0201adv14_meruru004.ogg", "text": {"hk": "你已經吃過藥了，請先睡一覺吧。現在還是需要靜養的時期……", "ja": "お薬も飲んでもらいましたし、いちど眠ってください。本当にまだ、安静が必要な時期なんです……。"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_thanks.ogg", "text": {"hk": "真的很謝謝你。", "ja": "本当にありがとう。"}}
    ]
  },
  {
    "id": "margo_meruru_gratitude",
    "pair": ["margo", "meruru"],
    "turns": [
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_meruru.ogg", "text": {"hk": "呵呵，都是多虧了梅露露呀。", "ja": "ふふ、メルルちゃんのおかげよ。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/meruru_like.ogg", "text": {"hk": "我是因為喜歡才這樣做的……！", "ja": "好きでやってるんです……！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/margo_thanks.ogg", "text": {"hk": "真的很謝謝你。", "ja": "本当にありがとう。"}}
    ]
  },
  {
    "id": "margo_meruru_tea",
    "pair": ["margo", "meruru"],
    "turns": [
      {"speaker": "margo", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0205adv06_margo001.ogg", "text": {"hk": "……我們明明都這麼努力了，真遺憾啊。", "ja": "……こんなに頑張ったのに、残念だわ。"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv30_meruru002.ogg", "text": {"hk": "請、請你休息一下！我去給你泡緩解疲勞的香草茶哦……！", "ja": "や、休んでください！疲れが取れるハーブティーを淹れます……！"}},
      {"speaker": "margo", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102trial06_margo016.ogg", "text": {"hk": "呵呵，謝謝你♡", "ja": "ふふ、ありがと♡"}}
    ]
  },
  {
    "id": "nanoka_alisa_truce",
    "pair": ["nanoka", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/alisa_coop.ogg", "text": {"hk": "我來幫你。", "ja": "協力してやる。"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0102trial10_nanoka010.ogg", "text": {"hk": "既然你們願意幫忙……那我很感謝。", "ja": "協力してくれるというなら……感謝しておくわ。"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/alisa_promise.ogg", "text": {"hk": "我答應你。", "ja": "約束する。"}}
    ]
  },
  {
    "id": "nanoka_alisa_snack",
    "pair": ["nanoka", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv17_alisa002.ogg", "text": {"hk": "你餓了吧？要我從食堂給你帶點甚麼嗎？", "ja": "腹減ってるだろ？食堂からなんか持ってきてやろうか？"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_fine.ogg", "text": {"hk": "……沒事。", "ja": "……大丈夫。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/alisa_whatever.ogg", "text": {"hk": "隨便你。", "ja": "勝手にしろ。"}}
    ]
  },
  {
    "id": "nanoka_alisa_curfew",
    "pair": ["nanoka", "alisa"],
    "turns": [
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0204adv10_alisa002.ogg", "text": {"hk": "嘖，該回去了。", "ja": "チッ、部屋に戻る時間だ。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_go.ogg", "text": {"hk": "我們快點走吧。", "ja": "さっさと行きましょう。"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/alisa_ok.ogg", "text": {"hk": "……知道了啦。", "ja": "……わかったよ。"}}
    ]
  },
  {
    "id": "nanoka_sherry_magic",
    "pair": ["nanoka", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv28_sherry002.ogg", "text": {"hk": "還有一件事要問你！……你的魔法是甚麼？", "ja": "もうひとつ聞かせてください！……ナノカさんの魔法ってなんでしょう？"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv28_nanoka007.ogg", "text": {"hk": "……沒必要告訴你。", "ja": "……言う必要はないわ。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv28_sherry003.ogg", "text": {"hk": "別這樣說嘛！我超在意大家會用甚麼魔法的～！", "ja": "そんなこと仰らず！私、みんなの魔法が気になって仕方ないんです～！"}}
    ]
  },
  {
    "id": "nanoka_sherry_apple",
    "pair": ["nanoka", "sherry"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0103adv17_sherry003.ogg", "text": {"hk": "我我～！雪莉想吃蘋果～！", "ja": "はいはーい！ シェリーちゃんはリンゴが食べたいでーす！"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv16_nanoka010.ogg", "text": {"hk": "……好吧。", "ja": "……わかったわ。"}}
    ]
  },
  {
    "id": "nanoka_sherry_trouble",
    "pair": ["nanoka", "sherry"],
    "turns": [
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv20_nanoka001.ogg", "text": {"hk": "請問可以打擾一下嗎？", "ja": "ちょっといい？"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv20_sherry001.ogg", "text": {"hk": "甚麼事？你有甚麼煩惱嗎？", "ja": "なんでしょう？ 何かお困りごとでしょうか？"}},
      {"speaker": "nanoka", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0202adv01_nanoka003.ogg", "text": {"hk": "我的髮帶不見了。能想到的地方我都找過了，但都沒找到。", "ja": "私の髪リボンがなくなったの。思い当たる場所は探したけど、見つからない。"}}
    ]
  },
  {
    "id": "nanoka_hanna_ribbon",
    "pair": ["nanoka", "hanna"],
    "turns": [
      {"speaker": "nanoka", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0202adv01_nanoka003.ogg", "text": {"hk": "我的髮帶不見了。能想到的地方我都找過了，但都沒找到。", "ja": "私の髪リボンがなくなったの。思い当たる場所は探したけど、見つからない。"}},
      {"speaker": "hanna", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0204adv12_hanna005.ogg", "text": {"hk": "我也沒有看到呢。", "ja": "わたくしも見ていませんわ。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv16_nanoka010.ogg", "text": {"hk": "……好吧。", "ja": "……わかったわ。"}}
    ]
  },
  {
    "id": "nanoka_hanna_teaparty",
    "pair": ["nanoka", "hanna"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "hanna", "posture": "greet", "audio": "/assets/audio/voice/dialogue/hanna_teaparty.ogg", "text": {"hk": "約好了要開茶會的哦！", "ja": "お茶会をする約束ですわ！"}},
      {"speaker": "nanoka", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102trial08_nanoka010.ogg", "text": {"hk": "是嗎，真叫人期待。", "ja": "そう、楽しみね。"}}
    ]
  },
  {
    "id": "nanoka_hanna_rain",
    "pair": ["nanoka", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0202adv14_hanna003.ogg", "text": {"hk": "我看下雨了，趕緊把衣服收進來……這下又得重洗了！", "ja": "雨が降ってきたから取り込んだのに……これじゃあまた洗い直しですわー！"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_go.ogg", "text": {"hk": "我們快點走吧。", "ja": "さっさと行きましょう。"}},
      {"speaker": "hanna", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hanna_laundry.ogg", "text": {"hk": "接下來要洗這個籃子裏的份了哦。", "ja": "次は、こっちのカゴにある分を洗っていきますわよ。"}}
    ]
  },
  {
    "id": "nanoka_coco_stream",
    "pair": ["nanoka", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_watch.ogg", "text": {"hk": "記得看我直播哦。", "ja": "配信、見ろよ。"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/0205trial10_nanoka012.ogg", "text": {"hk": "我不會妨礙你，但也不會協助你。", "ja": "あなたの邪魔はしないけれど、協力もしない。"}},
      {"speaker": "coco", "posture": "guide", "audio": "/assets/audio/voice/dialogue/coco_keep.ogg", "text": {"hk": "別管那麼多，以後也要看我直播啦。", "ja": "いいからこれからも配信見てって。"}}
    ]
  },
  {
    "id": "nanoka_coco_baking",
    "pair": ["nanoka", "coco"],
    "turns": [
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "coco", "posture": "smile", "audio": "/assets/audio/voice/dialogue/coco_hot.ogg", "text": {"hk": "直播效果肯定很好嘛！", "ja": "配信ウケしそーじゃん！"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0205trial12_nanoka030.ogg", "text": {"hk": "別拿我開玩笑了……", "ja": "冗談は、やめて……。"}}
    ]
  },
  {
    "id": "nanoka_coco_cold",
    "pair": ["nanoka", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0105adv04_coco010.ogg", "text": {"hk": "好冷！冷死了！受不了啦！！", "ja": "さむ！ 寒すぎ！ 無理！！"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_go.ogg", "text": {"hk": "我們快點走吧。", "ja": "さっさと行きましょう。"}},
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0105adv05_coco001.ogg", "text": {"hk": "快點結束吧～，我已經累趴下啦～", "ja": "さっさと終わらせようぜ～、あてぃしもうへとへと～。"}}
    ]
  },
  {
    "id": "nanoka_meruru_baking",
    "pair": ["nanoka", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv15_meruru003.ogg", "text": {"hk": "如果能找到麪粉和白糖的話，就可以做點心和麪包了……！", "ja": "小麦粉や砂糖があれば、お菓子やパンなんかも作れます……！"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0202adv09_nanoka014.ogg", "text": {"hk": "……我啊，其實很喜歡做點心。", "ja": "……私、お菓子を作るのが好きなの。"}},
      {"speaker": "meruru", "posture": "greet", "audio": "/assets/audio/voice/dialogue/meruru_help.ogg", "text": {"hk": "我想幫忙……！", "ja": "お手伝いしたいです……！"}}
    ]
  },
  {
    "id": "nanoka_meruru_tea",
    "pair": ["nanoka", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv30_meruru002.ogg", "text": {"hk": "請、請你休息一下！我去給你泡緩解疲勞的香草茶哦……！", "ja": "や、休んでください！疲れが取れるハーブティーを淹れます……！"}},
      {"speaker": "nanoka", "posture": "default", "audio": "/assets/audio/voice/dialogue/nanoka_fine.ogg", "text": {"hk": "……沒事。", "ja": "……大丈夫。"}},
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/meruru_worry.ogg", "text": {"hk": "我好擔心……", "ja": "心配です……。"}}
    ]
  },
  {
    "id": "nanoka_meruru_care",
    "pair": ["nanoka", "meruru"],
    "turns": [
      {"speaker": "nanoka", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/nanoka_time.ogg", "text": {"hk": "我沒有時間了。", "ja": "時間がないの。"}},
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102adv06_meruru005.ogg", "text": {"hk": "不、不要太勉強自己哦……？要是累了就休息一下吧。", "ja": "む、無理はしないでくださいね……？疲れたらいつでも休んでください。"}},
      {"speaker": "nanoka", "posture": "blush", "audio": "/assets/audio/voice/dialogue/nanoka_grateful.ogg", "text": {"hk": "我由衷地感謝你。", "ja": "心からあなたに感謝しているの。"}}
    ]
  },
  {
    "id": "alisa_sherry_games",
    "pair": ["alisa", "sherry"],
    "turns": [
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0204adv01_alisa001.ogg", "text": {"hk": "不用算我了。說過多少次了，我可沒興趣和你們搞好關係。", "ja": "ウチはパスだ。何度も言ってるが、おめえらと仲良くつるむ気はねえ。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv01_sherry006.ogg", "text": {"hk": "啊～，你是不是已經知道自己怎麼都贏不了我，所以才打算逃跑呢？噗噗～", "ja": "あー、どう考えても私に勝てないからって、逃げる気なんですね？ ぷぷぷー。"}},
      {"speaker": "alisa", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0204adv01_alisa002-0204adv01_alisa003.ogg", "text": {"hk": "……你說甚麼？要比甚麼？快點決定吧。", "ja": "……んだと？なんの勝負だ？ さっさと決めろよ。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv01_sherry007-0204adv01_sherry008.ogg", "text": {"hk": "哎呦！不錯哦～！那就選個準備起來不麻煩的項目吧，比如說……掰手腕！允許使用魔法的無限制比賽……就叫【魔法掰手腕】吧！！", "ja": "おっ、いいですね～！それなら準備も楽ですし、腕相撲でもやりましょうか！魔法アリでルール無用の……名付けて【まじかる腕相撲】です！！"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/0204adv01_alisa004.ogg", "text": {"hk": "很好，我接受挑戰。", "ja": "上等だ、受けて立ってやる。"}}
    ]
  },
  {
    "id": "alisa_sherry_sulk",
    "pair": ["alisa", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv14_sherry002.ogg", "text": {"hk": "是啊！哎呀～真期待明天！祝艾瑪和愛麗莎幸福美滿大結局～", "ja": "ですね！ いやぁ～明日が楽しみです！エマさんとアリサさんに幸あれ～。"}},
      {"speaker": "alisa", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0102adv14_alisa007.ogg", "text": {"hk": "你給我閉嘴。", "ja": "おめえは黙っとけ。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102adv14_sherry003.ogg", "text": {"hk": "為甚麼就對我那麼兇啦～人家還想和你搞好關係耶。", "ja": "なんで私にはそんな厳しいんですか～仲良くしたいのになぁ。"}}
    ]
  },
  {
    "id": "alisa_sherry_team",
    "pair": ["alisa", "sherry"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/sherry_invite.ogg", "text": {"hk": "我想着今天要跟大家一起玩！那麼那麼，馬上出發吧！", "ja": "今日はみなさんと遊ぼうと思いまして！ではでは早速行きましょう！"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/alisa_nocoop.ogg", "text": {"hk": "我可沒打算要合作。", "ja": "ウチは協力する気なんてねえから。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/sherry_friends.ogg", "text": {"hk": "因為我們是夥伴嘛！", "ja": "私たちは仲間なんですから！"}}
    ]
  },
  {
    "id": "alisa_hanna_flame",
    "pair": ["alisa", "hanna"],
    "turns": [
      {"speaker": "alisa", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0204adv01_alisa006.ogg", "text": {"hk": "沒人能贏得了我的火焰！", "ja": "ウチの炎に勝てるやつなんざいねえんだよ！"}},
      {"speaker": "hanna", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0204adv01_hanna005.ogg", "text": {"hk": "是打算用高温讓對手失去戰鬥力吧！", "ja": "熱して相手を弱体化させる作戦ですわね！"}},
      {"speaker": "alisa", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0206trial05_alisa002.ogg", "text": {"hk": "……也許值得賭一把。", "ja": "……やってみる価値はありそうだな。"}}
    ]
  },
  {
    "id": "alisa_hanna_laundry",
    "pair": ["alisa", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "guide", "audio": "/assets/audio/voice/dialogue/hanna_laundry.ogg", "text": {"hk": "接下來要洗這個籃子裏的份了哦。", "ja": "次は、こっちのカゴにある分を洗っていきますわよ。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/alisa_coop.ogg", "text": {"hk": "我來幫你。", "ja": "協力してやる。"}},
      {"speaker": "hanna", "posture": "blush", "audio": "/assets/audio/voice/dialogue/hanna_nice.ogg", "text": {"hk": "說、說得也是，我覺得這主意不壞。", "ja": "そ、そうね、悪くない考えだと思いますわ。"}}
    ]
  },
  {
    "id": "alisa_coco_dawn",
    "pair": ["alisa", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0103adv17_coco001.ogg", "text": {"hk": "呼啊～別一大早就消息轟炸啊～算了，我現在要睡咯。", "ja": "ふぁ～、早朝からチャットすんなし～。まあ、あてぃしは今から寝るんだけどさぁ。"}},
      {"speaker": "alisa", "posture": "default", "audio": "/assets/audio/voice/dialogue/alisa_whatever.ogg", "text": {"hk": "隨便你。", "ja": "勝手にしろ。"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_watch.ogg", "text": {"hk": "記得看我直播哦。", "ja": "配信、見ろよ。"}}
    ]
  },
  {
    "id": "alisa_coco_wrap",
    "pair": ["alisa", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0105adv05_coco001.ogg", "text": {"hk": "快點結束吧～，我已經累趴下啦～", "ja": "さっさと終わらせようぜ～、あてぃしもうへとへと～。"}},
      {"speaker": "alisa", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0102trial12_alisa002.ogg", "text": {"hk": "……我無所謂。", "ja": "……ウチはいいぜ。"}},
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/coco_otsu.ogg", "text": {"hk": "辛苦啦～", "ja": "おつかれ～。"}}
    ]
  },
  {
    "id": "alisa_meruru_thanks",
    "pair": ["alisa", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0104adv03_meruru018.ogg", "text": {"hk": "愛麗莎小姐……太好了。", "ja": "アリサさん……良かったです。"}},
      {"speaker": "alisa", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0104adv03_alisa021.ogg", "text": {"hk": "不……我才應該，跟你說謝謝。", "ja": "いや……ウチの方こそ、ありがとな。"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/meruru_glad.ogg", "text": {"hk": "我非常高興。", "ja": "私、とっても嬉しいです。"}}
    ]
  },
  {
    "id": "alisa_meruru_snack",
    "pair": ["alisa", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/meruru_hungry.ogg", "text": {"hk": "肚子餓不餓？", "ja": "お腹空いてないですか？"}},
      {"speaker": "alisa", "posture": "guide", "audio": "/assets/audio/voice/dialogue/alisa_food.ogg", "text": {"hk": "要不要我從食堂拿點甚麼給你？", "ja": "食堂からなんか持ってきてやろうか？"}},
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/meruru_thanks.ogg", "text": {"hk": "謝謝你。", "ja": "ありがとうございます。"}}
    ]
  },
  {
    "id": "sherry_hanna_lunch",
    "pair": ["sherry", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0101adv26_hanna001.ogg", "text": {"hk": "我說你，是不是太過神經大條了？真虧你走路還能一蹦一跳的。", "ja": "ちょっとあなた、神経どうかしてるんじゃありません？よくスキップなんかできますわね。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv26_sherry001.ogg", "text": {"hk": "欸，我可是很會察言觀色的哦？在學校裏我知道大家都會避開我，所以我也會主動拉開距離哦。", "ja": "ええっ、私気遣いの子ですよぉ？学校でも、みんなが避けてるの察知して距離あけてましたもん。"}},
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0101adv26_hanna002.ogg", "text": {"hk": "你這是明顯被人孤立了欸？", "ja": "ナチュラルにハブられてません？"}},
      {"speaker": "sherry", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv26_sherry002.ogg", "text": {"hk": "沒這回事啦！大家都很親切地喊我【小仙子】呢！", "ja": "そんなことないですって！みんな【妖精さん】って親しみを込めて呼んでくれてました！"}},
      {"speaker": "hanna", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv26_hanna003.ogg", "text": {"hk": "那絕對不是甚麼正面稱呼啦。", "ja": "それ絶対良い意味じゃないですわ。"}}
    ]
  },
  {
    "id": "sherry_hanna_remark",
    "pair": ["sherry", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0103adv01_hanna005.ogg", "text": {"hk": "我、我可是在誇你啊……！？", "ja": "わ、わたくしあなたのこと、褒めてますのよ……！？"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0103adv01_sherry008-0103adv01_sherry009.ogg", "text": {"hk": "完全感覺不到是在誇我！要誇人就該說「雪莉好可愛最喜歡了」，「真了不起真厲害簡直天才」之類的！", "ja": "褒められてる気がしません！褒め言葉ならシェリーちゃん可愛い大好き、えらいねすごいね天才とか言ってください！"}},
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0103adv01_hanna006.ogg", "text": {"hk": "誰會說那種話啊！！", "ja": "誰が言うか！！"}}
    ]
  },
  {
    "id": "sherry_hanna_wash",
    "pair": ["sherry", "hanna"],
    "turns": [
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv08_hanna001.ogg", "text": {"hk": "等等，雪莉！晾的時候請先把衣服的皺褶給拉平！", "ja": "ちょっと、シェリーさん！干す時はちゃんとシワを伸ばしてくださいまし！"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0203adv08_sherry001-0203adv08_sherry002-0203adv08_sherry003.ogg", "text": {"hk": "好～是這樣嗎？啊。不小心撕破了……欸嘿☆", "ja": "はーい、こんな感じですか？あっ破れちゃいました……てへ☆。"}},
      {"speaker": "hanna", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0203adv08_hanna002.ogg", "text": {"hk": "你還「欸嘿」！你真是個傻大力！", "ja": "てへ、じゃねーですわよ！ほんっとに馬鹿力なんですから！"}},
      {"speaker": "sherry", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0203adv08_sherry004.ogg", "text": {"hk": "對不起～！我也沒用力啊，真沒想到……", "ja": "ごめんなさい～！そんなに力を入れたつもりはなかったんですけど……。"}}
    ]
  },
  {
    "id": "sherry_coco_archive",
    "pair": ["sherry", "coco"],
    "turns": [
      {"speaker": "sherry", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0101adv32_sherry001.ogg", "text": {"hk": "你說你很忙，那可可你在忙甚麼？", "ja": "忙しいって、ココさんは何をしているんです？"}},
      {"speaker": "coco", "posture": "default", "audio": "/assets/audio/voice/dialogue/0101adv32_coco005.ogg", "text": {"hk": "我在確認昨天直播的回放。", "ja": "昨日の配信アーカイブの確認。"}},
      {"speaker": "sherry", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0101adv32_sherry002.ogg", "text": {"hk": "哦！竟然還可以保存回放。功能還蠻全的耶。", "ja": "へえ！ アーカイブが残せるんですね。やたらと凝ってるんですねぇ。"}}
    ]
  },
  {
    "id": "sherry_coco_late",
    "pair": ["sherry", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0103adv18_coco001.ogg", "text": {"hk": "為甚麼總是隨便定時間啊！？", "ja": "なんでいっつも時間適当なワケ！？"}},
      {"speaker": "sherry", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/sherry_sorry.ogg", "text": {"hk": "對不起嘛～！", "ja": "ごめんなさい～！"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/coco_noisy.ogg", "text": {"hk": "吵死了！", "ja": "うるさい！"}}
    ]
  },
  {
    "id": "sherry_meruru_praise",
    "pair": ["sherry", "meruru"],
    "turns": [
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv14_sherry002.ogg", "text": {"hk": "你不用道歉啦！梅露露你很棒哦！", "ja": "謝らなくてもいいですよぉ！えらいです、メルルさん！"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0101adv14_meruru003.ogg", "text": {"hk": "講、講講講講太過了……", "ja": "そ、そんなそんなそんな……。"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/sherry_friends.ogg", "text": {"hk": "因為我們是夥伴嘛！", "ja": "私たちは仲間なんですから！"}}
    ]
  },
  {
    "id": "sherry_meruru_guard",
    "pair": ["sherry", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0101adv30_meruru001.ogg", "text": {"hk": "雪、雪莉小姐，你的臉色不是很好……", "ja": "シェ、シェリーさん、顔色がすぐれないように見えますが……。"}},
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0101adv30_sherry001.ogg", "text": {"hk": "雖說健康和充滿活力是我屈指可數的優點啦，但還是感覺好累啊。唔……不應該啊。", "ja": "健康と元気が取り柄なんですけどねー。さすがに疲れが出たのか、うーん……そんなはずないのになあ。"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0101adv30_meruru002.ogg", "text": {"hk": "請、請你休息一下！我去給你泡緩解疲勞的香草茶哦……！", "ja": "や、休んでください！疲れが取れるハーブティーを淹れます……！"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0101adv30_sherry002.ogg", "text": {"hk": "哇！謝謝你！", "ja": "わあい！ ありがとうございます！"}}
    ]
  },
  {
    "id": "sherry_meruru_picnic",
    "pair": ["sherry", "meruru"],
    "turns": [
      {"speaker": "sherry", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0103adv01_sherry011.ogg", "text": {"hk": "哦！就這麼辦吧！大家一起去野餐！", "ja": "おお！ それでいきましょう！みんなでピクニック！"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0103adv01_meruru007.ogg", "text": {"hk": "我、我來準備便當……！", "ja": "わ、私、お、お弁当作ります……！"}},
      {"speaker": "sherry", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv01_sherry012.ogg", "text": {"hk": "好朋友野餐大作戰開始啦！好開心～！", "ja": "仲良しピクニック大作戦ですね！わぁ～い！"}}
    ]
  },
  {
    "id": "hanna_coco_live",
    "pair": ["hanna", "coco"],
    "turns": [
      {"speaker": "coco", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0201adv05_coco001.ogg", "text": {"hk": "呀吼～我是澤渡可可哦～！你們能看到我嗎～？", "ja": "やっほ～沢渡ココだよ～！あてぃしのこと、見えてる～？"}},
      {"speaker": "hanna", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv05_hanna001.ogg", "text": {"hk": "喂，你在做甚麼啊……？", "ja": "ちょっと、何をしていますのあなた……？"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0201adv05_coco002.ogg", "text": {"hk": "別隨便進來啊！我現在正在直播呢！", "ja": "勝手に入んなって！今あてぃし、配信してるんだから！"}},
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0201adv05_hanna002.ogg", "text": {"hk": "直播……？還有這種功能嗎？", "ja": "配信……？ そんな機能もあるんですの？"}}
    ]
  },
  {
    "id": "hanna_coco_self",
    "pair": ["hanna", "coco"],
    "turns": [
      {"speaker": "hanna", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0201adv05_hanna003.ogg", "text": {"hk": "你在和誰說話啊……？", "ja": "あなた、誰と話してますの……？"}},
      {"speaker": "coco", "posture": "default", "audio": "/assets/audio/voice/dialogue/0201adv05_coco005.ogg", "text": {"hk": "哈？和自己啊。", "ja": "は？ あてぃしとだよ。"}},
      {"speaker": "hanna", "posture": "surprised", "audio": "/assets/audio/voice/dialogue/0201adv05_hanna004.ogg", "text": {"hk": "和自己說話？你是在自言自語嗎？你該不會是個瘋子吧？", "ja": "あてぃし？ 自分で自分に話しかけているってこと？あなたまさかやべーやつなんですの？"}},
      {"speaker": "coco", "posture": "angry", "audio": "/assets/audio/voice/dialogue/0201adv05_coco006.ogg", "text": {"hk": "都說了別進來啊大小姐！現在正到重要的地方呢！", "ja": "だからお嬢は入んなって！今重要なとこなんだから！"}}
    ]
  },
  {
    "id": "hanna_meruru_pantry",
    "pair": ["hanna", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/0103adv15_meruru003.ogg", "text": {"hk": "如果能找到麪粉和白糖的話，就可以做點心和麪包了……！", "ja": "小麦粉や砂糖があれば、お菓子やパンなんかも作れます……！"}},
      {"speaker": "hanna", "posture": "guide", "audio": "/assets/audio/voice/dialogue/0103adv15_hanna009.ogg", "text": {"hk": "一定要找到啊，梅露露！", "ja": "なんとしても探すのよメルルさん！"}},
      {"speaker": "meruru", "posture": "greet", "audio": "/assets/audio/voice/dialogue/0103adv15_meruru004.ogg", "text": {"hk": "好的……！", "ja": "はい……っ"}}
    ]
  },
  {
    "id": "hanna_meruru_leave",
    "pair": ["hanna", "meruru"],
    "turns": [
      {"speaker": "hanna", "posture": "default", "audio": "/assets/audio/voice/dialogue/hanna_meruru.ogg", "text": {"hk": "我、我們走吧，梅露露！", "ja": "い、行きましょうメルルさん！"}},
      {"speaker": "meruru", "posture": "blush", "audio": "/assets/audio/voice/dialogue/0101adv21_meruru002.ogg", "text": {"hk": "嗯、嗯……", "ja": "は、はぁい……っ"}},
      {"speaker": "hanna", "posture": "greet", "audio": "/assets/audio/voice/dialogue/hanna_breakfast.ogg", "text": {"hk": "我們去拿早餐吧……", "ja": "朝食を取りにいきましょう……"}}
    ]
  },
  {
    "id": "hanna_meruru_teaparty",
    "pair": ["hanna", "meruru"],
    "turns": [
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/meruru_tea.ogg", "text": {"hk": "我、我現在就去泡茶。", "ja": "い、今、お茶をいれますね。"}},
      {"speaker": "hanna", "posture": "greet", "audio": "/assets/audio/voice/dialogue/hanna_teaparty.ogg", "text": {"hk": "約好了要開茶會的哦！", "ja": "お茶会をする約束ですわ！"}},
      {"speaker": "meruru", "posture": "smile", "audio": "/assets/audio/voice/dialogue/meruru_face.ogg", "text": {"hk": "就連現在，你看起來也很開心哦。", "ja": "今だって、楽しそうなお顔されてますよ。"}}
    ]
  },
  {
    "id": "coco_meruru_sleep",
    "pair": ["coco", "meruru"],
    "turns": [
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102adv14_coco001.ogg", "text": {"hk": "呼啊～，好睏……沒勁……", "ja": "ふあ～、ねむ……だる……。"}},
      {"speaker": "meruru", "posture": "thinking", "audio": "/assets/audio/voice/dialogue/0102adv14_meruru001.ogg", "text": {"hk": "可、可可小姐，你最近是不是晝夜顛倒了？你的臉色看上去不太好……", "ja": "コ、ココさん、最近昼夜逆転してませんか？少し顔色が悪いように見えます……。"}},
      {"speaker": "coco", "posture": "default", "audio": "/assets/audio/voice/dialogue/0102adv14_coco003.ogg", "text": {"hk": "我想幾點睡就幾點睡，想幾點起就幾點起，又沒影響到其他人。", "ja": "別にいつ寝ていつ起きたっていいじゃん。誰に迷惑かけるわけでもないんだし。"}},
      {"speaker": "meruru", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0102adv14_meruru003.ogg", "text": {"hk": "嗚、嗚嗚……可是，我很擔心你……", "ja": "う、うぅ……でも、心配なんです……。"}}
    ]
  },
  {
    "id": "coco_meruru_cold",
    "pair": ["coco", "meruru"],
    "turns": [
      {"speaker": "coco", "posture": "pensive", "audio": "/assets/audio/voice/dialogue/0105adv04_coco010.ogg", "text": {"hk": "好冷！冷死了！受不了啦！！", "ja": "さむ！ 寒すぎ！ 無理！！"}},
      {"speaker": "meruru", "posture": "guide", "audio": "/assets/audio/voice/dialogue/meruru_tea.ogg", "text": {"hk": "我、我現在就去泡茶。", "ja": "い、今、お茶をいれますね。"}},
      {"speaker": "coco", "posture": "blush", "audio": "/assets/audio/voice/dialogue/coco_glad.ogg", "text": {"hk": "我很高興哦。", "ja": "嬉しいよ。"}}
    ]
  }
];
