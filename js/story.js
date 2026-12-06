/* ============================================================
 * 《樱色回声》 Sakura Echo —— 剧本
 * 校园纯爱 / 双女主 / 分支多结局
 * 指令说明：
 *  {bg:'xxx'}        切换背景（交叉淡入淡出）
 *  {bgm:'daily'|'love'|'title'|null}  切换音乐
 *  {chapter:'序章', title:'风起的坡道'}  章节卡
 *  {show:'koharu', expr:'shy', pos:'left'}  显示/更新立绘
 *  {hide:'koharu'}   移除立绘
 *  {say:'narr'|'yuuto'|'koharu'|'mio'|'???', text:'...'}
 *  {choice:[{text, add:{koharu:2}, goto:'label'}]}
 *  {goto:'label'}
 *  {route:true}      按好感度判定线路
 *  {cg:'koharu_end'} / {cg:null}  全屏CG
 *  {ending:{id,title,cg,text}}    结局画面
 * ============================================================ */
window.STORY = {
  start: 'prologue',
  labels: {

    /* ---------------- 序章 · 风起的坡道 ---------------- */
    prologue: [
      { bgm: 'daily' },
      { chapter: '序章', title: '风起的坡道' },
      { bg: 'sakura_road' },
      { say: 'narr', text: '四月的风，带着花瓣，和一点尚未褪尽的凉意。' },
      { say: 'narr', text: '樱丘学园的上学坡道两侧，樱花满开。每当风过，便下起一场粉白色的雪。' },
      { say: 'narr', text: '我叫悠斗，这所学校二年级的学生。今天本该和往常无数个春天一样，踩着花瓣走进校门——' },
      { say: 'narr', text: '直到那阵风，把一张纸，轻轻拍在了我的脸上。' },
      { say: 'yuuto', text: '……纸？' },
      { say: 'narr', text: '那是一张速写。铅笔的线条轻盈而温柔，画的正是这条坡道——樱花、晨光，还有一个模糊的、背着书包的少年背影。' },
      { say: '???', text: '啊……对、对不起！' },
      { show: 'koharu', expr: 'normal', pos: 'center' },
      { say: 'narr', text: '坡道下方，一位少女气喘吁吁地跑上来。浅棕色的长发沾着花瓣，怀里紧紧抱着一本速写本。' },
      { say: 'koharu', text: '那个……那张纸，是我的。被风、被风吹走了……' },
      { say: 'yuuto', text: '给。画得真好啊，这条坡道。' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '诶……谢、谢谢。只是……随便画画而已。' },
      { say: 'narr', text: '她接过速写的指尖轻轻一顿，视线落在画上，又很快移开。' },
      { show: 'koharu', expr: 'normal' },
      { say: 'koharu', text: '我叫樱井小春。二年级……那个，请多指教。' },
      { say: 'yuuto', text: '我是悠斗。樱井同学，是美术部的？' },
      { say: 'koharu', text: '嗯。……你怎么知道？' },
      { say: 'yuuto', text: '速写本的封面上写着呢，「美术部 樱井」。' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '啊……是、是这样啊。' },
      { say: 'narr', text: '她抱紧速写本，耳尖微微泛红。春风绕过她的发梢，把一片花瓣别在了那枚樱花发夹旁边。' },
      { say: '???', text: '悠——斗——！一大早就在坡道上和女孩子聊天，很闲嘛。' },
      { show: 'koharu', pos: 'right' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { say: 'yuuto', text: '早坂……你今天也很有精神啊。' },
      { say: 'mio', text: '那叫活力！……欸，这位是？' },
      { say: 'koharu', text: '我、我是樱井小春。刚才速写被风吹走，是悠斗君帮我捡到的。' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '哦——缘分嘛！我叫早坂澪，这家伙的青梅竹马。从小学到现在的，孽、缘。' },
      { say: 'yuuto', text: '你自己都说是孽缘了啊。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '有意见？' },
      { say: 'narr', text: '澪夸张地瞪我一眼，随即大笑起来。小春也忍不住，轻轻笑出了声。花瓣从三人之间穿过。' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '好了好了，再不走要迟到了！樱井同学也一起吧？' },
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '……嗯！' },
      { hide: 'mio' },
      { hide: 'koharu' },
      { say: 'narr', text: '四月的第一个早晨，就这样，被一张速写悄悄地改写了。' },
      { goto: 'chapter1' }
    ],

    /* ---------------- 第一章 · 午后的两种邀请 ---------------- */
    chapter1: [
      { chapter: '第一章', title: '午后的两种邀请' },
      { bg: 'classroom' },
      { say: 'narr', text: '我们的教室在二楼，靠窗的位置能看见樱花。我的同桌，很不幸——或者说很幸运——是澪。' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { say: 'mio', text: '悠斗，新学期又是同桌欸。班主任肯定是故意的。' },
      { say: 'yuuto', text: '是你自己跟老师说想坐这儿的吧。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '啰、啰嗦。看破不说破，是青梅竹马的基本礼仪。' },
      { hide: 'mio' },
      { say: 'narr', text: '而斜前方靠窗的座位——小春正望着窗外，铅笔在指间轻轻转动，不知道在描摹哪一朵云的形状。' },
      { say: 'narr', text: '午休铃响了。我摸了摸口袋里的面包，忽然意识到，自己有两个可以去的地方。' },
      { choice: [
        { text: '去美术室，看看小春的画', add: { koharu: 2 }, goto: 'art1' },
        { text: '帮澪去图书室搬书', add: { mio: 2 }, goto: 'lib1' },
        { text: '哪儿也不去，在教室补觉', goto: 'nap1' }
      ] }
    ],

    art1: [
      { bg: 'artroom' },
      { say: 'narr', text: '美术室的门虚掩着。午后的光从高窗斜照进来，把画架、石膏像和浮尘都镀成了蜂蜜色。' },
      { show: 'koharu', expr: 'normal', pos: 'center' },
      { say: 'koharu', text: '……悠斗君？你怎么来了。' },
      { say: 'yuuto', text: '路过。想看看，画出那张速写的人，平时都在画些什么。' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '都、都是些不成样子的东西……' },
      { say: 'narr', text: '她嘴上这么说，却还是把画架轻轻转向了我。画布上是一片未完成的天空，云的边缘留着细碎的、樱花色的光。' },
      { say: 'yuuto', text: '明明就很好看。……为什么云是粉色的？' },
      { show: 'koharu', expr: 'normal' },
      { say: 'koharu', text: '因为春天的云，会记住樱花的颜色呀。' },
      { say: 'narr', text: '她说这句话的时候没有看我，睫毛上落着一小片阳光。我忽然不知道该接什么，只好也抬头看云。' },
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '那个……如果不嫌弃的话，以后也可以来看。你来看的时候，我好像……会画得比较顺利。' },
      { say: 'narr', text: '美术室里很静，静得能听见铅笔滚过桌面的声音。' },
      { goto: 'common2' }
    ],

    lib1: [
      { bg: 'library' },
      { say: 'narr', text: '图书室里飘着旧纸张和木头混合的气味。澪站在推车前，怀里抱着一摞比下巴还高的书。' },
      { show: 'mio', expr: 'normal', pos: 'center' },
      { say: 'mio', text: '来得正好！这摞麻烦放到第三排，这摞放窗边——小心点，都是绝版的老书。' },
      { say: 'yuuto', text: '是是。……话说回来，你还真喜欢图书委员这份工作啊。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '什么叫「这份工作」，这叫使命！' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '……你不记得啦？小学的时候，你在这——不是，在区图书馆，把一本《银河铁道之夜》让给了我。' },
      { say: 'yuuto', text: '有这回事？' },
      { say: 'mio', text: '有！最后一本，你明明也想看。……从那时候起我就觉得，书这种东西啊，是会替人记住一些事的。' },
      { say: 'narr', text: '她低头抚过书脊，声音忽然轻了下来。窗外的光落在她的发夹上，明黄色，像一小截被留下的夕阳。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '总、总之！搬完请你喝果汁，自动贩卖机那种高级货！' },
      { say: 'narr', text: '我笑着应了。有些话她没说完，但我好像，听懂了一点点。' },
      { goto: 'common2' }
    ],

    nap1: [
      { bg: 'classroom' },
      { say: 'narr', text: '我把校服外套叠成枕头，决定和这个春天和解——先睡一觉再说。' },
      { say: 'narr', text: '迷迷糊糊间，似乎有花瓣从窗口飘进来，落在桌上。' },
      { say: '???', text: '——悠斗。——悠斗君。' },
      { show: 'mio', expr: 'serious', pos: 'left' },
      { show: 'koharu', expr: 'normal', pos: 'right' },
      { say: 'mio', text: '起床啦！下午第一节是老班的课，你想被粉笔头狙击吗。' },
      { say: 'koharu', text: '那个……你的桌上，有花瓣。我帮你画下来了，就当……速写的回礼。' },
      { say: 'narr', text: '桌角多了一张小小的便签，铅笔画着熟睡的少年，和停在他肩头的一枚花瓣。' },
      { say: 'yuuto', text: '……画里的我，睡得也太香了吧。' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '事实就是如此！走了走了，上课！' },
      { hide: 'mio' },
      { hide: 'koharu' },
      { say: 'narr', text: '那张便签，我夹进了课本最里层。' },
      { goto: 'common2' }
    ],

    /* ---------------- 第二章 · 樱祭 ---------------- */
    common2: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { chapter: '第二章', title: '樱祭' },
      { bg: 'classroom' },
      { say: 'narr', text: '一周后，学校公布了「樱祭」的安排——樱花满开的周末，校园向所有人开放。' },
      { say: 'narr', text: '美术部要办一场「樱花写生展」，图书委员要开一间「旧书咖啡」。而我所在的班级，只负责一件事：出人力。' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { show: 'koharu', expr: 'normal', pos: 'right' },
      { say: 'mio', text: '悠斗！旧书咖啡缺一个能搬书又能收银的，我看你骨骼清奇——' },
      { say: 'koharu', text: '那、那个……写生展的布置，也想请悠斗君帮忙。画框很重，而且……' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '……而且，有你在的话，会比较安心。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '欸——樱井同学，先来后到哦？' },
      { say: 'narr', text: '两道视线同时落在我身上。窗外的樱花晃了晃，我咽了口唾沫。' },
      { choice: [
        { text: '答应小春，帮忙布置写生展', add: { koharu: 2 }, goto: 'art2' },
        { text: '答应澪，帮忙准备旧书咖啡', add: { mio: 2 }, goto: 'lib2' },
        { text: '「我……两边都去看看吧」', goto: 'both2' }
      ] }
    ],

    art2: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { bg: 'artroom' },
      { show: 'koharu', expr: 'happy', pos: 'center' },
      { say: 'koharu', text: '真的吗？……太好了。' },
      { say: 'narr', text: '她笑起来的时候，眼睛会弯成两道很浅的桥。' },
      { say: 'narr', text: '接下来的几天，放学后我都泡在美术室。挂画框、调灯光、给每幅画写小小的说明卡。' },
      { say: 'koharu', text: '悠斗君的字，意外的端正呢。' },
      { say: 'yuuto', text: '「意外的」是多余的。……这幅画，也是这次要展出的？' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '啊，那幅还、还没完成。现在不能看。' },
      { say: 'narr', text: '她慌忙用白布盖住角落里的画架。只来得及瞥见一角——像是坡道，和漫天的花瓣。' },
      { goto: 'lunch' }
    ],

    lib2: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { bg: 'library' },
      { show: 'mio', expr: 'normal', pos: 'center' },
      { say: 'mio', text: '成交！那从明天开始，你就是旧书咖啡的正式店员二号了。' },
      { say: 'yuuto', text: '一号是谁？' },
      { say: 'mio', text: '当然是我，店长兼看板娘。' },
      { say: 'narr', text: '接下来的几天，放学后我都泡在图书室。给旧书定价、写推荐卡、试做要附赠的书签。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '这本书要放在最显眼的位置。……因为，是它把我变成现在这样的。' },
      { say: 'narr', text: '她推过来一本旧旧的《银河铁道之夜》。书脊上贴着一枚褪色的樱花贴纸。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '樱祭那天，你要第一个来看哦。说好了。' },
      { goto: 'lunch' }
    ],

    both2: [
      { bg: 'classroom' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { show: 'koharu', expr: 'normal', pos: 'right' },
      { say: 'mio', text: '唔，也行吧，机动人员也是宝贵战力！' },
      { say: 'koharu', text: '嗯……两边都辛苦你了。' },
      { hide: 'mio' },
      { hide: 'koharu' },
      { say: 'narr', text: '于是接下来的几天，我像个钟摆一样，在美术室和图书室之间来回。虽然忙碌，却意外地充实。' },
      { goto: 'lunch' }
    ],

    /* ---------------- 天台 · 午休 ---------------- */
    lunch: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { bg: 'rooftop' },
      { say: 'narr', text: '某个忙碌的中午，我逃也似的躲上了天台。春风把云推得很快，影子在地面上一路小跑。' },
      { say: 'narr', text: '然而天台已经有人了。' },
      { say: 'narr', text: '——抱着速写本的小春，和拎着便当袋的澪，同时回头看我。' },
      { show: 'koharu', expr: 'normal', pos: 'right' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { say: 'mio', text: '哦，悠斗。来得正好，我妈今天便当做多了。' },
      { say: 'koharu', text: '那、那个……我买了蜜瓜包，两个人吃的话，有点多……' },
      { say: 'narr', text: '春风忽然停了半秒。我感觉自己站在了人生的十字路口。' },
      { choice: [
        { text: '坐到小春旁边，分她一半午餐时间', add: { koharu: 1 }, goto: 'lunch_k' },
        { text: '接过澪的便当，大快朵颐', add: { mio: 1 }, goto: 'lunch_m' }
      ] }
    ],

    lunch_k: [
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '……！那，一人一半。' },
      { say: 'narr', text: '蜜瓜包的甜香混着风里的花味。小春小口小口地吃着，忽然把速写本递过来。' },
      { show: 'koharu', expr: 'normal' },
      { say: 'koharu', text: '你看，今天的云。像不像一只正在打哈欠的猫？' },
      { say: 'yuuto', text: '……像。而且是一只吃得很饱的猫。' },
      { say: 'koharu', text: '呵呵。……和你说话的时候，云好像都走得慢一点。' },
      { say: 'narr', text: '澪在一旁大声说着「蜜瓜包不错嘛给我一口」，风重新吹了起来。' },
      { goto: 'chapter3' }
    ],

    lunch_m: [
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '对吧对吧！玉子烧是我卷的，那层焦糖色，是自信之作！' },
      { say: 'yuuto', text: '……真的假的，这也太好吃了。早坂，你以后一定会是个好店长。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '什、什么嘛，突然夸人……吃你的玉子烧啦！' },
      { say: 'narr', text: '她别过脸去，耳尖比玉子烧的焦糖色还深一点。小春在一旁微笑着，把这一幕轻轻画了下来。' },
      { goto: 'chapter3' }
    ],

    /* ---------------- 第三章 · 樱祭前夜 ---------------- */
    chapter3: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { chapter: '第三章', title: '樱祭前夜' },
      { bg: 'classroom' },
      { say: 'narr', text: '樱祭前夜。夕阳把教室染成温暖的橘色，黑板上写着明天的值班表。' },
      { say: 'narr', text: '收拾书包的时候，手机震了两下。' },
      { say: 'koharu', text: '（消息）悠斗君，写生展的最后一幅画……我想在今晚完成它。如果你能来看一眼，我会很高兴。' },
      { say: 'mio', text: '（消息）悠斗！旧书咖啡的布置还差最后一点，今晚来图书室帮我收尾吧？请你喝珍藏的奶茶！' },
      { say: 'narr', text: '我握着手机，站在被夕阳拉长的影子里。' },
      { choice: [
        { text: '去美术室，陪小春完成最后一幅画', add: { koharu: 2 }, goto: 'eve_k' },
        { text: '去图书室，帮澪完成最后的布置', add: { mio: 2 }, goto: 'eve_m' },
        { text: '回复「加油」，然后直接回家', goto: 'eve_n' }
      ] }
    ],

    eve_k: [
      { bg: 'artroom' },
      { bgm: 'love' },
      { show: 'koharu', expr: 'normal', pos: 'center' },
      { say: 'narr', text: '美术室只开了一盏灯。小春站在画架前，回头看我，眼睛比灯还亮。' },
      { say: 'koharu', text: '你来了。……那，我可以开始画最后一笔了。' },
      { say: 'yuuto', text: '最后一笔？' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '嗯。这幅画，一直在等一个……让我敢画完它的人。' },
      { say: 'narr', text: '笔尖落在画布上的声音很轻。我没有追问，只是安静地，陪她站了很久很久。' },
      { goto: 'festival_day' }
    ],

    eve_m: [
      { bg: 'library' },
      { bgm: 'love' },
      { show: 'mio', expr: 'normal', pos: 'center' },
      { say: 'narr', text: '图书室的灯只亮了一排。澪踩着凳子，把最后一条彩旗挂上书架。' },
      { say: 'mio', text: '好——完工！……欸，你说，明天真的会有人来看旧书吗？' },
      { say: 'yuuto', text: '会啊。因为这里有个，把每本书都当成老朋友的人。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '……你这家伙，偶尔说出来的话，还挺犯规的。' },
      { say: 'narr', text: '她从凳子上跳下来，把一杯奶茶塞进我手里。杯壁温热，像这个夜晚一样。' },
      { goto: 'festival_day' }
    ],

    eve_n: [
      { bg: 'sakura_road' },
      { say: 'narr', text: '我分别回复了「加油」，背起书包回家。坡道上的樱花在暮色里安静地落着。' },
      { say: 'narr', text: '有些心意，当时只道是寻常。' },
      { goto: 'festival_day' }
    ],

    /* ---------------- 第四章 · 樱祭当日 ---------------- */
    festival_day: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { chapter: '第四章', title: '樱祭当日' },
      { bg: 'festival' },
      { bgm: 'daily' },
      { say: 'narr', text: '翌日清晨，阳光越过围墙上垂下的花枝，把樱祭的彩旗一面面点亮。' },
      { say: 'narr', text: '中庭搭起了粉白相间的帐篷。风穿过灯笼与彩旗，带来咖啡、旧纸张和甜团子的香气。' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { show: 'koharu', expr: 'normal', pos: 'right' },
      { say: 'mio', text: '旧书咖啡，正式开张！本店今日限定——买书送书签，帮忙收银送店长的笑容！' },
      { say: 'koharu', text: '写生展也准备好了。那、那个……我的画，挂在最里面。' },
      { say: 'yuuto', text: '你们一个报菜单，一个报展讯，配合得还挺默契。' },
      { say: 'narr', text: '两处摊位只隔着一排樱花树。小春的画架朝着晨光，澪的旧书在帘下投出整齐的方影。' },
      { say: 'mio', text: '因为是我特意换的位置！这样机动人员一抬头，就能看见两边需要帮忙的地方。' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '不过，在开始当机动人员之前……可以先陪我走一小段吗？' },
      { choice: [
        { text: '先去写生展，帮小春挂最后一批速写', goto: 'festival_art' },
        { text: '先去旧书咖啡，替澪顶上早班收银', goto: 'festival_book' },
        { text: '先把三人做的导览牌搬到路口', goto: 'festival_guide' }
      ] }
    ],

    festival_art: [
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '那，最后这箱就拜托你了。最上面那张……是我今天早晨刚画的。' },
      { say: 'narr', text: '我踮脚挂好速写。画上，澪举着咖啡杯追赶一片被风卷走的推荐卡，旁边的小春笑得直不起腰。' },
      { say: 'mio', text: '等等，为什么先画我出丑！……算了，推荐卡可以换，这幅得给我留一张。' },
      { say: 'koharu', text: '嗯。因为昨天的事，和今天的事，我都想好好留下来。' },
      { goto: 'festival_market' }
    ],

    festival_book: [
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '店员二号，来得正好！硬币盘、收据、推荐卡——还有最重要的，别让红茶泡过头。' },
      { say: 'narr', text: '我接过围裙，在第一波客人到来前找回昨晚练习的节奏。澪报书名，我找零，竟没有出一次错。' },
      { say: 'koharu', text: '我把写生展的书签拿来了。放在旧书咖啡这里……应该会有人喜欢。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '当然要放最显眼的位置。买一本书，就把一小片春天一起带走嘛。' },
      { goto: 'festival_market' }
    ],

    festival_guide: [
      { say: 'narr', text: '导览牌比想象中沉。我们一人抬一边，澪在后面扶着那只摇摇晃晃的纸樱花。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '往左半步！不是，悠斗你的左！……好了，再歪一点就真成现代艺术了。' },
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '歪一点也可爱呀。我在旁边补一朵小花，就当它是故意倾斜的。' },
      { say: 'narr', text: '第一批客人循着导览牌走来，有人去挑书，有人停在小春的画前，也有人笑着念出我们写歪的欢迎词。' },
      { goto: 'festival_market' }
    ],

    festival_market: [
      { show: 'mio', expr: 'normal', pos: 'left' },
      { show: 'koharu', expr: 'normal', pos: 'right' },
      { say: 'narr', text: '日头渐渐升高，摊位前的人气也旺了起来。三个人分吃一盘团子，权当迟到的早餐。' },
      { say: 'yuuto', text: '忙成这样还能吃到团子，樱祭比我想的体贴多了。' },
      { say: 'narr', text: '话音刚落，我的袖口忽然被轻轻拽住。一个抱着绘本的小女孩站在旁边，眼圈红红的。' },
      { say: '???', text: '哥哥……我找不到妈妈了。我把送给她的画，也弄坏了……' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '别慌，先告诉我你叫什么。小铃？好，小铃，我们一起想办法。' },
      { say: 'narr', text: '她摊开掌心。皱巴巴的画纸被风吹裂了一角，上面是一位穿黄色裙子的女人，和一棵开满花的树。' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '画还在，心意也还在。我们只是……需要让妈妈知道你在哪里。' },
      { choice: [
        { text: '陪小春用速写给妈妈画出辨认标记', goto: 'festival_draw' },
        { text: '和澪一起用绘本带小铃去失物招领处', goto: 'festival_story' }
      ] }
    ],

    festival_draw: [
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '小铃，可以把妈妈的发型告诉我吗？我们画一张「正在找你」的画，请路过的人也帮忙看。' },
      { say: 'narr', text: '铅笔飞快地走着。小铃说到妈妈笑起来有酒窝时，终于也露出一点笑意。' },
      { say: '???', text: '妈妈还有黄色的发圈！和这个一样！' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '黄色裙子、黄色发圈，还买了绘本——我去旧书咖啡问刚才的客人，你们去服务台！' },
      { goto: 'festival_reunion' }
    ],

    festival_story: [
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '那店长先借你一本书。看到这只迷路的小猫没有？它最后也找到家啦。我们陪它读完，妈妈就找到我们了。' },
      { say: 'narr', text: '澪把故事讲得像一场冒险。小铃抱紧绘本，跟着我们一步一步走向失物招领处。' },
      { say: 'koharu', text: '我记得那位黄裙子的客人。她刚才在写生展问过服务台的方向，我去那边看看。' },
      { say: 'yuuto', text: '好，我陪小铃留在这里。你找到人就朝这边挥挥手。' },
      { goto: 'festival_reunion' }
    ],

    festival_reunion: [
      { show: 'mio', expr: 'normal', pos: 'left' },
      { show: 'koharu', expr: 'happy', pos: 'right' },
      { say: 'narr', text: '没过多久，一位穿黄色裙子的女士从人群里跑来。小铃喊了一声「妈妈」，像小石子一样扑进她怀里。' },
      { say: '???', text: '谢谢你们。她一转眼就不见了，我真的……谢谢。' },
      { say: 'mio', text: '下次把妈妈的电话号码写进绘本里吧。书会替人记住故事，也能替人记住回家的路。' },
      { say: 'koharu', text: '还有这个。裂开的地方我用樱花补好了……送给妈妈的话，她一定会喜欢。' },
      { say: 'narr', text: '小铃郑重地道谢，又把三张樱花贴纸分给我们。最小的一张给了我，说我像绘本里带路的狗。' },
      { say: 'yuuto', text: '为什么不是带路的少年？……算了，能帮上忙就好。' },
      { say: 'narr', text: '小春笑得捂住嘴，澪更是笑得直不起腰。小铃牵着妈妈离开时，还一步三回头地朝我们挥手。' },
      { say: 'narr', text: '午后的轮班铃从教学楼传来。三张歪歪扭扭的贴纸，在各自掌心闪着一样的光。' },
      { say: 'mio', text: '好啦，店长该回去救场了。等收摊以后，谁都不许先走！' },
      { say: 'koharu', text: '嗯。说好了。……今天的最后，也一起吧。' },
      { hide: 'mio' },
      { hide: 'koharu' },
      { say: 'narr', text: '花瓣从分岔的小路之间吹过。我望着她们跑回各自的摊位，忽然觉得，这个春天已经有了值得记住的形状。' },
      { goto: 'route_check' }
    ],

    route_check: [
      { route: true }
    ],

    /* ---------------- 小春线 · 你画中的春天 ---------------- */
    route_koharu: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { chapter: '小春线', title: '你画中的春天' },
      { bg: 'sakura_road' },
      { bgm: 'daily' },
      { say: 'narr', text: '午后，晴空。坡道两侧挂满了写生展的导览旗，花瓣一路铺到美术馆——也就是被布置一新的美术室。' },
      { bg: 'artroom' },
      { say: 'narr', text: '展厅里人头攒动。而最中央的那幅画前，围着最多的人。' },
      { say: 'narr', text: '那是一幅油画：春日的坡道，漫天的花瓣，晨光里，一个少年弯下腰，捡起一张被风吹走的速写。' },
      { say: 'yuuto', text: '这是……' },
      { show: 'koharu', expr: 'shy', pos: 'center' },
      { say: 'koharu', text: '《坡道上的你》。……是这次的，主展品。' },
      { say: 'narr', text: '她站到我身边，声音轻得像一片花瓣落地。' },
      { say: 'koharu', text: '其实那天，被风吹走的速写，我追了一路。……可是画里的那个背影，我已经偷偷画过很多次了。' },
      { say: 'koharu', text: '每天上学，你都走在我前面一点。樱花落在你肩上的时候，我就想，啊，春天原来是有形状的。' },
      { say: 'narr', text: '她的话音刚落，画前便响起一声不太客气的轻笑。一名外校参观者抱着手臂，打量着画布。' },
      { say: '???', text: '这不就是一条普通的上学路吗？人物也没什么特别，放在主展区，会不会太夸张了？' },
      { say: 'narr', text: '周围的交谈声低下去。小春抱着速写本，刚刚提起的一点勇气像被风猛地吹散。' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '……对不起。可能，确实是我太看重自己的心情了。' },
      { say: 'yuuto', text: '等一下。你可以不喜欢，但我不觉得这幅画该被一句「普通」带过去。' },
      { say: '???', text: '你懂画？' },
      { say: 'yuuto', text: '我不懂技法。可我知道，那些花瓣为什么都朝一个方向，也知道被风吹走的那张速写为什么会落进画里。' },
      { say: 'yuuto', text: '她没有随手选一条坡道。她是在把不敢告诉别人的心意，一遍一遍画到敢拿出来为止。' },
      { say: 'narr', text: '对方怔了怔，再看向画时，目光在那张翻飞的速写上停了很久。他没有再笑，只留下句「原来如此」便退开了。' },
      { say: 'koharu', text: '悠斗君……谢谢。明明刚才还在害怕被误会，可你一站出来，我就差点哭出来了。' },
      { say: 'yuuto', text: '先别在展厅里掉眼泪，不然大家会以为那幅画还藏着催泪机关。去天台透口气吧。' },
      { say: 'narr', text: '她被逗得轻轻笑了一下。向部长打过招呼后，我们离开人群，沿楼梯慢慢走上天台。' },
      { hide: 'koharu' },
      { bg: 'rooftop' },
      { show: 'koharu', expr: 'shy', pos: 'center' },
      { say: 'narr', text: '天台的门在身后合上，展厅的喧闹一下远了。云从我们头顶经过，风把小春的发梢吹得轻轻起伏。' },
      { say: 'koharu', text: '腿还在发抖呢。原来把画挂出去，比画一百张速写都要难。' },
      { say: 'yuuto', text: '但你还是挂出来了。而且我刚才说的，没有一句是为了替你解围临时编的。' },
      { say: 'koharu', text: '那……你看到我偷偷画了那么多次，会不会生气？' },
      { say: 'yuuto', text: '只是有点吃惊。想到每次回头时，你也许就在后面认真看我，连昨天的自己都觉得有点羡慕。' },
      { show: 'koharu', expr: 'normal' },
      { say: 'koharu', text: '我画的时候，总觉得那条坡道很长。只要一直画下去，好像就能一直和你保持同样的距离。' },
      { say: 'yuuto', text: '可画里那个人的背影，看起来有点孤单。下次画我的时候，记得在旁边留一个位置。' },
      { say: 'narr', text: '小春抬起头。她没有立刻回答，只把速写本抱在胸前，指尖慢慢收紧。' },
      { say: 'koharu', text: '你总是这样……把我以为很难说出口的事，说得像明天也能做到。' },
      { say: 'yuuto', text: '因为不是让你一个人去想啊。至少下次有人再问那幅画，我会陪你一起回答。' },
      { say: 'narr', text: '风吹过水箱旁的栏杆，发出很轻的一声。她朝我靠近半步，又像是鼓起了更大的勇气，再靠近半步。' },
      { say: 'koharu', text: '等回到展厅，我想把说明卡上的标题补完整。然后……还有一句话，想在画里的那个地方告诉你。' },
      { say: 'narr', text: '她说完便笑了，眼底还留着一点湿意，却不再躲闪。我忽然明白，下一句话不能再由别人替她说，也不能再装作听不懂。' },
      { say: 'yuuto', text: '小春……' },
      { show: 'koharu', expr: 'normal' },
      { say: 'koharu', text: '去坡道上吧。画里的风景，我想和你一起，再看一次。' },
      { hide: 'koharu' },
      { bg: 'sakura_road' },
      { bgm: 'love' },
      { say: 'narr', text: '我们并肩走上坡道。风起了，花吹雪在我们之间打着旋。' },
      { show: 'koharu', expr: 'shy', pos: 'center' },
      { say: 'koharu', text: '悠斗君。我这个人，不太会说话。开心的事、难过的事，都只会画下来。' },
      { say: 'koharu', text: '所以……这幅画的下一页，以后的每一页，可不可以，都有你在？' },
      { say: 'narr', text: '她仰起脸。琥珀色的眼睛里，盛着一整个摇晃的春天。' },
      { say: 'yuuto', text: '——可以哦。不如说，不许没有我。' },
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '……嗯！' },
      { say: 'narr', text: '她笑了。那是我见过最明亮的一笔颜色。' },
      { cg: 'koharu_end' },
      { say: 'narr', text: '风又起来了。漫天的花瓣里，她轻轻握住了我的袖口。这个春天，终于被我们，画进了彼此的画里。' },
      { ending: { id: 'koharu', title: '你画中的春天', cg: 'koharu_end', text: '「樱花每年都会再开。而我的每一幅春天里，都有你。」——小春线 · 完' } }
    ],

    /* ---------------- 澪线 · 书页间的春风 ---------------- */
    route_mio: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { chapter: '澪线', title: '书页间的春风' },
      { bg: 'library' },
      { bgm: 'daily' },
      { say: 'narr', text: '午后，旧书咖啡迎来了最热闹的时段。窗边的位置被阳光晒得暖烘烘的，旧书的气味混着红茶的香。' },
      { show: 'mio', expr: 'normal', pos: 'center' },
      { say: 'mio', text: '欢迎光临——啊，是悠斗。店长特批，给你留了最好的位置。' },
      { say: 'narr', text: '她把我按在窗边，端来一杯红茶，和一本旧旧的《银河铁道之夜》。' },
      { say: 'narr', text: '可茶还没入口，门帘上的风铃便连着响了起来。三组客人同时进门，收银台前转眼排起小队。' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '店长特批临时改派——店员二号，先把围裙系上！窗边雅座等忙完再给你保留！' },
      { say: 'yuuto', text: '是是。三号桌红茶两杯，旧书三本，推荐卡别算进书价——对吧？' },
      { say: 'narr', text: '我端着托盘在书架间穿行，澪一边收银一边替客人找绝版的小册子。我们碰肩时，连说抱歉的空隙都没有。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '窗边那位婆婆要找有插图的版本，不是绿色书脊，是蓝色那本！还有，你的红茶我会重新泡！' },
      { say: 'yuuto', text: '知道了，店长。你也别一个人扛三摞书，给我两本！' },
      { say: 'narr', text: '午后的高峰终于过去。最后一位客人抱着书满意离开，风铃轻响，旧书咖啡重新听见茶叶舒展的声音。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '……刚才挺帅的嘛。尤其是那句「给我两本」。店员二号，今天可以加一颗方糖。' },
      { say: 'yuuto', text: '只有方糖？我可是连店长的背影都一起记住了。' },
      { say: 'narr', text: '澪嘟囔着「记住那个干什么」，替我把凉茶换成热的。窗边那本旧书仍在等我们，书脊上的樱花贴纸被晒得暖暖的。' },
      { say: 'yuuto', text: '这不是……非卖品吗？' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '对你开放特别借阅。……翻到第 88 页。' },
      { say: 'narr', text: '我依言翻开。书页之间，静静地躺着一枚樱花书签。花瓣已经褪成了淡淡的米色，边缘被摩挲得起了毛。' },
      { say: 'yuuto', text: '这是……小学的时候，我做的那枚？' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '……还留着哦。搬了三次家，换了很多本书，只有它，一直夹在这里。' },
      { say: 'mio', text: '那时候你把最后一本让给我，说「早坂你先看，看完讲给我听」。……结果我一直没讲完。因为讲完了，好像就没有理由，一直待在你身边了。' },
      { say: 'narr', text: '她把书签轻轻翻过来。褪色的透明胶片背面，还留着一道很细的铅笔线，像樱花枝伸到一半，停在书页边缘。' },
      { say: 'yuuto', text: '其实，这枚书签还有另一半。不是比喻——是真的，还有一枚能拼成同一根枝条的。' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '你居然还记得。我还以为，只有我把那种小孩子的手工当成宝贝。' },
      { say: 'narr', text: '记忆忽然回到小学的区图书馆。窗外下着雨，我们躲在阅览室的角落，把捡来的樱花夹进旧报纸。' },
      { say: 'yuuto', text: '（小学时）花瓣多的给你，枝杈多的给我。两枚拼在一起，就算约定：这本书看完，还要一起读下一本。' },
      { say: 'mio', text: '（小学时）那你可不许先看完！也不许嫌我讲着讲着就跑题！' },
      { say: 'narr', text: '我记得她当时举起半枚书签，郑重得像在交换什么宝物。也记得自己一直把另一半藏在铅笔盒最里面。' },
      { show: 'mio', expr: 'serious' },
      { say: 'mio', text: '可后来你的那枚不见了。我问你，你只说「大概弄丢了吧」。害我生气得一整天没把点心分你。' },
      { say: 'yuuto', text: '没丢。我怕你看见背面写的字，才故意换了话题。那枚现在还在小学的毕业纪念册里。' },
      { show: 'mio', expr: 'shy' },
      { say: 'mio', text: '……背面写了什么？你现在说，不许再拖到十年后。' },
      { say: 'yuuto', text: '「等早坂讲完，就和她一起读下一本。再下一本，也想一起。」字很丑，你不许笑。' },
      { say: 'narr', text: '澪睁大眼睛，脸一点点红到了耳尖。她用掌心盖住书签，像是终于把两根断开的枝条拼回了一处。' },
      { say: 'mio', text: '原来你也舍不得讲完。……笨蛋，那我们还装这么多年，很浪费书欸。' },
      { say: 'yuuto', text: '现在开始补也来得及。反正下一本、再下一本，我都还排着队。' },
      { say: 'narr', text: '她低下头，笑声轻得几乎听不见。旧书咖啡的风铃又响了一次，却没有人进来，只有春风替我们翻过一页。' },
      { say: 'narr', text: '她的声音越来越轻。窗外的喧闹，忽然变得很远。' },
      { say: 'mio', text: '今晚，旧书咖啡打烊之后……陪我去看看夜樱吧。剩下的故事，我想当面讲给你听。' },
      { hide: 'mio' },
      { bg: 'night_sakura' },
      { bgm: 'love' },
      { say: 'narr', text: '夜樱比想象中更安静。路灯把花瓣照成半透明的，一片一片，像慢慢落下的星屑。' },
      { show: 'mio', expr: 'shy', pos: 'center' },
      { say: 'mio', text: '悠斗。青梅竹马这个词，我说了十几年。……其实是因为，别的词，我一直不敢说出口。' },
      { say: 'mio', text: '吵你是假的，管你是装的。只有一件事是真的——' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '我喜欢你。从你把那本书让给我的那天起，一直，一直。' },
      { say: 'narr', text: '夜风掀起她的发梢。那双总是笑着的眼睛，此刻认真地、一眨不眨地望着我。' },
      { say: 'yuuto', text: '……那，这本书的结局，我们一起写吧。' },
      { say: 'mio', text: '……！笨蛋，这种台词，应该我先说……' },
      { cg: 'mio_end' },
      { say: 'narr', text: '她笑着，眼角却亮晶晶的。夜樱无声地落在我们之间。这个春天，书页间的风，终于吹到了最后一页——而下一页，是崭新的。' },
      { ending: { id: 'mio', title: '书页间的春风', cg: 'mio_end', text: '「讲了十几年的故事，结局是——请多指教，我的男朋友。」——澪线 · 完' } }
    ],

    /* ---------------- 普通结局 · 樱花落下的季节 ---------------- */
    route_normal: [
      { hide: 'koharu' },
      { hide: 'mio' },
      { chapter: '终章', title: '樱花落下的季节' },
      { bg: 'sakura_road' },
      { bgm: 'daily' },
      { say: 'narr', text: '午后，我暂时告别两人，一个人慢悠悠地逛遍了校园。' },
      { say: 'narr', text: '美术室的写生展前人头攒动。最中央的那幅画，被白布轻轻盖着，标签上写着「未完成」。' },
      { say: 'narr', text: '旧书咖啡的生意意外地好。澪在书架间穿梭，笑声隔着老远就能听见。她朝我挥了挥手，我也挥了挥手。' },
      { say: 'narr', text: '小春坐在展厅的角落画画。我路过时，她抬起头，对我露出一个浅浅的微笑。' },
      { bg: 'festival' },
      { say: 'narr', text: '临近闭园，中庭响起收摊的铃声。灯笼次第亮起，白天拥挤的小路终于慢了下来。' },
      { say: '???', text: '找到你了！说好了谁都不许先走，你怎么一个人躲在这儿？' },
      { show: 'mio', expr: 'normal', pos: 'left' },
      { show: 'koharu', expr: 'happy', pos: 'right' },
      { say: 'mio', text: '旧书咖啡圆满打烊！最后一本旧诗集也找到了新主人，店长现在饿得能吃下三盘团子。' },
      { say: 'koharu', text: '写生展也顺利结束了。那幅《坡道上的你》……今天没有挂出去。' },
      { say: 'yuuto', text: '没关系。总有些画，要等准备好以后再给人看。' },
      { say: 'narr', text: '我们并排走过渐渐空下来的摊位。小春抱着画夹，澪拎着没卖完的点心，我替她们拿着那张樱花导览牌。' },
      { say: 'mio', text: '等等，这么好的花，这么惨的晚饭，还有这么齐的三个人——不拍一张太可惜了！' },
      { show: 'koharu', expr: 'shy' },
      { say: 'koharu', text: '那、那就拍吧。我想把今天留下来，不是只留在速写里。' },
      { say: 'narr', text: '澪从旧书咖啡借来三脚架，我设好十秒快门。我们挤到同一棵樱花树下，倒数最后一秒，三脚架被风吹得一歪，我慌忙伸手去扶，又被她们手忙脚乱的模样逗笑。' },
      { show: 'mio', expr: 'normal' },
      { say: 'mio', text: '悠斗站中间！小春再靠近一点——不是让你躲到他背后啦！' },
      { show: 'koharu', expr: 'happy' },
      { say: 'koharu', text: '要拍了哦。三、二、一——' },
      { say: 'yuuto', text: '等等，导览牌还挡着我的腿——' },
      { say: 'narr', text: '快门声和笑声一起响起。花瓣恰好像一阵粉色的雪，把我们手忙脚乱的模样留在了同一个春天。' },
      { hide: 'mio' },
      { hide: 'koharu' },
      { cg: 'graduation' },
      { say: 'narr', text: '相纸慢慢显出颜色。小春和澪朝镜头挥着手，我扶着三脚架，笑得比任何一张练习合影都难看，也比任何时候都开心。' },
      { say: 'mio', text: '这张一人一份可不够。以后每年再拍，拍到我们总算有一张表情正常的！' },
      { say: 'koharu', text: '嗯。明年的今天，也来这棵树下吧。……三个人一起。' },
      { say: 'narr', text: '我把合影小心夹进课本最里层，和那张画着花瓣的便签放在一起。三个人沿着坡道往家走，谁也没有急着说再见。' },
      { say: 'narr', text: '有些故事，这个春天还没有写下开头。但没关系——' },
      { say: 'narr', text: '樱花每年都会再开。坡道还很长，而我们，还有下一个春天。' },
      { ending: { id: 'normal', title: '樱花落下的季节', cg: 'graduation', text: '「春天结束了。但属于我们的故事，才刚刚翻到扉页。」——普通结局 · 完' } }
    ]
  }
};
