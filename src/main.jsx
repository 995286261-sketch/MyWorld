import React, { useEffect, useRef, useState } from 'react'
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
import {
  SHOWREEL_SET_COUNT,
  heroCards,
  navItems,
  profile,
  projects,
  stats,
  strengths,
} from './data/portfolioData'
import './styles.css'

const strengthIcons = {
  workflow: Workflow,
  brain: BrainCircuit,
  file: FileText,
  database: Database,
}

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
      <HeroBackground />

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

function HeroBackground() {
  const videoRef = useRef(null)
  const [isVideoReady, setIsVideoReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const tryPlay = () => {
      video.muted = true
      video.play().catch(() => {
        setIsVideoReady(false)
      })
    }

    tryPlay()
    window.addEventListener('pointerdown', tryPlay, { once: true })
    window.addEventListener('keydown', tryPlay, { once: true })
    document.addEventListener('visibilitychange', tryPlay)

    return () => {
      window.removeEventListener('pointerdown', tryPlay)
      window.removeEventListener('keydown', tryPlay)
      document.removeEventListener('visibilitychange', tryPlay)
    }
  }, [])

  return (
    <div className={`hero-backdrop ${isVideoReady ? 'is-video-ready' : ''}`} aria-hidden="true">
      <div className="backdrop-image" />
      <video
        ref={videoRef}
        className="backdrop-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero/hero-work.jpg"
        onCanPlay={() => setIsVideoReady(true)}
        onPlaying={() => setIsVideoReady(true)}
      >
        <source src="/hero/hero-bean.mp4?v=3df4747" type="video/mp4" />
      </video>
      <div className="backdrop-noise" />
    </div>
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
          {strengths.map(({ icon, title, text }) => {
            const Icon = strengthIcons[icon] || Sparkles

            return (
              <article className="strength-card" key={title}>
                <div className="strength-icon">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            )
          })}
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
