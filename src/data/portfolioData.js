export const profile = {
  name: '李竞航',
  title: 'AI产品与Agent实践作品集',
  subtitle: '2027届软件工程本科 | 上海 | AI产品运营 / AI运营Agent / AI应用落地',
  intro:
    '我关注如何把 AI 工具、Agent 工作流和真实业务流程结合起来，做出可运行、可复盘、能提高效率的产品原型。',
  phone: '18367870561',
  email: '995286261@qq.com',
  github: 'https://github.com/995286261-sketch',
}

export const stats = [
  ['2项', '省级/赛区竞赛获奖'],
  ['4个', 'AI/产品/工程主项目'],
  ['10w', '抖音单条最高播放'],
  ['2w+', '游戏饰品交易额'],
]

export const aboutProfile = {
  kicker: '个人经历',
  headline: '软件工程背景，面向 AI 产品与 Agent 落地的实习候选人。',
  summary:
    '我希望加入能真正接触业务问题的团队，把 AI 工具、Agent 工作流和产品运营场景结合起来，做出可演示、可复盘、能继续迭代的原型。',
  highlights: [
    '能把模糊需求拆成流程、页面、规则和验证指标',
    '做过求职投递、人岗匹配、内容社区、Prompt 工作流等项目',
    '熟悉 Cursor、Codex、Claude、Coze、DeepSeek 等 AI 工具链',
  ],
  tags: ['AI产品实习', 'Agent工作流', '产品运营', '应用落地', '可尽快到岗'],
}

export const projects = [
  {
    name: 'InternshipAgent',
    tag: 'Agent工作流 / AI求职工具',
    summary:
      '把真实实习投递流程拆成可复用的 Agent 工作流，支持 JD 解析、截图 OCR、简历解析、岗位评分、经历匹配、开场白生成和面试追问。',
    points: ['多节点流程拆分', '规则引擎 + DeepSeek', 'Web MVP 可运行'],
    link: 'https://github.com/995286261-sketch/job-demo',
  },
  {
    name: '职途星 / job-system',
    tag: 'AI职业规划 / 人岗匹配',
    summary:
      '围绕大学生求职场景设计学生端与岗位后台，接入 OpenAI-compatible 接口，实现简历结构化、画像评估、技能核查和岗位匹配。',
    points: ['FastAPI 接口接入', 'JSON解析与重试', '东部赛区三等奖'],
    link: 'https://github.com/995286261-sketch/job-system',
  },
  {
    name: 'Boom音跃App',
    tag: '内容社区 / 智能答疑机器人',
    summary:
      '参与内容社区类 App 从 0 到 1 设计，对接火山引擎 API 并基于工作流整合智能答疑机器人，用 SQL 支撑内容与互动指标分析。',
    points: ['PRD与用户场景', '火山引擎工作流', '省级二等奖'],
    link: 'https://github.com/995286261-sketch',
  },
  {
    name: 'AI Skill 工作流资产',
    tag: 'Prompt工程 / 多模型协作',
    summary:
      '沉淀 fps-project-architect、github-project-publisher 等流程类 Skill，并使用 CC Switch 与中转 API 配置多模型调用。',
    points: ['Prompt约束', '执行检查清单', '多模型调用实践'],
    link: 'https://github.com/995286261-sketch/fps-project-architect',
  },
]

export const strengths = [
  {
    icon: 'workflow',
    title: 'Agent流程拆解',
    text: '能把模糊任务拆成输入、判断、证据、输出和复盘节点，适合 AI 工作流与应用落地岗位。',
  },
  {
    icon: 'brain',
    title: 'AI工具实战',
    text: '长期使用 Cursor、Claude、Codex、Coze、CC Switch，把想法推进到可运行原型。',
  },
  {
    icon: 'file',
    title: '产品表达',
    text: '做过 PRD、用户场景、竞品分析、功能优先级判断，能把技术项目讲成业务价值。',
  },
  {
    icon: 'database',
    title: '数据与工程基础',
    text: '掌握 SQL、Python/Pandas、MySQL、Java/Spring Boot 基础，能和研发沟通并做数据分析。',
  },
]

export const navItems = [
  ['经历', '#about'],
  ['项目', '#projects'],
  ['优势', '#strengths'],
  ['联系', '#contact'],
]

export const heroCards = [
  {
    src: '/hero/cards/card-internship-agent.png',
    title: 'InternshipAgent',
    eyebrow: 'AI求职Agent',
    type: 'project',
    visual: 'agent',
  },
  {
    src: '/hero/cards/life-study.jpg',
    title: 'Study moment',
    type: 'life',
  },
  {
    src: '/hero/cards/card-career-system.jpg',
    title: '职途星',
    eyebrow: '人岗匹配系统',
    type: 'project',
    visual: 'career',
  },
  {
    src: '/hero/cards/life-climbing-02.jpg',
    title: 'Climbing practice',
    type: 'life',
  },
  {
    src: '/hero/cards/card-github-project-publisher.png',
    title: 'GitHub Project Publisher',
    eyebrow: '项目发布Skill',
    type: 'project',
    visual: 'skill',
  },
  {
    src: '/hero/cards/card-boom-app.jpg',
    title: 'Boom音跃App',
    eyebrow: 'AI音乐陪练',
    type: 'project',
    visual: 'app',
  },
  {
    src: '/hero/cards/life-portrait.jpg',
    title: 'Portrait',
    type: 'life',
  },
  {
    src: '/hero/hero-award-boom.jpg',
    title: '浙江省大学生多媒体设计竞赛',
    eyebrow: '省级二等奖',
    type: 'certificate',
  },
  {
    src: '/hero/hero-award-service.jpg',
    title: '中国大学生服务外包创新创业大赛',
    eyebrow: '东部赛区三等奖',
    type: 'certificate',
  },
  {
    src: '/hero/cards/life-climbing-01.jpg',
    title: 'Climbing route',
    type: 'life',
  },
  {
    src: '/hero/cards/card-fps-project-architect.png',
    title: 'AI Skill资产',
    eyebrow: 'Prompt工程',
    type: 'project',
    visual: 'skill',
  },
  {
    title: 'FPS Codex Game',
    eyebrow: '工程实践',
    type: 'project',
    visual: 'game',
  },
  {
    src: '/hero/cards/life-driving.jpg',
    title: 'Driving',
    type: 'life',
  },
]

export const SHOWREEL_SET_COUNT = 6
