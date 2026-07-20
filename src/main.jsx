import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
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
import ChromaGrid from './components/ChromaGrid'
import ElectricBorder from './components/ElectricBorder'
import RenderWhenNear from './components/RenderWhenNear'
import SplitText from './components/SplitText'
import TargetCursor from './components/TargetCursor'
import { usePortfolioMotion } from './motion/portfolioMotion'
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

const LiquidEther = lazy(() => import('./components/LiquidEther'))
const SideRays = lazy(() => import('./components/SideRays'))

const strengthIcons = {
  workflow: Workflow,
  brain: BrainCircuit,
  file: FileText,
  database: Database,
}

const projectVisuals = [
  {
    image: '/hero/cards/card-boom-app.jpg',
    borderColor: '#caff55',
    gradient: 'linear-gradient(145deg, rgba(202, 255, 85, 0.24), rgba(18, 25, 34, 0.92) 46%, #090d12)',
  },
  {
    image: '/hero/cards/card-career-system.jpg',
    borderColor: '#1fa2b6',
    gradient: 'linear-gradient(145deg, rgba(31, 162, 182, 0.28), rgba(18, 25, 34, 0.92) 46%, #090d12)',
  },
  {
    image: '/hero/cards/card-fps-project-architect.png',
    borderColor: '#8fb7ff',
    gradient: 'linear-gradient(145deg, rgba(143, 183, 255, 0.26), rgba(18, 25, 34, 0.92) 46%, #090d12)',
  },
  {
    image: '/hero/cards/card-internship-agent.png',
    borderColor: '#caff55',
    gradient: 'linear-gradient(145deg, rgba(202, 255, 85, 0.2), rgba(31, 162, 182, 0.14) 34%, #090d12)',
  },
]

const showreelSets = [0, 1, 2]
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
  usePortfolioMotion()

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
    let frameId = 0

    const updateActiveSection = () => {
      const viewportLine = window.scrollY + window.innerHeight * 0.38
      const current = sectionIds.reduce((active, id) => {
        const section = document.getElementById(id)
        if (!section) return active
        return section.offsetTop <= viewportLine ? id : active
      }, 'top')
      setActiveSection(current)
    }

    const requestUpdate = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        updateActiveSection()
      })
    }

    updateActiveSection()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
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
          <img src="/hero/profile-headshot.jpg" alt={profile.name + ' headshot'} />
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
        <a className={'nav-contact' + (activeSection === 'contact' ? ' is-active' : '')} href="#contact">
          <MessageSquareText size={18} />
          &#32852;&#31995;&#25105;
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  const [isHeroCopyVisible, setIsHeroCopyVisible] = useState(false)

  return (
    <section className="hero portfolio-hero" id="top" data-motion-hero>
      <HeroBackground />

      <div className="cinematic-hero-inner">
        <div className="hero-title-block" data-motion-hero-title>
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
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)

  useEffect(() => {
    const idleId = window.setTimeout(() => setShouldLoadVideo(true), 900)
    return () => window.clearTimeout(idleId)
  }, [])

  useEffect(() => {
    if (!shouldLoadVideo) return undefined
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
  }, [shouldLoadVideo])

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <div className="backdrop-image" />
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          className="backdrop-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero/hero-work.jpg"
        >
          <source src="/hero/hero-bean.mp4?v=optimized-20260720" type="video/mp4" />
        </video>
      )}
      <div className="backdrop-noise" />
    </div>
  )
}

function HeroShowreel() {
  const [isDragging, setIsDragging] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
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

  return (
    <>
      <div
        ref={showreelRef}
        data-motion-hero-showreel
        className={'hero-showreel' + (isDragging ? ' is-dragging' : '') + (isVisible ? ' is-visible' : '')}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="Portfolio carousel"
      >
        <div className="showreel-track">
          <div className="showreel-marquee">
            {showreelSets.map((setIndex) => (
              <div className="showreel-set" aria-hidden={setIndex > 0} key={setIndex}>
                {heroCards.map((item) => (
                  <ShowreelCardShell
                    className="showreel-glow"
                    key={`${item.title}-${setIndex}`}
                  >
                    <button
                      className={'showreel-card is-' + item.type}
                      type="button"
                      onClick={() => openPreview(item)}
                      aria-label={'View ' + item.title}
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
    <div className="card-preview" role="dialog" aria-modal="true" aria-label={item.title + ' preview'} onClick={onClose}>
      <div className={`card-preview-panel is-${item.type}`} onClick={(event) => event.stopPropagation()}>
        <button className="card-preview-close" type="button" onClick={onClose} aria-label="Close preview">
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
    <section className="section about" id="about" data-motion-section>
      <RenderWhenNear delayMs={1600} rootMargin="360px">
        <Suspense fallback={null}>
          <LiquidEther className="about-ether" colors={['#caff55', '#1fa2b6', '#f5ffe6']} autoSpeed={0.28} pointerEase={0.055} />
        </Suspense>
      </RenderWhenNear>
      <TargetCursor
        targetSelector=".about-cursor-target"
        activeAreaSelector="#about"
        spinDuration={2.4}
        hoverDuration={0.22}
        cursorColor="#caff55"
      />
      <div className="section-inner about-grid">
        <div className="portrait-panel about-cursor-target" data-motion-image>
          <div className="portrait">
            <img src="/hero/profile-headshot.jpg" alt={profile.name + ' headshot'} />
            <div className="portrait-caption">
              <span>{profile.name}</span>
              <small>Software Engineering &#183; 2027</small>
            </div>
          </div>
          <div className="contact-list">
            <span>
              <MapPin size={16} /> &#19978;&#28023;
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
          <p className="section-kicker" data-motion-kicker>{aboutProfile.kicker}</p>
          <h2 data-motion-title>{aboutProfile.headline}</h2>
          <p data-motion-copy>{aboutProfile.summary}</p>
          <ul className="about-highlights" data-motion-copy>
            {aboutProfile.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="about-tags" aria-label="Career keywords" data-motion-card-group>
            {aboutProfile.tags.map((tag) => (
              <span className="about-cursor-target" key={tag} data-motion-card>
                {tag}
              </span>
            ))}
          </div>
          <div className="stat-grid" data-motion-card-group>
            {stats.map(([value, label]) => (
              <div className="stat about-cursor-target" key={label} data-motion-card>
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
  const chromaItems = projects.map((project, index) => ({
    title: project.name,
    subtitle: project.tag,
    description: project.summary,
    points: project.points,
    url: project.link,
    ...(projectVisuals[index] || projectVisuals[0]),
  }))

  return (
    <section className="section projects" id="projects" data-motion-section>
      <RenderWhenNear delayMs={900} rootMargin="420px">
        <Suspense fallback={null}>
          <SideRays
            className="projects-rays"
            speed={1.55}
            rayColor1="#caff55"
            rayColor2="#1fa2b6"
            intensity={1.35}
            spread={1.9}
            origin="top-right"
            tilt={-10}
            saturation={1.2}
            blend={0.68}
            falloff={1.75}
            opacity={0.78}
          />
        </Suspense>
      </RenderWhenNear>
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-kicker" data-motion-kicker>&#31934;&#36873;&#39033;&#30446;</p>
          <h2 data-motion-title>&#32473;&#38754;&#35797;&#23448;&#30475;&#30340;&#65292;&#19981;&#21482;&#26159;&#20179;&#24211;&#38142;&#25509;&#12290;</h2>
          <p data-motion-copy>&#27599;&#20010;&#39033;&#30446;&#37117;&#23545;&#24212;&#19968;&#20010;&#30495;&#23454;&#22330;&#26223;&#65306;&#24590;&#20040;&#25286;&#38382;&#39064;&#12289;&#24590;&#20040;&#33853;&#22320;&#12289;&#24590;&#20040;&#22797;&#30424;&#12290;</p>
        </div>
        <ChromaGrid items={chromaItems} />
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section className="section strengths" id="strengths" data-motion-section>
      <div className="section-inner">
        <div className="section-heading compact">
          <p className="section-kicker" data-motion-kicker>&#26680;&#24515;&#20248;&#21183;</p>
          <h2 data-motion-title>&#25105;&#33021;&#25226; AI &#24037;&#20855;&#12289;&#20135;&#21697;&#24605;&#32500;&#21644;&#24037;&#31243;&#33853;&#22320;&#20018;&#22312;&#19968;&#36215;&#12290;</h2>
        </div>
        <div className="strength-grid" data-motion-card-group>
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
                maxFps={24}
                key={title}
                data-motion-card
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
    <section className="contact-section" id="contact" data-motion-section>
      <div className="section-inner contact-inner">
        <p className="section-kicker" data-motion-kicker>&#32852;&#31995;&#25105;</p>
        <h2 data-motion-title>&#22914;&#26524;&#20320;&#22312;&#25214;&#19968;&#20010;&#33021;&#25226;&#24819;&#27861;&#25512;&#21040;&#21487;&#28436;&#31034;&#21407;&#22411;&#30340; AI &#20135;&#21697;&#23454;&#20064;&#29983;&#65292;&#25105;&#20204;&#21487;&#20197;&#32842;&#32842;&#12290;</h2>
        <p data-motion-copy>
          &#25105;&#26356;&#36866;&#21512;&#21442;&#19982;&#38656;&#27714;&#25286;&#35299;&#12289;Agent &#24037;&#20316;&#27969;&#12289;&#20135;&#21697;&#21407;&#22411;&#12289;&#39033;&#30446;&#23637;&#31034;&#21644;&#36816;&#33829;&#33853;&#22320;&#30340;&#22242;&#38431;&#12290;
        </p>
        <p data-motion-copy>
          &#25105;&#20250;&#24102;&#30528;&#24037;&#31243;&#32972;&#26223;&#21435;&#29702;&#35299;&#19994;&#21153;&#22330;&#26223;&#65292;&#20063;&#20250;&#25226;&#27599;&#19968;&#27425;&#23454;&#36341;&#27785;&#28196;&#25104;&#21487;&#22797;&#29992;&#30340;&#26041;&#27861;&#12289;&#32032;&#26448;&#21644;&#27969;&#31243;&#12290;
        </p>
        <div className="contact-actions" data-motion-card-group>
          <a href={`mailto:${profile.email}`} data-motion-card>
            <Mail size={20} />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} data-motion-card>
            <Phone size={20} />
            {profile.phone}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" data-motion-card>
            <Github size={20} />
            GitHub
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
