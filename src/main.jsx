import React, { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  FileText,
  Github,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Sparkles,
  Workflow,
} from 'lucide-react'
import BorderGlow from './components/BorderGlow'
import SplitText from './components/SplitText'
import './styles.css'

const profile = {
  name: '李竞航',
  title: 'AI产品与Agent实践作品集',
  subtitle: '2027届软件工程本科 | 上海 | AI产品运营 / AI运营Agent / AI应用落地',
  intro:
    '我关注如何把 AI 工具、Agent 工作流和真实业务流程结合起来，做出可运行、可复盘、能提高效率的产品原型。',
  phone: '18367870561',
  email: '995286261@qq.com',
  github: 'https://github.com/995286261-sketch',
}

const stats = [
  ['2项', '省级/赛区竞赛获奖'],
  ['4个', 'AI/产品/工程主项目'],
  ['10w', '抖音单条最高播放'],
  ['2w+', '游戏饰品交易额'],
]

const projects = [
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
    link: profile.github,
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

const strengths = [
  {
    icon: Workflow,
    title: 'Agent流程拆解',
    text: '能把模糊任务拆成输入、判断、证据、输出和复盘节点，适合 AI 工作流与应用落地岗位。',
  },
  {
    icon: BrainCircuit,
    title: 'AI工具实战',
    text: '长期使用 Cursor、Claude、Codex、Coze、CC Switch，把想法推进到可运行原型。',
  },
  {
    icon: FileText,
    title: '产品表达',
    text: '做过 PRD、用户场景、竞品分析、功能优先级判断，能把技术项目讲成业务价值。',
  },
  {
    icon: Database,
    title: '数据与工程基础',
    text: '掌握 SQL、Python/Pandas、MySQL、Java/Spring Boot 基础，能和研发沟通并做数据分析。',
  },
]

const navItems = [
  ['经历', '#about'],
  ['项目', '#projects'],
  ['优势', '#strengths'],
  ['联系', '#contact'],
]

const heroCards = [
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

const SHOWREEL_SET_COUNT = 6
const showreelSets = Array.from({ length: SHOWREEL_SET_COUNT }, (_, index) => index)

function App() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Strengths />
      <Contact />
    </main>
  )
}

function Hero() {
  return (
    <section className="hero portfolio-hero" id="top">
      <div className="hero-backdrop" aria-hidden="true">
        <video className="backdrop-video" autoPlay muted loop playsInline poster="/hero/hero-work.jpg">
          <source src="/hero/hero-bean.mp4" type="video/mp4" />
        </video>
        <div className="backdrop-image" />
        <div className="backdrop-noise" />
      </div>

        <nav className="nav hero-nav">
          <a className="profile-chip" href="#about">
            <span className="avatar-mark">
              <img src="/hero/profile-headshot.jpg" alt={`${profile.name} 证件照`} />
            </span>
            <span className="profile-copy">
              <strong>{profile.name}</strong>
              <small>Available for AI Product Internship</small>
          </span>
        </a>

        <div className="nav-links">
          {navItems.map(([label, href]) => (
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="icon-action" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={19} />
          </a>
          <a className="nav-contact" href="#contact">
            <MessageSquareText size={18} />
            联系我
          </a>
        </div>
      </nav>

      <div className="cinematic-hero-inner">
        <div className="hero-title-block">
          <h1>
            <SplitText
              tag="span"
              text="LI JINGHANG"
              className="name-line"
              delay={55}
              duration={0.85}
              ease="power3.out"
              from={{ opacity: 0, y: 58, rotateX: -18 }}
              to={{ opacity: 1, y: 0, rotateX: 0 }}
            />
            <SplitText
              tag="span"
              text="MY WORLD"
              delay={65}
              duration={0.9}
              ease="power3.out"
              from={{ opacity: 0, y: 62, rotateX: -18 }}
              to={{ opacity: 1, y: 0, rotateX: 0 }}
            />
          </h1>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <p className="hero-note">{profile.intro}</p>
        </div>

        <HeroShowreel />
      </div>
    </section>
  )
}

function HeroShowreel() {
  const [isDragging, setIsDragging] = useState(false)
  const [trackOffset, setTrackOffset] = useState(0)
  const dragStart = useRef({ x: 0, offset: 0 })

  const startDrag = (event) => {
    setIsDragging(true)
    dragStart.current = { x: event.clientX, offset: trackOffset }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event) => {
    if (!isDragging) return
    setTrackOffset(dragStart.current.offset + event.clientX - dragStart.current.x)
  }

  const endDrag = (event) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setIsDragging(false)
  }

  return (
    <div
      className={`hero-showreel ${isDragging ? 'is-dragging' : ''}`}
      style={{ '--drag-offset': `${trackOffset}px` }}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      aria-label="作品与证书循环展示"
    >
      <div className="showreel-track">
        <div className="showreel-marquee">
          {showreelSets.map((setIndex) => (
            <div className="showreel-set" aria-hidden={setIndex > 0} key={setIndex}>
              {heroCards.map((item) => (
                <BorderGlow
                  className="showreel-glow"
                  glowColor={item.type === 'certificate' ? '84 100 66' : item.type === 'life' ? '92 100 72' : '188 94 68'}
                  glowIntensity={item.type === 'certificate' ? 0.9 : item.type === 'life' ? 0.58 : 0.72}
                  key={`${item.title}-${setIndex}`}
                >
                  <article className={`showreel-card is-${item.type}`}>
                    {item.src ? (
                      <img src={item.src} alt={item.title} draggable="false" />
                    ) : (
                      <ProjectCardVisual type={item.visual} />
                    )}
                    {item.type !== 'life' && (
                      <div className="showreel-card-copy">
                        <span>{item.eyebrow}</span>
                        <strong>{item.title}</strong>
                      </div>
                    )}
                  </article>
                </BorderGlow>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCardVisual({ type }) {
  const visuals = {
    agent: (
      <>
        <div className="visual-window">
          <span />
          <span />
          <span />
        </div>
        <div className="visual-flow">
          <i />
          <i />
          <i />
          <i />
        </div>
      </>
    ),
    career: (
      <>
        <div className="visual-profile" />
        <div className="visual-match">
          <span />
          <strong />
          <span />
        </div>
      </>
    ),
    skill: (
      <>
        <div className="visual-code">
          <span />
          <span />
          <span />
        </div>
        <div className="visual-orbit">
          <i />
          <i />
        </div>
      </>
    ),
    game: (
      <>
        <div className="visual-crosshair" />
        <div className="visual-hud">
          <span />
          <span />
        </div>
      </>
    ),
  }

  return (
    <div className={`project-card-visual visual-${type}`} aria-hidden="true">
      {visuals[type]}
    </div>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="section-inner about-grid">
        <div className="portrait-panel">
          <div className="portrait">
            <span>李竞航</span>
          </div>
          <div className="contact-list">
            <span>
              <MapPin size={16} /> 上海
            </span>
            <span>
              <Phone size={16} /> {profile.phone}
            </span>
            <span>
              <Mail size={16} /> {profile.email}
            </span>
          </div>
        </div>

        <div className="about-content">
          <p className="section-kicker">个人经历</p>
          <h2>从软件工程项目出发，把 AI 工具用到真实流程里。</h2>
          <p>
            我是浙江万里学院软件工程 2027 届本科，base 上海。主投 AI 产品、AI 产品运营、
            AI 运营 Agent、AI 应用落地和产品实习方向。我的项目不是只停留在概念层面，而是围绕求职投递、
            职业规划、内容社区和项目流程自动化这些真实问题，做出能演示、能解释、能继续迭代的原型。
          </p>
          <div className="stat-grid">
            {stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-kicker">精选项目</p>
          <h2>给面试官看的，不只是仓库链接。</h2>
          <p>每个项目都对应一个真实场景：怎么拆问题、怎么落地、怎么复盘。</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div>
                <span className="project-tag">{project.tag}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="project-bottom">
                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.name} 项目链接`}>
                  <ArrowUpRight size={22} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section className="section strengths" id="strengths">
      <div className="section-inner">
        <div className="section-heading compact">
          <p className="section-kicker">个人优势</p>
          <h2>适合 AI 应用落地型岗位的能力组合。</h2>
        </div>
        <div className="strength-grid">
          {strengths.map(({ icon: Icon, title, text }) => (
            <article className="strength-card" key={title}>
              <div className="strength-icon">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <p className="section-kicker">联系与投递</p>
        <h2>期待一份能真正进入业务、持续学习和产出的实习。</h2>
        <p>
          可每周 5 天、连续 6 个月实习，可尽快到岗。欢迎围绕 AI 产品、Agent 工作流、产品运营、
          AI 应用落地或 Java/后端辅助开发方向沟通。
        </p>
        <div className="contact-actions">
          <a href={`mailto:${profile.email}`}>
            <Mail size={20} />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`}>
            <Phone size={20} />
            {profile.phone}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={20} />
            GitHub 主页
          </a>
        </div>
        <div className="footer-line">
          <Code2 size={18} />
          <span>Built for AI product internship interviews.</span>
          <BriefcaseBusiness size={18} />
        </div>
      </div>
    </section>
  )
}

createRoot(document.getElementById('root')).render(<App />)
