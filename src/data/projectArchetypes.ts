// ============================================================
// AIHues Project Archetype System
// 基于六维评分的项目性格标签体系
// 用于传播和社交分享
// ============================================================

export interface ProjectArchetype {
  id: string
  label: string
  labelEn: string
  emoji: string
  tagline: string // 一句话标签
  description: string // 详细描述（用于分享卡片）
  shortDesc: string // 简短描述（用于页面展示）
  color: string // 主题色
  bgColor: string // 背景色
  borderColor: string // 边框色
  textColor: string // 文字色
  rarity: 'common' | 'rare' | 'epic' | 'legendary' // 稀有度
  rarityLabel: string
}

// 所有原型定义
export const ARCHETYPES: Record<string, ProjectArchetype> = {
  'VOID': {
    id: 'VOID',
    label: '虚空',
    labelEn: 'VOID',
    emoji: '🌑',
    tagline: '存在于 GitHub 的量子叠加态中',
    description:
      '你存在于 GitHub 的量子叠加态中——说是项目吧，只有 init commit；说不是吧，确实占了一个 repo 名。你的安全策略是"没人会攻击我因为没人知道我存在"，创新度体现在文件夹命名艺术上，社区活跃度约等于单机游戏。可混合性？你连 package.json 都还没生成。商业潜力目前为负（域名费还没摊销），AI 原生程度取决于你有没有用 Copilot 写那段 README。但别灰心，所有大神都是从 VOID 开始的，除了那些直接从 GOD-M 开始的。',
    shortDesc: '所有大神都是从这里开始的',
    color: '#6B7280',
    bgColor: '#F3F4F6',
    borderColor: '#D1D5DB',
    textColor: '#374151',
    rarity: 'common',
    rarityLabel: '起步',
  },
  'FORT': {
    id: 'FORT',
    label: '堡垒',
    labelEn: 'FORT',
    emoji: '🏰',
    tagline: '开源界的瑞士银行保险库',
    description:
      '你是开源界的瑞士银行保险库，代码审计比论文查重还严，默认配置就能过等保三级。问题是——你安全到连用户都进不来了。文档像密码学论文，安装需要献祭一只山羊。社区？那是潜在攻击向量，必须最小化。可混合性被视为"扩大攻击面"，商业变现靠卖安全咨询，AI 对你来说是另一种需要防御的注入攻击。你可能是某个加密算法库，或者一个让 DevOps 做噩梦的 SELinux 配置工具。',
    shortDesc: '安全到连用户都进不来',
    color: '#5E81AC',
    bgColor: '#E8EDF3',
    borderColor: '#B8C5D9',
    textColor: '#2E4A6F',
    rarity: 'rare',
    rarityLabel: '稀有',
  },
  'STAR': {
    id: 'STAR',
    label: '孤星',
    labelEn: 'STAR',
    emoji: '⭐',
    tagline: '开源界的梵高',
    description:
      '你的代码像现代艺术——评论家（你）说它重新定义了领域，观众（用户）说看不懂。你解决了一个不存在的问题，或者用存在但没人关心的方式解决了一个老问题。安全？那是 legacy mindset。社区？俗人无法理解你的架构美学。生态？你发明了一套自己的协议。商业？你已经拒绝了三个 VC，因为"他们不懂"。AI？你早在 2018 年就提出了类似 Transformer 的想法，写在了一个 0 star 的 repo 里。你是开源界的梵高，生前寂寞，死后（被大厂抄袭后）封神。',
    shortDesc: '生前寂寞，死后封神',
    color: '#E9C46A',
    bgColor: '#FDF6E3',
    borderColor: '#E9D8A6',
    textColor: '#7A5C1A',
    rarity: 'rare',
    rarityLabel: '稀有',
  },
  'CULT': {
    id: 'CULT',
    label: '邪教',
    labelEn: 'CULT',
    emoji: '🔮',
    tagline: '技术界的饭圈',
    description:
      '你的项目可能只是一条区块链的测试网，或者一个配置极其复杂的静态站点生成器，但你的社区像邪教一样忠诚。Issue 区不是提 bug 的地方，是信徒朝圣的殿堂。他们会在 Reddit 上为你的设计决策辩护到凌晨三点，哪怕这些决策明显反人类。安全靠"社区审计"（即没人真的看过代码），创新靠白皮书里的新词，生态靠强制兼容，商业靠发币，AI 靠社区里的 GPT bot 天天吹。你是技术界的饭圈，黑红也是红。',
    shortDesc: '黑红也是红',
    color: '#9B59B6',
    bgColor: '#F5EEF8',
    borderColor: '#D2B4DE',
    textColor: '#5B2C6F',
    rarity: 'epic',
    rarityLabel: '史诗',
  },
  'GLUE': {
    id: 'GLUE',
    label: '胶水',
    labelEn: 'GLUE',
    emoji: '🔧',
    tagline: '开源世界的 duct tape',
    description:
      '你是开源世界的 duct tape——不性感，不炫酷，但所有东西坏了都先想到你。你可能是一个日志库、一个 HTTP 客户端、或者一个 JSON 解析器。安全方面你稳如老狗（因为已经用了二十年），创新方面你稳如老狗（因为还是二十年前的 API），社区方面你稳如老狗（因为所有老狗都在用）。可混合性是你的本职工作，商业潜力是你的副业（AWS 可能偷偷集成你），AI 时代你被封装成了某个 Python 包的依赖。你像空气，平时感觉不到，没了全得死。',
    shortDesc: '平时感觉不到，没了全得死',
    color: '#81B29A',
    bgColor: '#EEF5F0',
    borderColor: '#B8D4C4',
    textColor: '#2D5A3D',
    rarity: 'rare',
    rarityLabel: '稀有',
  },
  'UNIC': {
    id: 'UNIC',
    label: '独角兽',
    labelEn: 'UNIC',
    emoji: '🦄',
    tagline: '开源界的特斯拉',
    description:
      '你把开源玩成了 freemium 的终极形态。核心代码开源得像模像样，但企业版、云托管、SSO、审计日志全在 paywall 后面。你的安全策略是"让社区白嫖找 bug，卖补丁给企业"，创新靠收购小团队，社区靠 GitHub Discussions 养蛊，生态靠开放 API 锁死用户，AI 功能只给 Pro 版。你是开源界的特斯拉——看起来很开放，其实所有利润都在闭环里。投资人爱你，纯开源原教旨主义者恨你，但你不在乎，因为你在纳斯达克。',
    shortDesc: '看起来很开放，利润在闭环里',
    color: '#E07A5F',
    bgColor: '#FDF0EC',
    borderColor: '#E8B4A6',
    textColor: '#8B3A1F',
    rarity: 'epic',
    rarityLabel: '史诗',
  },
  'BOT': {
    id: 'BOT',
    label: '机器人',
    labelEn: 'BOT',
    emoji: '🤖',
    tagline: '精致的提示词工程',
    description:
      '你是一个精致的提示词工程，外面包了一层 React。你的核心创新是"把 GPT-4 的接口换成了 Discord bot"，安全策略是"相信 OpenAI 不会偷数据"，社区靠 AI hype 吸引来的好奇宝宝，可混合性体现为你支持了 Slack、Telegram 和飞书三个平台，商业计划书第 18 页写着"等 OpenAI 降价就盈利"。你是 2023–2026 年 GitHub 上增长最快的物种，像当年的区块链一样，每个 repo 都声称要"revolutionize"，但大部分会在下个模型发布时暴毙。',
    shortDesc: '等 OpenAI 降价就盈利',
    color: '#00BCD4',
    bgColor: '#E0F7FA',
    borderColor: '#80DEEA',
    textColor: '#006064',
    rarity: 'rare',
    rarityLabel: '稀有',
  },
  'ACAD': {
    id: 'ACAD',
    label: '学院派',
    labelEn: 'ACAD',
    emoji: '🎓',
    tagline: '诞生于顶会论文的附录',
    description:
      '你诞生于某顶会论文的附录代码，作者是两个 PhD 和一个快要毕业的博士后。代码质量极高（因为导师要求可复现），安全考虑周全（因为 IRB 审查过了），创新度拉满（因为是 SOTA）。但文档只有论文 PDF，安装需要特定版本的 CUDA 和一颗虔诚的心。社区由引用了这篇论文的其他研究者组成，可混合性度取决于有没有人用 PyTorch 重写，商业潜力为 0（作者去大厂了），AI 原生？你就是 AI 本身。你像一颗流星，照亮了学术天空，然后坠落在"代码不再维护"的沙漠里。',
    shortDesc: '照亮学术天空的流星',
    color: '#3F51B5',
    bgColor: '#E8EAF6',
    borderColor: '#9FA8DA',
    textColor: '#1A237E',
    rarity: 'rare',
    rarityLabel: '稀有',
  },
  'MEME': {
    id: 'MEME',
    label: '梗王',
    labelEn: 'MEME',
    emoji: '🔥',
    tagline: '开源界的流量明星',
    description:
      '你是一个前端框架/构建工具/CSS 方案，诞生在某个周末的 hackathon，因为作者的一条吐槽推文而爆红。你的 API 设计充满巧思（也有人说是邪门歪道），社区由 Twitter 上的前端网红组成，他们一边骂你一边用你的新特性写线程。安全？那是 v1.0 之后的事。生态？你在试图兼容 React 但 React 没理你。商业？作者在 Patreon 上有 47 个赞助者。AI？Copilot 对你的语法一脸懵逼。你是开源界的流量明星，红得快，过气得也快，但确实好看。',
    shortDesc: '红得快，过气也快，但确实好看',
    color: '#FF5722',
    bgColor: '#FBE9E7',
    borderColor: '#FFAB91',
    textColor: '#BF360C',
    rarity: 'epic',
    rarityLabel: '史诗',
  },
  'GOD-M': {
    id: 'GOD-M',
    label: '六边形战神',
    labelEn: 'GOD-M',
    emoji: '👑',
    tagline: '开源世界的神话',
    description:
      '你是开源世界的神话——安全无懈可击，创新引领时代，社区百万之师，生态无处不在，商业自我造血，AI 原生架构。你可能是 Linux 内核、可能是 Kubernetes、可能是未来的某个超级项目。你的 Issue 区是技术史的编年史，你的 Release Notes 是行业的风向标，你的基金会预算超过某些国家的 GDP。你是所有开源项目的终极梦想，也是大多数项目的终极幻觉。因为真正的 GOD-M，都是从 VOID 一步步走来的。',
    shortDesc: '所有开源项目的终极梦想',
    color: '#E9C46A',
    bgColor: '#FFF8E1',
    borderColor: '#FFE082',
    textColor: '#5D4037',
    rarity: 'legendary',
    rarityLabel: '传说',
  },
  'ODD': {
    id: 'ODD',
    label: '怪胎',
    labelEn: 'ODD',
    emoji: '🌀',
    tagline: '超越了分类法',
    description:
      '你的项目太独特了，独特到我们的类型学无法归类。你可能是一个用 Brainfuck 写的区块链，或者一个专门给猫看的 AI 视频生成器。你同时具有 FORT 的安全和 MEME 的荒诞，兼具 CULT 的狂热和 VOID 的空虚。你不是任何类型，你是所有类型的叠加态。在量子力学里你叫"薛定谔的 repo"，在社会学里你叫"亚文化"，在我们这里你叫 ODD。恭喜你，你超越了分类法。',
    shortDesc: '你超越了分类法',
    color: '#795548',
    bgColor: '#EFEBE9',
    borderColor: '#BCAAA4',
    textColor: '#3E2723',
    rarity: 'epic',
    rarityLabel: '史诗',
  },
  'WILD': {
    id: 'WILD',
    label: '野路子',
    labelEn: 'WILD',
    emoji: '🎸',
    tagline: '开源界的朋克摇滚',
    description:
      '你不在乎类型学，不在乎最佳实践，不在乎 semver。你的 Git 历史是一团乱麻，你的 main 分支每天都在 force push，你的 CI/CD 就是本地跑完 npm publish。安全？那是懦弱者的借口。社区？那是官僚主义的温床。生态？我自己就是生态。商业？代码能跑就有价值。AI？我用 AI 生成代码，用 AI review，用 AI 写 README，用 AI 回复 Issue——我自己只负责按回车。你是开源界的朋克摇滚，混乱、危险、但充满生命力。⚠️ 请勿在生产环境模仿。',
    shortDesc: '混乱、危险、但充满生命力',
    color: '#212121',
    bgColor: '#F5F5F5',
    borderColor: '#9E9E9E',
    textColor: '#000000',
    rarity: 'legendary',
    rarityLabel: '传说',
  },
}

// ============================================================
// 分类算法：基于六维评分的曼哈顿距离匹配
// ============================================================

interface DimensionScores {
  securityEase: number
  innovation: number
  communityVitality: number
  blendability: number
  business: number
  aiNative: number
}

// 各原型的"理想"六维分数 (0-100)
// 用于计算曼哈顿距离
const ARCHETYPE_PROFILES: Record<
  string,
  { weights: DimensionScores; thresholds?: Partial<DimensionScores> }
> = {
  GOD_M: {
    weights: {
      securityEase: 90,
      innovation: 90,
      communityVitality: 90,
      blendability: 90,
      business: 90,
      aiNative: 90,
    },
    thresholds: {
      securityEase: 85,
      innovation: 85,
      communityVitality: 85,
      blendability: 85,
      business: 85,
      aiNative: 85,
    },
  },
  VOID: {
    weights: {
      securityEase: 20,
      innovation: 20,
      communityVitality: 15,
      blendability: 15,
      business: 10,
      aiNative: 10,
    },
    thresholds: {
      securityEase: 40,
      innovation: 40,
      communityVitality: 35,
      blendability: 35,
      business: 30,
      aiNative: 25,
    },
  },
  FORT: {
    weights: {
      securityEase: 95,
      innovation: 40,
      communityVitality: 35,
      blendability: 50,
      business: 55,
      aiNative: 30,
    },
    thresholds: { securityEase: 88 },
  },
  STAR: {
    weights: {
      securityEase: 45,
      innovation: 95,
      communityVitality: 40,
      blendability: 35,
      business: 45,
      aiNative: 50,
    },
    thresholds: { innovation: 88, communityVitality: 65 },
  },
  CULT: {
    weights: {
      securityEase: 50,
      innovation: 65,
      communityVitality: 95,
      blendability: 55,
      business: 60,
      aiNative: 45,
    },
    thresholds: { communityVitality: 88 },
  },
  GLUE: {
    weights: {
      securityEase: 70,
      innovation: 45,
      communityVitality: 70,
      blendability: 95,
      business: 65,
      aiNative: 40,
    },
    thresholds: { blendability: 88 },
  },
  UNIC: {
    weights: {
      securityEase: 75,
      innovation: 60,
      communityVitality: 75,
      blendability: 80,
      business: 95,
      aiNative: 55,
    },
    thresholds: { business: 88 },
  },
  BOT: {
    weights: {
      securityEase: 50,
      innovation: 70,
      communityVitality: 65,
      blendability: 60,
      business: 50,
      aiNative: 95,
    },
    thresholds: { aiNative: 88 },
  },
  ACAD: {
    weights: {
      securityEase: 65,
      innovation: 88,
      communityVitality: 35,
      blendability: 45,
      business: 30,
      aiNative: 75,
    },
    thresholds: { innovation: 82, communityVitality: 55 },
  },
  MEME: {
    weights: {
      securityEase: 55,
      innovation: 75,
      communityVitality: 78,
      blendability: 50,
      business: 40,
      aiNative: 45,
    },
    // MEME = 总分中等(65-80) + Community波动大(高但Blendability低)
    thresholds: {
      communityVitality: 75,
      blendability: 60,
      innovation: 70,
    },
  },
  WILD: {
    weights: {
      securityEase: 15,
      innovation: 70,
      communityVitality: 40,
      blendability: 20,
      business: 35,
      aiNative: 60,
    },
    thresholds: { securityEase: 35, blendability: 35 },
  },
}

// 计算曼哈顿距离
function manhattanDistance(
  scores: DimensionScores,
  profile: DimensionScores
): number {
  return (
    Math.abs(scores.securityEase - profile.securityEase) +
    Math.abs(scores.innovation - profile.innovation) +
    Math.abs(scores.communityVitality - profile.communityVitality) +
    Math.abs(scores.blendability - profile.blendability) +
    Math.abs(scores.business - profile.business) +
    Math.abs(scores.aiNative - profile.aiNative)
  )
}

// 检查阈值条件
function checkThresholds(
  scores: DimensionScores,
  thresholds?: Partial<DimensionScores>
): boolean {
  if (!thresholds) return true
  for (const [key, minVal] of Object.entries(thresholds)) {
    if (scores[key as keyof DimensionScores] < minVal) return false
  }
  return true
}

// 主要分类函数
export function classifyProject(
  scores: DimensionScores
): { archetype: ProjectArchetype; distance: number; confidence: number } {
  // 先检查特殊规则

  // GOD-M: 所有维度 > 85
  if (
    scores.securityEase > 85 &&
    scores.innovation > 85 &&
    scores.communityVitality > 85 &&
    scores.blendability > 85 &&
    scores.business > 85 &&
    scores.aiNative > 85
  ) {
    return {
      archetype: ARCHETYPES['GOD-M'],
      distance: 0,
      confidence: 1,
    }
  }

  // VOID: 所有维度 < 50
  if (
    scores.securityEase < 50 &&
    scores.innovation < 50 &&
    scores.communityVitality < 45 &&
    scores.blendability < 45 &&
    scores.business < 40 &&
    scores.aiNative < 40
  ) {
    return {
      archetype: ARCHETYPES['VOID'],
      distance: 0,
      confidence: 1,
    }
  }

  // WILD: Security < 40 AND Ecosystem < 40
  if (scores.securityEase < 40 && scores.blendability < 40) {
    return {
      archetype: ARCHETYPES['WILD'],
      distance: 0,
      confidence: 1,
    }
  }

  // 计算各原型的曼哈顿距离
  const distances: { key: string; distance: number; passed: boolean }[] = []

  for (const [key, profile] of Object.entries(ARCHETYPE_PROFILES)) {
    const passed = checkThresholds(scores, profile.thresholds)
    const dist = manhattanDistance(scores, profile.weights)
    distances.push({ key, distance: dist, passed })
  }

  // 优先选择通过了阈值检查的
  const passedOnes = distances.filter((d) => d.passed)
  const candidates = passedOnes.length > 0 ? passedOnes : distances

  // 选择距离最小的
  candidates.sort((a, b) => a.distance - b.distance)
  const best = candidates[0]

  // 计算 confidence (0-1)
  // 最大可能距离 = 6 * 100 = 600
  const confidence = Math.max(0, 1 - best.distance / 600)

  // 如果 confidence < 0.4，归类为 ODD
  if (confidence < 0.4) {
    return {
      archetype: ARCHETYPES['ODD'],
      distance: best.distance,
      confidence: confidence,
    }
  }

  return {
    archetype: ARCHETYPES[best.key],
    distance: best.distance,
    confidence: confidence,
  }
}

// 导出分类函数供项目详情页使用
export function getProjectArchetype(
  scores: DimensionScores
): ProjectArchetype {
  return classifyProject(scores).archetype
}

// 导出带有 confidence 的完整结果
export function getProjectArchetypeWithConfidence(scores: DimensionScores): {
  archetype: ProjectArchetype
  confidence: number
} {
  const result = classifyProject(scores)
  return { archetype: result.archetype, confidence: result.confidence }
}
