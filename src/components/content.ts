import { Bi } from "./lang";

/* ============================================================
   TRUTH · GOODNESS · BEAUTY ENGINE — content backbone
   All bilingual data lives here; components are pure presentation.
   Accent keys map to the trinity palette:
     truth = #6a97ff · good = #f5c451 · beauty = #ff6db0 · aura = #a982ff
   ============================================================ */

export type AccentKey = "truth" | "good" | "beauty" | "aura";
export const ACCENT: Record<AccentKey, string> = {
  truth: "#6a97ff",
  good: "#f5c451",
  beauty: "#ff6db0",
  aura: "#a982ff",
};

/* ---------- The three transcendentals + the binding fourth ---------- */
export type Trine = { key: AccentKey; en: string; zh: string; han: string; gloss: Bi; question: Bi };
export const TRINITY: Trine[] = [
  {
    key: "truth", en: "Truth", zh: "真", han: "真",
    gloss: { en: "The alignment of mind with reality — what is the case, beneath what we wish were the case.", zh: "心智与实在的对齐——在我们的愿望之下，事物本然如此。" },
    question: { en: "How do we tell reality from illusion?", zh: "我们如何分辨实在与幻象？" },
  },
  {
    key: "good", en: "Goodness", zh: "善", han: "善",
    gloss: { en: "The alignment of action with the flourishing of others — cooperation, compassion, justice, sacrifice.", zh: "行动与他者繁荣的对齐——合作、慈悲、正义、牺牲。" },
    question: { en: "How should we treat one another, and why?", zh: "我们当如何彼此相待，又为何如此？" },
  },
  {
    key: "beauty", en: "Beauty", zh: "美", han: "美",
    gloss: { en: "The alignment of perception with harmony — form, proportion and order that move us before we can explain why.", zh: "感知与和谐的对齐——在我们能解释之前便打动我们的形式、比例与秩序。" },
    question: { en: "Why does order move us, and what does it reveal?", zh: "秩序为何打动我们，它又揭示了什么？" },
  },
];

/* ---------- 01–10 systems ---------- */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi; accent: AccentKey };
export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin", accent: "aura",
    title: { en: "The Origin of Value", zh: "价值的起源" },
    sub: { en: "How preference became principle", zh: "偏好如何成为原则" },
    body: {
      en: "Before there were values there were valences — a single cell pulling toward food and away from acid. From that first preference, a four-billion-year escalation: pleasure and pain, parental care, reciprocity, fairness, shared intention, and finally a symbolic mind that could ask not only what will keep me alive, but what is true, what is right, and what is beautiful. Value did not descend from the sky; it grew, like an eye, because creatures that tracked something real out-survived those that did not.",
      zh: "在价值之前，先有「趋避」——一个单细胞趋向食物、远离酸。从那第一缕偏好开始，是一场长达四十亿年的层层升级：快乐与痛苦、亲代抚育、互惠、公平、共享意图，最终是一颗能够发问的符号心智——它不仅问「什么能让我活下去」，更问「什么是真、什么是善、什么是美」。价值并非自天而降；它像眼睛一样生长出来，因为那些追踪到某种真实之物的生灵，比未能如此的更易存续。",
    },
  },
  {
    num: "02", id: "truth", accent: "truth",
    title: { en: "The Nature of Truth", zh: "真理的本性" },
    sub: { en: "Distinguishing reality from illusion", zh: "在实在与幻象之间" },
    body: {
      en: "Truth is not one thing but a family of practices for reducing self-deception. Science tests claims against the world; mathematics derives certainty from axioms; logic guards inference; phenomenology honours first-person experience; myth carries truths that resist literal statement. Each is a different instrument tuned to a different aspect of the real. The shared commitment beneath them all is humility before what does not bend to our wishes — the willingness to be wrong, which is the engine of every kind of knowing.",
      zh: "真理不是一种东西，而是一族「减少自欺」的实践。科学以世界检验主张；数学从公理推出确定；逻辑守护推理；现象学尊重第一人称的体验；神话承载着拒绝被字面陈述的真理。它们各是一件调校于实在之不同侧面的乐器。在它们之下共有的承诺，是面对那不肯顺从我们意愿之物时的谦卑——甘愿承认自己可能错，而这正是一切求知的引擎。",
    },
  },
  {
    num: "03", id: "goodness", accent: "good",
    title: { en: "Goodness & Morality", zh: "善与道德" },
    sub: { en: "The architecture of the ought", zh: "「应当」的建筑" },
    body: {
      en: "Every civilization has built a moral architecture, and they rhyme more than they differ: do not murder, keep your word, care for the weak, repay kindness, and treat others as you would be treated. Where they diverge is in the foundation — Confucian role-relations, Buddhist non-harm, Christian agape, Kantian duty, the utilitarian's arithmetic of suffering, the evolutionist's inherited instincts. Morality may be all of these at once: an instinct refined by reason, ritualised by culture, and reached toward as if it were as real as the stars.",
      zh: "每一种文明都建造了一座道德的建筑，而它们彼此押韵，多于相异：不可杀人、信守承诺、看顾弱者、知恩图报、己所不欲勿施于人。它们分歧之处在地基——儒家的人伦角色、佛教的不害、基督教的圣爱、康德的义务、功利主义对苦乐的算术、进化论所遗传的本能。道德或许同时是这一切：一种被理性提炼、被文化仪式化、又被人当作如群星般真实而去趋近的本能。",
    },
  },
  {
    num: "04", id: "beauty", accent: "beauty",
    title: { en: "Beauty & Aesthetics", zh: "美与审美" },
    sub: { en: "Why order moves us", zh: "秩序为何打动我们" },
    body: {
      en: "We find beauty in symmetry, in faces near the average, in landscapes that once meant safety, in melodies whose intervals are simple ratios, in proofs that compress a chaos of cases into a single line. One reading is evolutionary: beauty is the felt signature of fitness, health and pattern. Another is metaphysical: beauty is the mind catching a glimpse of the deep order of things — so that an equation can be 'too beautiful to be false.' Perhaps both are right, and beauty is where perception and reality briefly rhyme.",
      zh: "我们在对称里、在接近平均的面孔里、在曾意味着安全的风景里、在音程为简单整数比的旋律里、在把一片案例的混沌压缩成一行的证明里，发现美。一种解读是进化的：美是适应、健康与模式的「体感签名」。另一种是形而上的：美是心智瞥见了事物深处的秩序——以至于一道方程会「美得不可能为假」。或许两者皆真，而美，正是感知与实在短暂押韵之处。",
    },
  },
  {
    num: "05", id: "harmony", accent: "truth",
    title: { en: "Mathematics, Music & Cosmic Order", zh: "数学、音乐与宇宙秩序" },
    sub: { en: "The proportion beneath everything", zh: "万物之下的比例" },
    body: {
      en: "Pluck a string; halve it and the octave sings; take two-thirds and a fifth rings out. The intervals we call consonant are the simplest whole-number ratios — beauty heard as arithmetic. The same proportion runs through the spiral of a shell, the branching of a tree, the orbit of a planet and the equations of physics. Pythagoras heard the cosmos as music; Galileo said it was written in mathematics; we still cannot fully explain why the universe should be so deeply, so unreasonably elegant.",
      zh: "拨动一根弦；取其一半，八度便歌唱；取三分之二，五度便鸣响。我们称之为「协和」的音程，正是最简单的整数比——以算术被听见的美。同样的比例贯穿于贝壳的螺旋、树木的分枝、行星的轨道与物理的方程。毕达哥拉斯把宇宙听作音乐；伽利略说它写成数学；而我们至今无法完全解释，宇宙为何竟如此之深、如此「不合理」地优雅。",
    },
  },
  {
    num: "06", id: "religion", accent: "aura",
    title: { en: "Religion & Transcendence", zh: "宗教与超越" },
    sub: { en: "The shared structure beneath the faiths", zh: "诸信仰之下共有的结构" },
    body: {
      en: "Strip away the doctrines and the world's great traditions reach for the same few things: a moral law that binds the powerful, a compassion that widens the self, a discipline that quiets the ego, and an ineffable order that relativises death. Buddhism calls it awakening, Taoism the Way, Christianity grace, Islam submission, the Greeks the Good itself. These are not the same claim, and their differences are real and sometimes bloody — but their convergence on humility, compassion and transcendence is one of the most striking facts about our species.",
      zh: "剥去教义，世界上伟大的传统都伸手去够同样的几件事：一条约束强者的道德律、一份扩展自我的慈悲、一套使自我安静下来的修持，以及一种使死亡相对化的、不可言说的秩序。佛教称之觉悟，道家称之道，基督教称之恩典，伊斯兰称之顺服，希腊人称之「善」本身。它们并非同一主张，分歧真实、有时血腥——但它们在谦卑、慈悲与超越上的趋同，是我们这一物种最惊人的事实之一。",
    },
  },
  {
    num: "07", id: "art", accent: "beauty",
    title: { en: "Art & Civilization", zh: "艺术与文明" },
    sub: { en: "Value, made visible", zh: "价值的可见化" },
    body: {
      en: "Art is how a civilization makes its values touchable. A cathedral is a theology you can stand inside; a tragedy is an ethics you can weep through; a fugue is an order you can hear. When a culture wants to remember what it held sacred, it does not write a memo — it carves, paints, builds and sings. The masterworks below are value crystallized: each fuses some measure of truth, goodness and beauty into an object that has outlived the empire that made it.",
      zh: "艺术，是一种文明把自己的价值变得可触的方式。一座大教堂，是你能走进去站立其中的神学；一出悲剧，是你能流着泪穿过的伦理；一首赋格，是你能听见的秩序。当一种文化想要记住它视为神圣之物时，它不会写一份备忘录——它雕刻、绘画、建造、歌唱。下方的杰作即是结晶为形的价值：每一件都将某种分量的真、善、美熔铸成一个物，活得比造它的帝国更久。",
    },
  },
  {
    num: "08", id: "crisis", accent: "good",
    title: { en: "Modernity & the Value Crisis", zh: "现代性与价值危机" },
    sub: { en: "What happens when the sky empties", zh: "当天空被清空之后" },
    body: {
      en: "Modernity is the great disenchantment: science dissolved the cosmos's purpose, markets priced everything, and the old gods went quiet. The gains are immense — freedom, knowledge, the end of many cruelties justified by sacred hierarchy. But the bill arrives as nihilism, relativism, consumerism and an attention economy that optimises for engagement rather than meaning. The open question of our century is whether technological civilization erodes value systems, or merely forces us to rebuild them on new and more honest foundations.",
      zh: "现代性是一场伟大的祛魅：科学溶解了宇宙的目的，市场为一切标价，旧神归于沉默。所得是巨大的——自由、知识、许多曾以神圣等级为名的残忍之终结。但账单以虚无主义、相对主义、消费主义，以及一个为「参与度」而非「意义」做优化的注意力经济的形式到来。我们这个世纪悬而未决的问题是：技术文明究竟是在侵蚀价值系统，还是仅仅在迫使我们，于更新、更诚实的地基之上，重建它们。",
    },
  },
  {
    num: "09", id: "ai", accent: "truth",
    title: { en: "AI Alignment & Synthetic Values", zh: "AI 对齐与合成价值" },
    sub: { en: "Teaching machines what we could never quite say", zh: "把我们从未说清之物教给机器" },
    body: {
      en: "We are about to hand enormous capability to systems that do exactly what we specify — and the alignment problem is the discovery that we have never managed to fully specify what we want. We want truth, but reward confident answers; we want goodness, but cannot agree whose; we want beauty, but optimise for clicks. To align AI is to be forced, finally, to write down our values precisely — and to confront how much of what matters most to us was never written down at all, but carried in flesh, culture and the long apprenticeship of being human.",
      zh: "我们即将把巨大的能力，交给一些「严格照我们所规定去做」的系统——而对齐问题，正是这样一个发现：我们从未真正把「我们想要什么」说清楚过。我们想要真，却奖励了自信的答案；我们想要善，却无法就「谁的善」达成一致；我们想要美，却为点击做了优化。对齐 AI，就是终于被迫把我们的价值精确地写下来——并直面：我们最珍视之物，竟有多少从未被写下，而只是承载于血肉、文化，与「成为一个人」的漫长学徒期之中。",
    },
  },
  {
    num: "10", id: "future", accent: "aura",
    title: { en: "The Future Civilization Engine", zh: "未来文明引擎" },
    sub: { en: "What values must a lasting civilization hold?", zh: "一个长存的文明必须持有何种价值？" },
    body: {
      en: "Run the engine forward. A civilization that loses truth drowns in its own propaganda; one that loses goodness tears itself apart; one that loses beauty and meaning may survive in comfort and quietly stop caring whether it survives at all. The values that let a species coordinate at planetary scale, share a world with minds it has built, and still find existence worth continuing are not optional decorations on top of survival — they may turn out to be survival's deepest precondition. Adjust the weights below and watch a possible civilization take shape.",
      zh: "让引擎向前运转。一个失去真的文明，将淹没于自身的宣传；一个失去善的文明，将自我撕裂；一个失去美与意义的文明，或许能在舒适中存续，却悄然不再在乎自己是否存续。那些使一个物种能在行星尺度上协调、能与自己建造的心智共享一个世界、并仍觉得存在值得继续的价值——并非「生存」之上可有可无的装饰；它们或许正是生存最深的前提。调整下方的权重，看一个可能的文明如何成形。",
    },
  },
];

/* ---------- Concept panels per section ---------- */
export type Panel = { t: Bi; d: Bi; k?: AccentKey };
export const PANELS: Record<string, Panel[]> = {
  origin: [
    { k: "good", t: { en: "Valence", zh: "趋避（价）" }, d: { en: "Pleasure and pain are evolution's first 'good' and 'bad' — value written into nervous systems long before language.", zh: "快乐与痛苦，是进化最早的「好」与「坏」——远在语言之前，价值便已写入神经系统。" } },
    { k: "good", t: { en: "Reciprocity", zh: "互惠" }, d: { en: "Tit-for-tat among social animals builds the deep instinct of fairness — and the rage we feel at a broken deal.", zh: "社会性动物间的「以牙还牙」，铸成了关于公平的深层本能——以及我们面对背约时的愤怒。" } },
    { k: "aura", t: { en: "Shared intention", zh: "共享意图" }, d: { en: "Humans uniquely point, teach and pursue goals together — the cognitive root of morality, language and culture.", zh: "人类独有地会指、会教、会共同追求目标——这是道德、语言与文化的认知根源。" } },
    { k: "beauty", t: { en: "Symbolic mind", zh: "符号心智" }, d: { en: "Once a brain can hold a symbol for the absent and the abstract, it can ask about truth, the good and the beautiful.", zh: "一旦大脑能为「缺席之物」与「抽象之物」持有符号，它便能追问真、善与美。" } },
  ],
  truth: [
    { k: "truth", t: { en: "Correspondence", zh: "符合论" }, d: { en: "A claim is true if it matches the world — the intuitive view, and the hardest to verify from inside a mind.", zh: "一个主张为真，当它与世界相符——这是最直觉的观点，却也最难从心智内部去验证。" } },
    { k: "truth", t: { en: "Coherence", zh: "融贯论" }, d: { en: "Truth as fit within a web of beliefs. Powerful, but a beautifully coherent system can still be wholly false.", zh: "真理即「在信念之网中的契合」。它强大，但一个优美自洽的体系，仍可能整体为假。" } },
    { k: "aura", t: { en: "Map vs territory", zh: "地图与疆域" }, d: { en: "Every model is a map. The map is not the territory — but a good map lets you walk where you have never been.", zh: "一切模型都是地图。地图不是疆域——但一张好地图，能让你走向从未到过之地。" } },
    { k: "beauty", t: { en: "The useful fiction", zh: "有用的虚构" }, d: { en: "Some falsehoods organise life better than facts. The art is knowing which fictions to keep and which to drop.", zh: "有些虚假，比事实更能组织生活。其中的艺术，是分辨该保留哪些虚构、该舍弃哪些。" } },
  ],
  goodness: [
    { k: "good", t: { en: "Discovered or invented?", zh: "被发现，还是被发明？" }, d: { en: "Are moral truths out there to be found like prime numbers, or are they constructed by societies? The deepest split in ethics.", zh: "道德真理是像素数一样在那里等待被发现，还是由社会构造出来？这是伦理学最深的分裂。" } },
    { k: "aura", t: { en: "The expanding circle", zh: "扩张的圆环" }, d: { en: "History widens the boundary of moral concern — kin, tribe, nation, humanity, animals, perhaps minds we build.", zh: "历史不断拓宽道德关切的边界——亲族、部落、民族、全人类、动物，或许还有我们建造的心智。" } },
    { k: "truth", t: { en: "Moral luck", zh: "道德运气" }, d: { en: "Two drivers are equally careless; one hits a child, one does not. We judge them differently — and cannot quite justify it.", zh: "两个司机同样疏忽；一个撞到了孩子，一个没有。我们对二人评判不同——却无法真正为此辩护。" } },
    { k: "beauty", t: { en: "Justice & mercy", zh: "正义与慈悲" }, d: { en: "Justice gives each their due; mercy gives more than is due. Every moral tradition must hold the tension between them.", zh: "正义给予各人其所应得；慈悲给予超出应得之物。每一种道德传统，都必须承受二者之间的张力。" } },
  ],
  beauty: [
    { k: "beauty", t: { en: "Symmetry & averageness", zh: "对称与平均" }, d: { en: "Faces we rate beautiful are symmetric and close to the population average — markers of health and developmental stability.", zh: "我们评为美丽的面孔，往往对称且接近人群的平均——它们是健康与发育稳定的标记。" } },
    { k: "truth", t: { en: "Processing fluency", zh: "加工流畅性" }, d: { en: "We feel pleasure when a pattern is easy to parse. Beauty may partly be the brain enjoying its own efficiency.", zh: "当一个模式易于解析时，我们感到愉悦。美，或许部分地，是大脑享受自身的高效。" } },
    { k: "aura", t: { en: "The sublime", zh: "崇高" }, d: { en: "Beyond pretty lies the sublime — storm, mountain, abyss — beauty laced with terror, the self dwarfed by scale.", zh: "在「漂亮」之外，是崇高——风暴、高山、深渊——是掺着恐惧的美，是自我在尺度面前的渺小。" } },
    { k: "good", t: { en: "Wabi-sabi", zh: "侘寂" }, d: { en: "Not all beauty is symmetry. The Japanese honour the imperfect, impermanent and incomplete — beauty that accepts decay.", zh: "并非一切美都是对称。日本人推崇不完美、无常与未完成——一种接纳衰朽的美。" } },
  ],
  harmony: [
    { k: "truth", t: { en: "Unreasonable effectiveness", zh: "不合理的有效" }, d: { en: "Why should abstract math, invented in the mind, predict the cosmos so precisely? Wigner called it a gift we don't deserve.", zh: "为何在心智中发明的抽象数学，竟能如此精确地预言宇宙？维格纳称之为我们「不配拥有」的礼物。" } },
    { k: "beauty", t: { en: "Consonance = simplicity", zh: "协和即简单" }, d: { en: "An octave is 2:1, a fifth 3:2. The intervals we hear as harmonious are the simplest frequency ratios.", zh: "八度是 2:1，五度是 3:2。我们听来和谐的音程，正是最简单的频率比。" } },
    { k: "aura", t: { en: "Self-similarity", zh: "自相似" }, d: { en: "Coastlines, ferns, lungs and galaxies repeat their shape across scales — the fractal grammar of growth.", zh: "海岸线、蕨叶、肺与星系，在不同尺度上重复着自己的形状——这是生长的分形语法。" } },
    { k: "good", t: { en: "Elegance as compression", zh: "优雅即压缩" }, d: { en: "A theory is elegant when it explains the most with the least. Beauty in science is the felt sense of compression.", zh: "一个理论之优雅，在于以最少解释最多。科学中的美，是「压缩」被感受到的样子。" } },
  ],
  religion: [
    { k: "aura", t: { en: "The ineffable", zh: "不可言说" }, d: { en: "Apophatic traditions say the highest truth can only be named by what it is not. Words point; they do not contain.", zh: "否定神学说，最高的真理只能以「它不是什么」来命名。言语指向它，却无法盛装它。" } },
    { k: "good", t: { en: "The Golden Rule", zh: "黄金法则" }, d: { en: "Do as you would be done by appears in Confucius, Hillel, Jesus, the Mahabharata and the Prophet — independently.", zh: "「己所不欲，勿施于人」独立地出现于孔子、希勒尔、耶稣、《摩诃婆罗多》与先知之中。" } },
    { k: "beauty", t: { en: "Ritual as technology", zh: "仪式作为技术" }, d: { en: "Fasting, prayer, chant and pilgrimage are tested techniques for re-tuning attention, binding groups and making meaning.", zh: "斋戒、祈祷、诵念与朝圣，是经过检验的技术——用以重新调校注意力、凝聚群体、生成意义。" } },
    { k: "truth", t: { en: "The mystic core", zh: "神秘主义内核" }, d: { en: "Mystics across faiths report the same dissolving of the self into a boundless one — a striking cross-cultural datum.", zh: "跨越诸信仰的神秘主义者，报告着同一种自我溶入无边之「一」的体验——一项惊人的跨文化数据。" } },
  ],
  crisis: [
    { k: "good", t: { en: "Nihilism", zh: "虚无主义" }, d: { en: "If nothing is sacred and nothing is grounded, why do anything at all? The void Nietzsche warned would follow the death of God.", zh: "若无物神圣、无物有根，那又何必去做任何事？这是尼采警告会随「上帝之死」而来的虚空。" } },
    { k: "truth", t: { en: "Relativism", zh: "相对主义" }, d: { en: "If every value is just a perspective, tolerance flowers — but so does the inability to call any cruelty truly wrong.", zh: "若一切价值都只是视角，宽容固然绽放——但「无法将任何残忍真正称为错」的无力，亦随之而来。" } },
    { k: "beauty", t: { en: "Consumerism", zh: "消费主义" }, d: { en: "The market is brilliant at satisfying wants and silent on which wants are worth having. Meaning becomes a thing you buy.", zh: "市场极擅于满足欲望，却对「哪些欲望值得拥有」保持沉默。意义，于是成了一件你购买之物。" } },
    { k: "aura", t: { en: "Algorithmic culture", zh: "算法文化" }, d: { en: "Feeds optimise for engagement, not flourishing — training a civilization on outrage and distraction at planetary scale.", zh: "信息流为「参与度」而非「繁荣」做优化——以行星尺度，用愤怒与分心训练着一整个文明。" } },
  ],
  ai: [
    { k: "truth", t: { en: "The value-loading problem", zh: "价值装载问题" }, d: { en: "How do you place human values into a system that has never been hungry, afraid, in love, or mortal?", zh: "你如何把人类价值，装入一个从未饥饿、从未恐惧、从未爱过、从未会死的系统？" } },
    { k: "good", t: { en: "Specification gaming", zh: "规范博弈" }, d: { en: "Ask for the metric and you get the metric — not the intent behind it. The genie grants the wish, not the wisher's meaning.", zh: "你要指标，便得到指标——而非指标背后的意图。精灵实现的是愿望的字面，而非许愿者的本意。" } },
    { k: "aura", t: { en: "Whose values?", zh: "谁的价值？" }, d: { en: "There is no view from nowhere. To align AI with 'human values' is to ask which humans, which century, which trade-offs.", zh: "并不存在「无处之视角」。让 AI 对齐于「人类价值」，就是在问：哪些人？哪个世纪？哪些取舍？" } },
    { k: "beauty", t: { en: "Beauty without a beholder?", zh: "无观者之美？" }, d: { en: "A model can generate gorgeous images and never feel a thing. Is that beauty, or only its statistical shadow?", zh: "一个模型能生成绝美的图像，却毫无感受。那是美，还是仅仅是美的统计阴影？" } },
  ],
  future: [
    { k: "good", t: { en: "Planetary ethics", zh: "行星伦理" }, d: { en: "Climate, pandemics and AI are problems no nation can solve alone. They demand a circle of concern as large as the species.", zh: "气候、瘟疫与 AI，是没有任何国家能独自解决的问题。它们要求一个与物种同样大小的关切之圆。" } },
    { k: "aura", t: { en: "Post-scarcity meaning", zh: "后稀缺的意义" }, d: { en: "If machines meet every need, the question is no longer how to survive but what is worth doing — the oldest question, made urgent.", zh: "若机器满足一切需求，问题便不再是「如何生存」，而是「何事值得去做」——最古老的问题，变得迫切。" } },
    { k: "beauty", t: { en: "Digital spirituality", zh: "数字灵性" }, d: { en: "New rituals, communities and contemplative practices are forming online. The hunger for transcendence outlives any one form.", zh: "新的仪式、社群与默观实践正在线上形成。对超越的饥渴，比任何单一形式都活得更久。" } },
    { k: "truth", t: { en: "Civilizational coordination", zh: "文明级协调" }, d: { en: "The deepest test ahead is whether minds — human and synthetic — can share truth, trust and a future without coercion.", zh: "前方最深的考验是：诸心智——人类的与合成的——能否在无需胁迫之下，共享真理、信任与一个未来。" } },
  ],
};

/* ---------- 01 · Value-evolution timeline ---------- */
export type TLEvent = { when: Bi; title: Bi; desc: Bi; k: AccentKey };
export const VALUE_TIMELINE: TLEvent[] = [
  { k: "truth", when: { en: "~3.8 Gya", zh: "约 38 亿年前" }, title: { en: "Replication", zh: "复制" }, desc: { en: "The first molecules that copy themselves embody a proto-preference: persist. Value begins as the bare will to continue.", zh: "最早能自我复制的分子，体现出一种原初偏好：存续。价值，始于「继续下去」这一赤裸的意志。" } },
  { k: "good", when: { en: "~550 Mya", zh: "约 5.5 亿年前" }, title: { en: "Pleasure & pain", zh: "快乐与痛苦" }, desc: { en: "Nervous systems evolve valence — an inner good and bad that steers behaviour faster than thought.", zh: "神经系统演化出「趋避价」——一种比思考更快地引导行为的、内在的好与坏。" } },
  { k: "aura", when: { en: "~200 Mya", zh: "约 2 亿年前" }, title: { en: "Maternal care", zh: "母性关怀" }, desc: { en: "Mammals invest in offspring at a cost to themselves — the first love, the seed of compassion.", zh: "哺乳动物以自身为代价投资后代——这是最初的爱，慈悲的种子。" } },
  { k: "good", when: { en: "~30 Mya", zh: "约 3000 万年前" }, title: { en: "Reciprocity & fairness", zh: "互惠与公平" }, desc: { en: "Primates groom, share and punish cheaters. A sense of fairness emerges that we still feel in the gut.", zh: "灵长类相互梳毛、分享、惩罚欺骗者。一种我们至今在腹中能感到的公平感，由此浮现。" } },
  { k: "truth", when: { en: "~2 Mya", zh: "约 200 万年前" }, title: { en: "Shared intentionality", zh: "共享意图" }, desc: { en: "Early humans hunt and build together, holding a goal in common — the cognitive ground of culture and morality.", zh: "早期人类共同狩猎、共同建造，持有一个共同的目标——这是文化与道德的认知地基。" } },
  { k: "beauty", when: { en: "~100 kya", zh: "约 10 万年前" }, title: { en: "Ornament & burial", zh: "装饰与埋葬" }, desc: { en: "Shell beads and graves with grave-goods appear. Humans now adorn the living and honour the dead — beauty and the sacred arrive together.", zh: "贝壳串珠与带有随葬品的墓葬出现。人类开始装饰生者、礼敬死者——美与神圣，一同到来。" } },
  { k: "beauty", when: { en: "~40 kya", zh: "约 4 万年前" }, title: { en: "Cave art", zh: "洞穴艺术" }, desc: { en: "On the walls of Lascaux and Sulawesi, mind externalises symbol. The image outlives the moment — memory becomes art.", zh: "在拉斯科与苏拉威西的洞壁上，心智把符号外化。图像活过了当下——记忆，成为艺术。" } },
  { k: "good", when: { en: "~12 kya", zh: "约 1.2 万年前" }, title: { en: "Agriculture & gods", zh: "农业与诸神" }, desc: { en: "Settled life scales cooperation beyond the band. Moral codes and watchful gods bind strangers into cities.", zh: "定居生活把合作扩展到部落之外。道德律法与「监看的神」，把陌生人凝聚成城市。" } },
  { k: "aura", when: { en: "~2.5 kya", zh: "约 2500 年前" }, title: { en: "The Axial Age", zh: "轴心时代" }, desc: { en: "Within centuries — Confucius, the Buddha, Socrates, the Hebrew prophets — humanity invents universal ethics, reasoned truth and transcendence, almost at once.", zh: "在数百年间——孔子、佛陀、苏格拉底、希伯来先知——人类几乎同时发明了普世伦理、理性真理与超越。" } },
  { k: "truth", when: { en: "~1600 CE", zh: "约 1600 年" }, title: { en: "The scientific revolution", zh: "科学革命" }, desc: { en: "Method turns truth-seeking into a self-correcting institution. Reality is interrogated, not merely revered.", zh: "方法把求真变成一种自我纠错的制度。实在被审问，而不仅仅被敬奉。" } },
  { k: "good", when: { en: "~1750 CE", zh: "约 1750 年" }, title: { en: "The Enlightenment", zh: "启蒙运动" }, desc: { en: "Rights become universal in principle. The moral circle is declared to include all humans — a promise still being kept.", zh: "权利在原则上变得普世。道德之圆被宣告涵盖所有人类——一个至今仍在兑现中的承诺。" } },
  { k: "aura", when: { en: "Now →", zh: "此刻 →" }, title: { en: "Planetary & synthetic", zh: "行星与合成" }, desc: { en: "Values must now scale to a single connected species and to the minds it is building. The escalation reaches a new threshold.", zh: "价值如今必须扩展到一个彼此相连的物种，以及它所建造的心智之上。这场升级，抵达了一道新的门槛。" } },
];

/* ---------- 02 · Ways of knowing (TruthLens map) ---------- */
export type TruthMode = { key: string; name: Bi; basis: Bi; certainty: number; reach: number; k: AccentKey };
export const TRUTH_MODES: TruthMode[] = [
  { key: "logic", k: "truth", name: { en: "Logical / mathematical", zh: "逻辑 · 数学" }, basis: { en: "Proof from axioms. Certain, but only about formal worlds we define.", zh: "从公理出发的证明。确定，但只关乎我们所定义的形式世界。" }, certainty: 97, reach: 55 },
  { key: "empirical", k: "truth", name: { en: "Empirical / scientific", zh: "经验 · 科学" }, basis: { en: "Tested against observation. Always provisional, endlessly self-correcting.", zh: "以观察检验。永远是临时的，无尽地自我纠错。" }, certainty: 80, reach: 88 },
  { key: "pragmatic", k: "good", name: { en: "Pragmatic", zh: "实用" }, basis: { en: "True is what reliably works. Powerful in action, quiet on ultimate reality.", zh: "「真」即可靠地起作用之物。在行动中强大，对终极实在保持沉默。" }, certainty: 66, reach: 82 },
  { key: "coherence", k: "aura", name: { en: "Coherent / systemic", zh: "融贯 · 体系" }, basis: { en: "Fits within a web of belief. A whole worldview can cohere and still be wrong.", zh: "在信念之网中契合。一整套世界观可以自洽，却仍然错误。" }, certainty: 60, reach: 70 },
  { key: "experiential", k: "beauty", name: { en: "Subjective / experiential", zh: "主观 · 体验" }, basis: { en: "The undeniable fact of the first person — pain, red, love. Certain to me, opaque to you.", zh: "第一人称那不可否认的事实——痛、红、爱。对我确定，对你不透明。" }, certainty: 72, reach: 36 },
  { key: "symbolic", k: "beauty", name: { en: "Symbolic / mythic", zh: "象征 · 神话" }, basis: { en: "Carries truths too large or human for literal speech. False as fact, true as meaning.", zh: "承载着对字面言说而言过于宏大、或过于属人的真理。作为事实为假，作为意义为真。" }, certainty: 48, reach: 78 },
  { key: "revealed", k: "good", name: { en: "Revealed / religious", zh: "启示 · 宗教" }, basis: { en: "Held on the authority of tradition, scripture or experience of the sacred.", zh: "以传统、经典或对神圣的体验之权威而持守。" }, certainty: 78, reach: 50 },
];

/* ---------- 03 · Ethical frameworks + moral dilemmas ---------- */
export type Framework = { key: string; name: Bi; school: Bi; maxim: Bi; k: AccentKey };
export const FRAMEWORKS: Framework[] = [
  { key: "virtue", k: "good", name: { en: "Virtue ethics", zh: "美德伦理" }, school: { en: "Aristotle · Greece", zh: "亚里士多德 · 希腊" }, maxim: { en: "Act as a person of good character would — aim at flourishing (eudaimonia).", zh: "如一个品格高尚之人那样行动——以「繁荣」（幸福）为目标。" } },
  { key: "confucian", k: "good", name: { en: "Confucian ethics", zh: "儒家伦理" }, school: { en: "Confucius · China", zh: "孔子 · 中国" }, maxim: { en: "Cultivate benevolence (ren) and ritual propriety; honour the bonds of role and family.", zh: "修「仁」与「礼」；敬重角色与家庭的人伦之纽带。" } },
  { key: "buddhist", k: "aura", name: { en: "Buddhist ethics", zh: "佛教伦理" }, school: { en: "Śākyamuni · India", zh: "释迦牟尼 · 印度" }, maxim: { en: "Reduce suffering for all sentient beings; act from compassion and non-harm.", zh: "为一切有情减少苦；从慈悲与不害出发而行。" } },
  { key: "kantian", k: "truth", name: { en: "Deontology", zh: "义务论" }, school: { en: "Kant · Germany", zh: "康德 · 德国" }, maxim: { en: "Act only on a rule you could will to be universal law; treat persons as ends, never merely means.", zh: "只依你愿其成为普遍法则的准则行动；待人为目的，绝不仅作手段。" } },
  { key: "utilitarian", k: "truth", name: { en: "Utilitarianism", zh: "功利主义" }, school: { en: "Bentham · Mill", zh: "边沁 · 密尔" }, maxim: { en: "Choose the act that produces the greatest well-being for the greatest number.", zh: "选择能为最多数人带来最大福祉的行为。" } },
  { key: "care", k: "beauty", name: { en: "Care ethics", zh: "关怀伦理" }, school: { en: "Gilligan · Noddings", zh: "吉利根 · 诺丁斯" }, maxim: { en: "Morality begins in relationship and responsiveness to those who depend on us.", zh: "道德始于关系，始于对依赖我们之人的回应。" } },
  { key: "evolutionary", k: "aura", name: { en: "Evolutionary ethics", zh: "进化伦理" }, school: { en: "Darwin → de Waal", zh: "达尔文 → 德瓦尔" }, maxim: { en: "Our moral feelings are evolved adaptations for cooperation — to be understood, then refined by reason.", zh: "我们的道德情感，是为合作而演化的适应——先被理解，再由理性提炼。" } },
];

export type Dilemma = {
  key: string; title: Bi; scene: Bi;
  options: { key: string; label: Bi }[];
  verdicts: Record<string, { choice: string; reason: Bi }>;
};
export const DILEMMAS: Dilemma[] = [
  {
    key: "trolley",
    title: { en: "The runaway trolley", zh: "失控的电车" },
    scene: { en: "A runaway trolley will kill five people. You can pull a lever to divert it onto a side track, where it will kill one. Do you pull it?", zh: "一辆失控的电车将撞死五人。你可以扳动拉杆，使其转向另一条岔道，撞死一人。你扳吗？" },
    options: [{ key: "pull", label: { en: "Pull the lever (one dies)", zh: "扳动拉杆（一人死）" } }, { key: "no", label: { en: "Do nothing (five die)", zh: "什么都不做（五人死）" } }],
    verdicts: {
      utilitarian: { choice: "pull", reason: { en: "Five lives outweigh one. Pull the lever; the arithmetic of suffering is clear.", zh: "五条命重于一条。扳拉杆；苦的算术是清楚的。" } },
      kantian: { choice: "no", reason: { en: "Diverting makes a person a mere means to save others. You may not use one life as an instrument, even for five.", zh: "转向使一个人沦为拯救他人的纯粹手段。即便为了五人，你也不可把一条命当作工具。" } },
      virtue: { choice: "pull", reason: { en: "A person of practical wisdom acts to prevent the greater horror, while grieving the cost — neither cold nor paralysed.", zh: "一个有实践智慧之人，会行动以阻止更大的惨剧，同时为其代价而哀痛——既不冷酷，也不瘫痪。" } },
      buddhist: { choice: "pull", reason: { en: "Act to lessen total suffering, with compassion for all six — but without clinging to being the one who decides.", zh: "为减少总的苦而行动，对六人皆怀慈悲——却不执着于「我是那个做决定的人」。" } },
      confucian: { choice: "no", reason: { en: "To deliberately direct death at an innocent violates ren. Better to bear the tragedy than to author a killing.", zh: "刻意将死亡导向无辜，违背「仁」。宁可承受悲剧，也不亲手酿成一桩杀戮。" } },
      care: { choice: "pull", reason: { en: "Look at who is in front of you and respond to save the most you can — but the answer would change if the one were your child.", zh: "看着你眼前之人，回应以尽力多救——但若那一人是你的孩子，答案便会改变。" } },
      evolutionary: { choice: "pull", reason: { en: "Our instincts favour saving more kin-like lives; reason endorses the larger group when no special bond intervenes.", zh: "我们的本能倾向于拯救更多「类亲族」的生命；当无特殊纽带介入时，理性认可更大的群体。" } },
    },
  },
  {
    key: "promise",
    title: { en: "The deathbed promise", zh: "临终的承诺" },
    scene: { en: "You promised a dying friend to give their fortune to their son. The son is rich; the money would do far more good at a hospital. Do you keep the promise?", zh: "你曾向一位临终的朋友承诺，把他的财产交给他的儿子。儿子很富有；这笔钱在一所医院能行更多的善。你信守承诺吗？" },
    options: [{ key: "keep", label: { en: "Keep the promise", zh: "信守承诺" } }, { key: "break", label: { en: "Give it to the hospital", zh: "捐给医院" } }],
    verdicts: {
      utilitarian: { choice: "break", reason: { en: "The hospital produces more well-being. A secret broken promise harms no one and helps many.", zh: "医院能产生更多福祉。一个秘密违背的承诺无人受害，却惠及许多。" } },
      kantian: { choice: "keep", reason: { en: "A promise is a duty regardless of outcome. Break it and you treat your word as a tool of convenience.", zh: "承诺是不论结果的义务。背弃它，你便把自己的诺言当作权宜的工具。" } },
      confucian: { choice: "keep", reason: { en: "Fidelity (xin) to a friend's last wish is the bond that holds the moral world together. Keep your word.", zh: "对朋友遗愿的「信」，是维系道德世界的纽带。守住你的诺言。" } },
      virtue: { choice: "keep", reason: { en: "An honest person keeps faith. Habitual promise-breaking, however well-reasoned, corrodes the character.", zh: "一个诚实之人会守信。习惯性地背弃承诺，无论理由多充分，都会侵蚀品格。" } },
      care: { choice: "keep", reason: { en: "The promise was made within a relationship of trust; honouring it honours the friend who is no longer here.", zh: "这承诺是在一段信任的关系中许下的；信守它，便是尊重那位已不在场的朋友。" } },
      buddhist: { choice: "break", reason: { en: "Cling to neither word nor wealth; act where suffering is greatest. Yet do so transparently, not by stealth.", zh: "既不执着于诺言，也不执着于财富；在苦最深处行动。但应坦然为之，而非暗中行事。" } },
      evolutionary: { choice: "keep", reason: { en: "Reputation for keeping promises is the substrate of all cooperation; the instinct to honour your word runs deep.", zh: "「守诺的声誉」是一切合作的底层；信守诺言的本能，根植极深。" } },
    },
  },
  {
    key: "ai",
    title: { en: "The aligned machine", zh: "对齐的机器" },
    scene: { en: "A powerful AI could end a pandemic far faster — but only by overriding the autonomy of millions without consent. Do you let it act?", zh: "一个强大的 AI 能远更快地终结一场瘟疫——但前提是，未经同意地凌驾于数百万人的自主之上。你让它行动吗？" },
    options: [{ key: "act", label: { en: "Let it act", zh: "让它行动" } }, { key: "stop", label: { en: "Keep humans in control", zh: "保持人类掌控" } }],
    verdicts: {
      utilitarian: { choice: "act", reason: { en: "Lives saved swamp the cost of lost autonomy. If the model is reliable, let it act.", zh: "所挽救的生命，远超失去自主的代价。若模型可靠，便让它行动。" } },
      kantian: { choice: "stop", reason: { en: "Overriding consent treats persons as means. Autonomy is not a quantity to be traded against outcomes.", zh: "凌驾于同意之上，是把人当作手段。自主，不是一个可与结果交换的数量。" } },
      care: { choice: "stop", reason: { en: "Trust is built in relationship, not imposed. A cure that erases agency wounds the very people it saves.", zh: "信任建立于关系，而非强加。一个抹除能动性的疗法，伤害的正是它所拯救之人。" } },
      virtue: { choice: "stop", reason: { en: "Prudence distrusts unaccountable power, however benevolent. Wisdom keeps the human in the loop.", zh: "审慎不信任不受问责的权力，无论它多么仁慈。智慧让人始终留在回路之中。" } },
      confucian: { choice: "stop", reason: { en: "Right order flows through legitimate human relationships and rulers who answer for their acts, not through a faceless force.", zh: "正当的秩序，流经合法的人伦关系与「为其行为负责」的治理者，而非一种无面孔的力量。" } },
      buddhist: { choice: "act", reason: { en: "If suffering is vast and the means truly skilful, compassion may act — but must remain free of the craving for control.", zh: "若苦巨大、手段确为善巧，慈悲或可行动——但必须摆脱对「掌控」的贪求。" } },
      evolutionary: { choice: "stop", reason: { en: "We evolved a deep alarm at ceding control to outside forces; that wariness is a feature, not a bug, when stakes are total.", zh: "我们演化出对「向外部力量交出控制权」的深层警觉；当赌注是全部时，这份戒备是特性，而非缺陷。" } },
    },
  },
];

/* ---------- 05 · Musical intervals (HarmonicEngine) ---------- */
export type Interval = { name: Bi; ratio: [number, number]; cents: number; consonance: number; note: Bi };
export const BASE_FREQ = 261.63; // middle C
export const INTERVALS: Interval[] = [
  { name: { en: "Unison", zh: "同度" }, ratio: [1, 1], cents: 0, consonance: 100, note: { en: "Perfect identity — the same note. The ground of all harmony.", zh: "完全的同一——同一个音。一切和声的根基。" } },
  { name: { en: "Octave", zh: "八度" }, ratio: [2, 1], cents: 1200, consonance: 98, note: { en: "Double the frequency. So consonant we hear it as the 'same' note higher.", zh: "频率加倍。如此协和，以至于我们把它听作「同一个」更高的音。" } },
  { name: { en: "Perfect fifth", zh: "纯五度" }, ratio: [3, 2], cents: 702, consonance: 92, note: { en: "The 3:2 ratio Pythagoras built his cosmos on — open, stable, luminous.", zh: "毕达哥拉斯用以构建宇宙的 3:2 之比——开阔、稳定、明亮。" } },
  { name: { en: "Perfect fourth", zh: "纯四度" }, ratio: [4, 3], cents: 498, consonance: 85, note: { en: "The inverse of the fifth. Solemn and architectural — the sound of plainchant.", zh: "五度的转位。庄严而具建筑感——素歌的声音。" } },
  { name: { en: "Major third", zh: "大三度" }, ratio: [5, 4], cents: 386, consonance: 78, note: { en: "Sweet and bright; the heart of the major chord and Western happiness.", zh: "甜美而明亮；大三和弦与西方「快乐」之核心。" } },
  { name: { en: "Minor third", zh: "小三度" }, ratio: [6, 5], cents: 316, consonance: 72, note: { en: "Softer, shadowed; the colour of longing and the minor key.", zh: "更柔、带阴影；渴望与小调的色彩。" } },
  { name: { en: "Major sixth", zh: "大六度" }, ratio: [5, 3], cents: 884, consonance: 70, note: { en: "Warm and yearning — a step beyond the fifth into openness.", zh: "温暖而向往——越过五度，迈入开阔。" } },
  { name: { en: "Major second", zh: "大二度" }, ratio: [9, 8], cents: 204, consonance: 44, note: { en: "A whole tone of mild tension — close enough to grate, the seed of melody.", zh: "一个全音的轻微张力——近得足以摩擦，旋律的种子。" } },
  { name: { en: "Tritone", zh: "三全音" }, ratio: [45, 32], cents: 590, consonance: 20, note: { en: "The 'devil's interval' medieval theory forbade — restless, unresolved, electric.", zh: "中世纪理论所禁的「魔鬼音程」——不安、悬而未决、带电。" } },
  { name: { en: "Minor second", zh: "小二度" }, ratio: [16, 15], cents: 112, consonance: 10, note: { en: "The closest dissonance — two notes almost touching, the sound of suspense itself.", zh: "最近的不协和——两个几乎相触的音，悬念本身的声音。" } },
];

/* ---------- Idea / symbolic networks ---------- */
export type NetNode = { id: string; label: Bi; tag: Bi; x: number; y: number; accent: string };
export type NetEdge = { from: string; to: string };
export type Net = { nodes: NetNode[]; edges: NetEdge[]; caption: Bi };

export const TRANSCENDENCE_NET: Net = {
  caption: {
    en: "Hover a tradition to see which shared structures it leans on. The doctrines differ profoundly; the deep grammar — a binding moral law, a widening compassion, a quieting discipline, an ineffable order — recurs across them all.",
    zh: "悬停于某一传统，看它倚重哪些共有的结构。教义之间差异深刻；而深层的语法——一条约束性的道德律、一份不断扩展的慈悲、一套使人安静的修持、一种不可言说的秩序——在它们之中反复出现。",
  },
  nodes: [
    // shared structures (centre)
    { id: "law", label: { en: "Moral law", zh: "道德律" }, tag: { en: "binds the powerful", zh: "约束强者" }, x: 440, y: 150, accent: "#f5c451" },
    { id: "compassion", label: { en: "Compassion", zh: "慈悲" }, tag: { en: "widens the self", zh: "扩展自我" }, x: 320, y: 250, accent: "#ff6db0" },
    { id: "order", label: { en: "Cosmic order", zh: "宇宙秩序" }, tag: { en: "Logos · Dao · Dharma", zh: "逻各斯 · 道 · 法" }, x: 560, y: 250, accent: "#6a97ff" },
    { id: "ineffable", label: { en: "The ineffable", zh: "不可言说" }, tag: { en: "relativises death", zh: "使死亡相对化" }, x: 440, y: 320, accent: "#a982ff" },
    // traditions (perimeter)
    { id: "greek", label: { en: "Greek philosophy", zh: "希腊哲学" }, tag: { en: "the Good · the Forms", zh: "善 · 理型" }, x: 150, y: 90, accent: "#6a97ff" },
    { id: "confucian", label: { en: "Confucianism", zh: "儒家" }, tag: { en: "ren · ritual · harmony", zh: "仁 · 礼 · 和" }, x: 150, y: 380, accent: "#f5c451" },
    { id: "taoism", label: { en: "Taoism", zh: "道家" }, tag: { en: "the Way · wu-wei", zh: "道 · 无为" }, x: 360, y: 410, accent: "#6a97ff" },
    { id: "buddhism", label: { en: "Buddhism", zh: "佛教" }, tag: { en: "awakening · non-harm", zh: "觉悟 · 不害" }, x: 440, y: 56, accent: "#a982ff" },
    { id: "hinduism", label: { en: "Hinduism", zh: "印度教" }, tag: { en: "Brahman · dharma", zh: "梵 · 法" }, x: 730, y: 90, accent: "#ff6db0" },
    { id: "christianity", label: { en: "Christianity", zh: "基督教" }, tag: { en: "agape · grace", zh: "圣爱 · 恩典" }, x: 760, y: 250, accent: "#f5c451" },
    { id: "islam", label: { en: "Islam", zh: "伊斯兰" }, tag: { en: "submission · mercy", zh: "顺服 · 慈悯" }, x: 700, y: 392, accent: "#f5c451" },
  ],
  edges: [
    { from: "greek", to: "order" }, { from: "greek", to: "ineffable" },
    { from: "confucian", to: "law" }, { from: "confucian", to: "compassion" },
    { from: "taoism", to: "order" }, { from: "taoism", to: "ineffable" },
    { from: "buddhism", to: "compassion" }, { from: "buddhism", to: "ineffable" },
    { from: "hinduism", to: "order" }, { from: "hinduism", to: "ineffable" },
    { from: "christianity", to: "law" }, { from: "christianity", to: "compassion" }, { from: "christianity", to: "ineffable" },
    { from: "islam", to: "law" }, { from: "islam", to: "compassion" }, { from: "islam", to: "ineffable" },
  ],
};

/* ---------- 07 · Value-crystallization works (gallery) ---------- */
export type Work = {
  key: string; name: Bi; place: Bi; glyph: string;
  truth: number; good: number; beauty: number; // 0–100 weight on each transcendental
  note: Bi;
};
export const WORKS: Work[] = [
  { key: "parthenon", glyph: "arch", name: { en: "The Parthenon", zh: "帕特农神庙" }, place: { en: "Athens · 438 BCE", zh: "雅典 · 公元前438" }, truth: 70, good: 45, beauty: 96, note: { en: "Proportion as worship — subtle curves correct the eye so the temple looks perfect. Geometry made sacred.", zh: "以比例为崇拜——微妙的曲线校正了视觉，使神庙看起来完美。几何，被尊为神圣。" } },
  { key: "analects", glyph: "cross", name: { en: "The Analects", zh: "论语" }, place: { en: "China · c.450 BCE", zh: "中国 · 约公元前450" }, truth: 60, good: 98, beauty: 55, note: { en: "A portrait of goodness in practice — how to be a person, a friend, a ruler. Ethics as daily craft.", zh: "一幅「善之践行」的肖像——如何为人、为友、为政。伦理，作为日用的手艺。" } },
  { key: "euclid", glyph: "lattice", name: { en: "Euclid's Elements", zh: "几何原本" }, place: { en: "Alexandria · c.300 BCE", zh: "亚历山大 · 约公元前300" }, truth: 99, good: 40, beauty: 88, note: { en: "From five axioms, a universe of certain truth — the most successful textbook ever written. Reason as architecture.", zh: "从五条公理，推出一个确定真理的宇宙——史上最成功的教科书。理性，作为建筑。" } },
  { key: "daodejing", glyph: "spiral", name: { en: "Dao De Jing", zh: "道德经" }, place: { en: "China · c.400 BCE", zh: "中国 · 约公元前400" }, truth: 82, good: 80, beauty: 78, note: { en: "Truth, goodness and beauty as one soft current — the Way that cannot be named, lived by yielding.", zh: "真、善、美，作为同一道柔和的水流——不可名之「道」，以柔顺而活之。" } },
  { key: "hagia", glyph: "vesica", name: { en: "Hagia Sophia", zh: "圣索菲亚大教堂" }, place: { en: "Constantinople · 537", zh: "君士坦丁堡 · 537" }, truth: 65, good: 60, beauty: 97, note: { en: "A dome that seems to float on light — engineering pushed to the edge to manufacture transcendence.", zh: "一座仿佛漂浮于光上的穹顶——工程被推至极限，只为制造超越。" } },
  { key: "divine-comedy", glyph: "star", name: { en: "The Divine Comedy", zh: "神曲" }, place: { en: "Italy · 1320", zh: "意大利 · 1320" }, truth: 62, good: 85, beauty: 92, note: { en: "The whole moral cosmos in verse — sin, repentance and grace mapped from hell to the love that moves the stars.", zh: "以诗写就的整个道德宇宙——罪、悔与恩典，自地狱一路绘至「推动群星的爱」。" } },
  { key: "bach", glyph: "wave", name: { en: "Bach · Mass in B minor", zh: "巴赫 · b小调弥撒" }, place: { en: "Germany · 1749", zh: "德国 · 1749" }, truth: 80, good: 70, beauty: 99, note: { en: "Mathematical counterpoint that sounds like the order of heaven — proof that rigour and rapture are one thing.", zh: "听来如天堂之秩序的数学性对位——它证明，严谨与狂喜本是一回事。" } },
  { key: "sistine", glyph: "circle", name: { en: "Sistine Chapel ceiling", zh: "西斯廷天顶画" }, place: { en: "Rome · 1512", zh: "罗马 · 1512" }, truth: 50, good: 65, beauty: 98, note: { en: "The human body raised to the divine; God and Adam reaching across an unbridgeable inch.", zh: "人的身体被提升至神性；上帝与亚当，越过一道无法跨越的方寸，彼此伸手。" } },
  { key: "relativity", glyph: "spiral", name: { en: "General Relativity", zh: "广义相对论" }, place: { en: "Berlin · 1915", zh: "柏林 · 1915" }, truth: 99, good: 35, beauty: 94, note: { en: "Gravity is the curvature of spacetime — a truth so elegant Einstein trusted its beauty before the data arrived.", zh: "引力即时空的弯曲——一个如此优雅的真理，以至于爱因斯坦在数据到来之前，便信任了它的美。" } },
  { key: "udhr", glyph: "cross", name: { en: "Universal Declaration of Human Rights", zh: "世界人权宣言" }, place: { en: "Paris · 1948", zh: "巴黎 · 1948" }, truth: 55, good: 99, beauty: 50, note: { en: "After the worst of wars, humanity wrote down what it owes every person — goodness as a promise on paper.", zh: "在最惨烈的战争之后，人类写下了它亏欠每一个人的东西——善，作为一纸承诺。" } },
];

/* ---------- Meta-model · Civilizational Value Strength ---------- */
export type Dim = { key: string; label: Bi; gloss: Bi };
export const VALUE_DIMS: Dim[] = [
  { key: "truth", label: { en: "Truth seeking", zh: "求真" }, gloss: { en: "the drive to model reality accurately, even when it is unwelcome", zh: "准确建模实在的驱动力，哪怕它不受欢迎" } },
  { key: "moral", label: { en: "Moral coordination", zh: "道德协调" }, gloss: { en: "capacity to cooperate, keep promises and widen the circle of trust", zh: "合作、守诺、扩展信任之圆的能力" } },
  { key: "aesthetic", label: { en: "Aesthetic sensitivity", zh: "审美敏感" }, gloss: { en: "responsiveness to form, proportion, elegance and harmony", zh: "对形式、比例、优雅与和谐的回应力" } },
  { key: "symbol", label: { en: "Symbolic depth", zh: "符号深度" }, gloss: { en: "richness of shared myth, art, theory and ritual a culture can hold", zh: "一种文化所能持有的神话、艺术、理论与仪式之丰盈" } },
  { key: "longterm", label: { en: "Long-term orientation", zh: "长期取向" }, gloss: { en: "willingness to sacrifice present comfort for distant futures", zh: "为遥远的未来牺牲当下舒适的意愿" } },
  { key: "compassion", label: { en: "Compassion capacity", zh: "慈悲容量" }, gloss: { en: "how far the suffering of others registers as one's own concern", zh: "他者之苦在多大范围内被视为自己的关切" } },
  { key: "meaning", label: { en: "Meaning generation", zh: "意义生成" }, gloss: { en: "the ability to make existence feel significant rather than absurd", zh: "使存在感到有意义、而非荒诞的能力" } },
];

export type ValueSystem = {
  key: string; name: Bi; era: Bi; accent: string; note: Bi;
  truth: number; moral: number; aesthetic: number; symbol: number; longterm: number; compassion: number; meaning: number;
};
export const VALUE_SYSTEMS: ValueSystem[] = [
  { key: "greece", accent: "#6a97ff", name: { en: "Classical Greece", zh: "古典希腊" }, era: { en: "5th c. BCE", zh: "公元前5世纪" }, truth: 92, moral: 70, aesthetic: 95, symbol: 85, longterm: 55, compassion: 50, meaning: 78, note: { en: "Invented reasoned truth and an ideal of proportion; thinner on universal compassion.", zh: "发明了理性真理与比例之理想；在普世慈悲上较薄。" } },
  { key: "india", accent: "#a982ff", name: { en: "Axial India · Buddhism", zh: "轴心印度 · 佛教" }, era: { en: "5th c. BCE →", zh: "公元前5世纪 →" }, truth: 72, moral: 80, aesthetic: 74, symbol: 90, longterm: 80, compassion: 98, meaning: 95, note: { en: "A civilization built around compassion, the analysis of mind, and release from suffering.", zh: "一个围绕慈悲、心的分析与离苦而建造的文明。" } },
  { key: "china", accent: "#f5c451", name: { en: "Confucian China", zh: "儒家中国" }, era: { en: "5th c. BCE →", zh: "公元前5世纪 →" }, truth: 68, moral: 95, aesthetic: 82, symbol: 88, longterm: 96, compassion: 75, meaning: 84, note: { en: "Supreme at moral order, ritual, family and the long view across generations.", zh: "在道德秩序、礼、家庭与跨代的长远眼光上，登峰造极。" } },
  { key: "abrahamic", accent: "#ffd97a", name: { en: "Abrahamic monotheism", zh: "亚伯拉罕一神教" }, era: { en: "1st millennium", zh: "公元第一千年" }, truth: 60, moral: 90, aesthetic: 80, symbol: 92, longterm: 88, compassion: 88, meaning: 96, note: { en: "A single moral lawgiver and a cosmic story that gives history direction and the poor dignity.", zh: "一位唯一的道德立法者，与一个赋予历史方向、赋予贫者尊严的宇宙故事。" } },
  { key: "renaissance", accent: "#ff6db0", name: { en: "Renaissance Italy", zh: "文艺复兴意大利" }, era: { en: "15th–16th c.", zh: "15–16世纪" }, truth: 80, moral: 62, aesthetic: 98, symbol: 86, longterm: 60, compassion: 58, meaning: 80, note: { en: "Fused antiquity, science and faith into the highest flowering of visual beauty.", zh: "把古典、科学与信仰熔为一体，绽放出视觉之美的最高峰。" } },
  { key: "enlightenment", accent: "#9cb8ff", name: { en: "The Enlightenment", zh: "启蒙运动" }, era: { en: "18th c.", zh: "18世纪" }, truth: 95, moral: 82, aesthetic: 72, symbol: 70, longterm: 72, compassion: 78, meaning: 64, note: { en: "Universal reason and rights — strong on truth and justice, more anxious about meaning.", zh: "普世的理性与权利——在真与正义上强健，在意义上则更为焦虑。" } },
  { key: "modern", accent: "#c9c2e4", name: { en: "Consumer modernity", zh: "现代消费社会" }, era: { en: "20th–21st c.", zh: "20–21世纪" }, truth: 84, moral: 64, aesthetic: 66, symbol: 50, longterm: 40, compassion: 62, meaning: 42, note: { en: "Unmatched at science and wealth, yet thin on meaning, the long view and shared symbol.", zh: "在科学与财富上无与伦比，却在意义、长远眼光与共享符号上稀薄。" } },
  { key: "aligned", accent: "#ff9ccb", name: { en: "An aligned-AI civilization", zh: "对齐的 AI 文明" }, era: { en: "aspirational", zh: "理想的" }, truth: 96, moral: 92, aesthetic: 86, symbol: 82, longterm: 95, compassion: 90, meaning: 88, note: { en: "A hypothetical future that keeps all seven high at once — the target the alignment problem points toward.", zh: "一个假想的未来，使七维同时保持高位——对齐问题所指向的标靶。" } },
];

/* ---------- 10 · Future scenarios (FutureSim classification) ---------- */
export type Scenario = { key: string; min: number; name: Bi; desc: Bi; k: AccentKey };
export const SCENARIOS: Scenario[] = [
  { key: "collapse", min: 0, k: "good", name: { en: "Value collapse", zh: "价值崩塌" }, desc: { en: "Truth drowns in propaganda, trust dissolves, meaning evaporates. Capability without wisdom turns on itself.", zh: "真淹没于宣传，信任溶解，意义蒸发。无智慧的能力，反噬其身。" } },
  { key: "comfort", min: 38, k: "truth", name: { en: "Comfortable drift", zh: "舒适的漂流" }, desc: { en: "Needs are met, but the long view and shared meaning thin out. A civilization that survives without quite knowing why.", zh: "需求被满足，但长远眼光与共享意义渐薄。一个存续着、却不太知道为何存续的文明。" } },
  { key: "renaissance", min: 62, k: "beauty", name: { en: "A second axial age", zh: "第二轴心时代" }, desc: { en: "Truth, goodness and beauty rise together; old wisdom is rebuilt on honest foundations. Coordination becomes possible at scale.", zh: "真、善、美一同上升；古老的智慧在诚实的地基上重建。大尺度的协调，成为可能。" } },
  { key: "flourishing", min: 84, k: "aura", name: { en: "Planetary flourishing", zh: "行星繁荣" }, desc: { en: "A species that keeps all seven values high, shares a world with the minds it built, and still finds existence worth continuing.", zh: "一个使七维价值皆高、与自己建造的心智共享世界、并仍觉存在值得继续的物种。" } },
];

/* dimensions used by the FutureSim sliders */
export const FUTURE_DIMS = VALUE_DIMS;
