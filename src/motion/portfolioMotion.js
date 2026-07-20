import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function qs(root, selector) {
  return Array.from(root.querySelectorAll(selector))
}

const titleHidden = {
  yPercent: 135,
  scaleY: 0.78,
  skewY: 4,
  opacity: 0,
  clipPath: 'inset(0% 0% 100% 0%)',
}

const titleVisible = {
  yPercent: 0,
  scaleY: 1,
  skewY: 0,
  opacity: 1,
  clipPath: 'inset(0% 0% 0% 0%)',
}

function buildSectionTimeline(section) {
  const kicker = section.querySelector('[data-motion-kicker]')
  const title = section.querySelector('[data-motion-title]')
  const copy = qs(section, '[data-motion-copy]')
  const images = qs(section, '[data-motion-image]')
  const cards = qs(section, '[data-motion-card]')

  gsap.set([kicker, ...copy].filter(Boolean), { y: 36, opacity: 0, filter: 'blur(12px)' })
  if (title) gsap.set(title, titleHidden)
  if (images.length) gsap.set(images, { clipPath: 'inset(18% 0% 18% 0%)', y: 72, opacity: 0 })
  if (cards.length) gsap.set(cards, { y: 84, opacity: 0, scale: 0.94, rotateX: -8, filter: 'blur(14px)' })

  const timeline = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: section,
      start: 'top 74%',
      end: 'top 18%',
      scrub: 0.85,
      invalidateOnRefresh: true,
    },
  })

  if (title) {
    timeline.to(
      title,
      {
        ...titleVisible,
        duration: 1.2,
        ease: 'expo.out',
      },
      0,
    )
  }

  if (kicker) {
    timeline.to(
      kicker,
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.65 },
      title ? 0.36 : 0,
    )
  }

  if (copy.length) {
    timeline.to(
      copy,
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.82, stagger: 0.08 },
      title ? 0.72 : 0.18,
    )
  }

  if (images.length) {
    timeline.to(
      images,
      { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 1.04, stagger: 0.1, ease: 'expo.out' },
      title ? 0.96 : 0.22,
    )
  }

  if (cards.length) {
    timeline.to(
      cards,
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        filter: 'blur(0px)',
        duration: 0.96,
        stagger: 0.1,
      },
      title ? 1.1 : 0.34,
    )
  }
}

function addImageParallax(section) {
  qs(section, '[data-motion-image]').forEach((imageWrap) => {
    const image = imageWrap.querySelector('img')
    if (!image) return

    gsap.fromTo(
      image,
      { scale: 1.1, yPercent: -4 },
      {
        scale: 1,
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: imageWrap,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      },
    )
  })
}

function openingAnimation() {
  const hero = document.querySelector('[data-motion-hero]')
  if (!hero) return

  const nav = document.querySelector('.hero-nav')
  const title = hero.querySelector('[data-motion-hero-title]')
  const showreel = hero.querySelector('[data-motion-hero-showreel]')
  const backdrop = hero.querySelector('.hero-backdrop')

  const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })

  timeline
    .fromTo(backdrop, { scale: 1.08, filter: 'brightness(0.62) blur(6px)' }, { scale: 1, filter: 'brightness(1) blur(0px)', duration: 1.65 }, 0)
    .fromTo(nav, { y: -34, opacity: 0, filter: 'blur(12px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.05 }, 0.1)
    .fromTo(title, { x: -72, y: 48, scaleX: 0.92, opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }, { x: 0, y: 0, scaleX: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.32 }, 0.32)
    .fromTo(showreel, { y: 92, opacity: 0, filter: 'blur(14px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.08 }, 0.86)
}

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      openingAnimation()

      qs(document, '[data-motion-section]').forEach((section) => {
        buildSectionTimeline(section)
        addImageParallax(section)
      })

      ScrollTrigger.refresh()
    })

    return () => context.revert()
  }, [])
}
