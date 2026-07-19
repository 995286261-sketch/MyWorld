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
  X,
} from 'lucide-react'
import ElectricBorder from './components/ElectricBorder'
import LiquidEther from './components/LiquidEther'
import SplitText from './components/SplitText'
import TargetCursor from './components/TargetCursor'
import {
  aboutProfile,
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

const showreelSets = [0]
const sectionIds = ['top', ...navItems.map(([, href]) => href.replace('#', ''))]

function ShowreelCardShell({ children, className = '' }) {
  return <div className={className}>{children}</div>
}

function useStartAtTop() {
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
    }
    window.scrollTo(0, 0)
  }, [])
}

function App() {
  useStartAtTop()

  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Strengths />
      <Contact />
    </main>
  )
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('top')

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportLine = window.scrollY + window.innerHeight * 0.38
      const current = sectionIds.reduce((active, id) => {
        const section = document.getElementById(id)
        if (!section) return active
        return section.offsetTop <= viewportLine ? id : active
      }, 'top')
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return activeSection
}

function Navigation() {
  const activeSection = useActiveSection()

  return (
    <nav className="nav hero-nav">
      <a className="profile-chip" href="#top">
        <span className="avatar-mark">
          <img src="/hero/profile-headshot.jpg" alt={`${profile.name} 证件照`} />
        </span>
        <span className="profile-copy">
          <strong>{profile.name}</strong>
          <small>Available for AI Product Internship</small>
        </span>
      </a>

      <div className="nav-links">
        {navItems.map(([label, href]) => {
          const sectionId = href.replace('#', '')
          const isActive = activeSection === sectionId

          return (
            <a className={isActive ? 'is-active' : ''} href={href} key={label} aria-current={isActive ? 'page' : undefined}>
              <span>{label}</span>
            </a>
          )
        })}
      </div>

      <div className="nav-actions">
        <a className="icon-action" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={19} />
        </a>
        <a className={`nav-contact ${activeSection === 'contact' ? 'is-active' : ''}`} href="#contact">
          <MessageSquareText size={18} />
          联系我
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  const [isHeroCopyVisible, setIsHeroCopyVisible] = useState(false)

  return (
    <section className="hero portfolio-hero" id="top">
      <HeroBackground />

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
              onLetterAnimationComplete={() => setIsHeroCopyVisible(true)}
            />
          </h1>
          <div className={`hero-copy ${isHeroCopyVisible ? 'is-copy-visible' : ''}`}>
            {isHeroCopyVisible && (
              <>
                <SplitText
                  tag="p"
                  text={profile.subtitle}
                  className="hero-subtitle"
                  splitType="words"
                  delay={48}
                  duration={0.66}
                  ease="power3.out"
                  from={{ opacity: 0, y: 26, rotateX: -8 }}
                  to={{ opacity: 1, y: 0, rotateX: 0 }}
                />
                <SplitText
                  tag="p"
                  text={profile.intro}
                  className="hero-note"
                  splitType="words"
                  delay={34}
                  duration={0.62}
                  ease="power3.out"
                  from={{ opacity: 0, y: 24, rotateX: -7 }}
                  to={{ opacity: 1, y: 0, rotateX: 0 }}
                />
              </>
            )}
          </div>
        </div>

        <HeroShowreel />
      </div>
    </section>
  )
}

function HeroBackground() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const tryPlay = () => {
      if (document.hidden) {
        video.pause()
        return
      }
      video.muted = true
      video.play().catch(() => {})
    }

    tryPlay()
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay()
        } else {
          video.pause()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(video)
    window.addEventListener('pointerdown', tryPlay, { once: true })
    window.addEventListener('keydown', tryPlay, { once: true })
    document.addEventListener('visibilitychange', tryPlay)

    return () => {
      observer.disconnect()
      window.removeEventListener('pointerdown', tryPlay)
      window.removeEventListener('keydown', tryPlay)
      document.removeEventListener('visibilitychange', tryPlay)
    }
  }, [])

  return (
    <div className="hero-backdrop" aria-hidden="true">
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
      >
        <source src="/hero/hero-bean.mp4?v=c3e7bcc" type="video/mp4" />
      </video>
      <div className="backdrop-noise" />
    </div>
  )
}

function HeroShowreel() {
  const [isDragging, setIsDragging] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [previewCard, setPreviewCard] = useState(null)
  const showreelRef = useRef(null)
  const offsetRef = useRef(0)
  const targetOffsetRef = useRef(0)
  const velocityRef = useRef(0)
  const frameRef = useRef(null)
  const glideFrameRef = useRef(null)
  const lastMoveRef = useRef({ x: 0, time: 0 })
  const dragStart = useRef({ x: 0, offset: 0 })
  const hasDragged = useRef(false)

  useEffect(() => {
    const showreel = showreelRef.current
    if (!showreel) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '120px' },
    )
    observer.observe(showreel)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible || isDragging || previewCard) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroCards.length)
    }, 2600)

    return () => window.clearInterval(timer)
  }, [isDragging, isVisible, previewCard])

  const setDragOffset = (value) => {
    targetOffsetRef.current = value
    if (!frameRef.current) {
      frameRef.current = window.requestAnimationFrame(() => {
        offsetRef.current = targetOffsetRef.current
        showreelRef.current?.style.setProperty('--drag-offset', `${offsetRef.current}px`)
        frameRef.current = null
      })
    }
  }

  const startDrag = (event) => {
    if (glideFrameRef.current) {
      window.cancelAnimationFrame(glideFrameRef.current)
      glideFrameRef.current = null
    }
    setIsDragging(true)
    dragStart.current = { x: event.clientX, offset: offsetRef.current }
    lastMoveRef.current = { x: event.clientX, time: performance.now() }
    velocityRef.current = 0
    hasDragged.current = false
    setActiveIndex(0)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event) => {
    if (!isDragging) return
    const now = performance.now()
    const distance = event.clientX - dragStart.current.x
    const elapsed = Math.max(now - lastMoveRef.current.time, 16)
    if (Math.abs(distance) > 6) {
      hasDragged.current = true
    }
    velocityRef.current = ((event.clientX - lastMoveRef.current.x) / elapsed) * 16
    lastMoveRef.current = { x: event.clientX, time: now }
    setDragOffset(dragStart.current.offset + distance)
  }

  const endDrag = (event) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setIsDragging(false)

    let velocity = velocityRef.current
    const glide = () => {
      velocity *= 0.92
      if (Math.abs(velocity) < 0.18) {
        glideFrameRef.current = null
        return
      }
      setDragOffset(targetOffsetRef.current + velocity)
      glideFrameRef.current = window.requestAnimationFrame(glide)
    }
    glideFrameRef.current = window.requestAnimationFrame(glide)
  }

  useEffect(
    () => () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      if (glideFrameRef.current) window.cancelAnimationFrame(glideFrameRef.current)
    },
    [],
  )

  const openPreview = (item) => {
    if (hasDragged.current) return
    setPreviewCard(item)
  }

  const cardOffset = `calc(${activeIndex} * (clamp(138px, 8.8vw, 176px) + clamp(20px, 1.75vw, 30px)) * -1)`

  return (
    <>
      <div
        ref={showreelRef}
        className={`hero-showreel ${isDragging ? 'is-dragging' : ''}`}
        style={{ '--slide-offset': cardOffset }}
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
                  <ShowreelCardShell
                    className="showreel-glow"
                    glowColor={
                      item.type === 'certificate' ? '84 100 66' : item.type === 'life' ? '92 100 72' : '188 94 68'
                    }
                    glowIntensity={item.type === 'certificate' ? 0.9 : item.type === 'life' ? 0.58 : 0.72}
                    key={`${item.title}-${setIndex}`}
                  >
                    <button
                      className={`showreel-card is-${item.type}`}
                      type="button"
                      onClick={() => openPreview(item)}
                      aria-label={`查看 ${item.title}`}
                      tabIndex={setIndex === 0 ? 0 : -1}
                    >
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
                    </button>
                  </ShowreelCardShell>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <CardPreviewModal item={previewCard} onClose={() => setPreviewCard(null)} />
    </>
  )
}

function CardPreviewModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.classList.add('has-card-preview')
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.classList.remove('has-card-preview')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="card-preview" role="dialog" aria-modal="true" aria-label={`${item.title} 大图预览`} onClick={onClose}>
      <div className={`card-preview-panel is-${item.type}`} onClick={(event) => event.stopPropagation()}>
        <button className="card-preview-close" type="button" onClick={onClose} aria-label="关闭预览">
          <X size={22} />
        </button>
        <div className="card-preview-media">
          {item.src ? <img src={item.src} alt={item.title} /> : <ProjectCardVisual type={item.visual} />}
        </div>
        {item.type !== 'life' && (
          <div className="card-preview-copy">
            <span>{item.eyebrow}</span>
            <strong>{item.title}</strong>
          </div>
        )}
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
      <LiquidEther className="about-ether" colors={['#caff55', '#1fa2b6', '#f5ffe6']} autoSpeed={0.28} pointerEase={0.055} />
      <TargetCursor
        targetSelector=".about-cursor-target"
        activeAreaSelector="#about"
        spinDuration={2.4}
        hoverDuration={0.22}
        cursorColor="#caff55"
      />
      <div className="section-inner about-grid">
        <div className="portrait-panel about-cursor-target">
          <div className="portrait">
            <img src="/hero/profile-headshot.jpg" alt={`${profile.name} 证件照`} />
            <div className="portrait-caption">
              <span>{profile.name}</span>
              <small>Software Engineering · 2027</small>
            </div>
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
          <p className="section-kicker">{aboutProfile.kicker}</p>
          <h2>{aboutProfile.headline}</h2>
          <p>{aboutProfile.summary}</p>
          <ul className="about-highlights">
            {aboutProfile.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="about-tags" aria-label="求职关键词">
            {aboutProfile.tags.map((tag) => (
              <span className="about-cursor-target" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="stat-grid">
            {stats.map(([value, label]) => (
              <div className="stat about-cursor-target" key={label}>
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
              <ElectricBorder
                className="strength-electric"
                color="#7df9ff"
                accentColor="#caff55"
                speed={0.95}
                chaos={12}
                borderRadius={8}
                key={title}
              >
                <article className="strength-card">
                  <div className="strength-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </ElectricBorder>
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
