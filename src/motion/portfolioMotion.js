import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const MOTION_SELECTOR = {
  section: '[data-motion-section]',
  title: '[data-motion-title]',
  kicker: '[data-motion-kicker]',
  copy: '[data-motion-copy]',
  image: '[data-motion-image]',
  card: '[data-motion-card]',
}

const qs = (root, selector) => Array.from(root.querySelectorAll(selector))
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function splitHeadline(title) {
  if (!title || title.dataset.motionPrepared === 'true') {
    return qs(title || document, '.motion-title-char')
  }

  const text = title.textContent.trim()
  title.dataset.motionPrepared = 'true'
  title.setAttribute('aria-label', text)
  title.textContent = ''

  const line = document.createElement('span')
  line.className = 'motion-title-line'
  line.setAttribute('aria-hidden', 'true')

  Array.from(text).forEach((char) => {
    const unit = document.createElement('span')
    unit.className = 'motion-title-char'
    unit.textContent = char === ' ' ? '\u00a0' : char
    line.appendChild(unit)
  })

  title.appendChild(line)
  return qs(title, '.motion-title-char')
}

function prepareSection(section, gentle) {
  const kicker = section.querySelector(MOTION_SELECTOR.kicker)
  const title = section.querySelector(MOTION_SELECTOR.title)
  const titleChars = splitHeadline(title)
  const copy = qs(section, MOTION_SELECTOR.copy)
  const images = qs(section, MOTION_SELECTOR.image)
  const cards = qs(section, MOTION_SELECTOR.card)
  const content = [kicker, ...copy].filter(Boolean)

  gsap.set(title, { opacity: 1 })
  gsap.set(titleChars, {
    yPercent: gentle ? 70 : 128,
    rotateX: gentle ? -12 : -38,
    rotateZ: gentle ? 0 : 1.2,
    scaleY: gentle ? 0.92 : 0.72,
    opacity: 0,
    transformOrigin: '50% 100%',
  })
  gsap.set(content, { y: gentle ? 24 : 52, opacity: 0, filter: gentle ? 'blur(6px)' : 'blur(16px)' })
  gsap.set(images, {
    y: gentle ? 34 : 86,
    scale: gentle ? 1.02 : 1.08,
    opacity: 0,
    clipPath: gentle ? 'inset(10% 0% 10% 0%)' : 'inset(26% 0% 24% 0%)',
    filter: gentle ? 'blur(4px)' : 'blur(12px)',
  })
  gsap.set(cards, {
    y: gentle ? 38 : 118,
    x: gentle ? 0 : 18,
    opacity: 0,
    scale: gentle ? 0.98 : 0.88,
    rotateX: gentle ? -4 : -14,
    filter: gentle ? 'blur(6px)' : 'blur(18px)',
    transformOrigin: '50% 70%',
  })

  return { kicker, title, titleChars, copy, images, cards }
}

function buildSectionTimeline(section, gentle = false) {
  const { kicker, titleChars, copy, images, cards } = prepareSection(section, gentle)
  const timeline = gsap.timeline({
    paused: true,
    defaults: {
      ease: 'expo.out',
      duration: gentle ? 0.72 : 1.06,
    },
  })

  if (titleChars.length) {
    timeline.to(titleChars, {
      yPercent: 0,
      rotateX: 0,
      rotateZ: 0,
      scaleY: 1,
      opacity: 1,
      stagger: {
        each: gentle ? 0.008 : 0.014,
        from: 'start',
      },
      duration: gentle ? 0.78 : 1.18,
    }, 0)
  }

  if (kicker) {
    timeline.to(kicker, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: gentle ? 0.5 : 0.74,
    }, 0.28)
  }

  if (copy.length) {
    timeline.to(copy, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      stagger: 0.12,
      duration: gentle ? 0.58 : 0.86,
    }, 0.58)
  }

  if (images.length) {
    timeline.to(images, {
      y: 0,
      scale: 1,
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
      filter: 'blur(0px)',
      stagger: 0.12,
      duration: gentle ? 0.7 : 1.12,
    }, 0.78)
  }

  if (cards.length) {
    timeline.to(cards, {
      y: 0,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      filter: 'blur(0px)',
      stagger: {
        each: gentle ? 0.07 : 0.12,
        from: 'start',
      },
      duration: gentle ? 0.64 : 0.96,
    }, images.length ? 1.02 : 0.86)
  }

  ScrollTrigger.create({
    trigger: section,
    start: 'top 68%',
    end: 'bottom 18%',
    invalidateOnRefresh: true,
    onEnter: () => timeline.restart(),
    onEnterBack: () => timeline.restart(),
    onLeaveBack: () => {
      timeline.pause(0)
      prepareSection(section, gentle)
    },
  })
}

function addImageParallax(section, gentle = false) {
  if (gentle) return

  qs(section, MOTION_SELECTOR.image).forEach((imageWrap) => {
    const image = imageWrap.querySelector('img')
    if (!image) return

    gsap.fromTo(
      image,
      { scale: 1.1, yPercent: -5 },
      {
        scale: 1.02,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: imageWrap,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      },
    )
  })
}

function openingAnimation(gentle = false) {
  const hero = document.querySelector('[data-motion-hero]')
  if (!hero) return

  const nav = document.querySelector('.hero-nav')
  const title = hero.querySelector('[data-motion-hero-title]')
  const showreel = hero.querySelector('[data-motion-hero-showreel]')
  const backdrop = hero.querySelector('.hero-backdrop')
  const video = hero.querySelector('.backdrop-video')

  const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })

  timeline
    .fromTo(backdrop, {
      scale: gentle ? 1.03 : 1.1,
      filter: gentle ? 'brightness(0.78) blur(2px)' : 'brightness(0.58) blur(8px)',
    }, {
      scale: 1,
      filter: 'brightness(1) blur(0px)',
      duration: gentle ? 0.9 : 1.8,
    }, 0)
    .fromTo(video, { scale: gentle ? 1.02 : 1.08 }, { scale: 1.01, duration: gentle ? 1.0 : 2.1 }, 0)
    .fromTo(nav, {
      y: gentle ? -18 : -46,
      opacity: 0,
      filter: gentle ? 'blur(6px)' : 'blur(14px)',
    }, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: gentle ? 0.7 : 1.08,
    }, 0.08)
    .fromTo(title, {
      x: gentle ? -32 : -96,
      y: gentle ? 24 : 64,
      scaleX: gentle ? 0.96 : 0.86,
      opacity: 0,
      clipPath: 'inset(0% 100% 0% 0%)',
      filter: gentle ? 'blur(4px)' : 'blur(10px)',
    }, {
      x: 0,
      y: 0,
      scaleX: 1,
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
      filter: 'blur(0px)',
      duration: gentle ? 0.92 : 1.42,
    }, 0.26)
    .fromTo(showreel, {
      y: gentle ? 44 : 118,
      opacity: 0,
      filter: gentle ? 'blur(7px)' : 'blur(16px)',
      scale: gentle ? 0.98 : 0.94,
    }, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      scale: 1,
      duration: gentle ? 0.8 : 1.14,
    }, 0.96)
}

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const gentle = reduceMotion()
    const context = gsap.context(() => {
      openingAnimation(gentle)

      qs(document, MOTION_SELECTOR.section).forEach((section) => {
        buildSectionTimeline(section, gentle)
        addImageParallax(section, gentle)
      })

      ScrollTrigger.refresh()
    })

    return () => context.revert()
  }, [])
}
