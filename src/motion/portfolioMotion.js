import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function qs(root, selector) {
  return Array.from(root.querySelectorAll(selector))
}

function revealHeading(section) {
  const kicker = section.querySelector('[data-motion-kicker]')
  const title = section.querySelector('[data-motion-title]')
  const copy = qs(section, '[data-motion-copy]')

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 72%',
      end: 'bottom 28%',
      toggleActions: 'play none none reverse',
    },
  })

  if (title) {
    timeline.fromTo(
      title,
      {
        yPercent: 125,
        scaleY: 0.82,
        skewY: 3,
        opacity: 0,
        clipPath: 'inset(0% 0% 100% 0%)',
      },
      {
        yPercent: 0,
        scaleY: 1,
        skewY: 0,
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.18,
        ease: 'expo.out',
      },
      0,
    )
  }

  if (kicker) {
    timeline.fromTo(
      kicker,
      { y: 28, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.76, ease: 'power3.out' },
      title ? 0.28 : 0,
    )
  }

  if (copy.length) {
    timeline.fromTo(
      copy,
      { y: 34, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.92, stagger: 0.12, ease: 'power3.out' },
      title ? 0.48 : 0.12,
    )
  }
}

function revealCards(section) {
  qs(section, '[data-motion-card-group]').forEach((group) => {
    const cards = qs(group, '[data-motion-card]')
    if (!cards.length) return

    gsap.fromTo(
      cards,
      {
        y: 78,
        opacity: 0,
        scale: 0.94,
        rotateX: -7,
        filter: 'blur(12px)',
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        filter: 'blur(0px)',
        duration: 0.96,
        stagger: 0.11,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      },
    )
  })
}

function revealImages(section) {
  qs(section, '[data-motion-image]').forEach((imageWrap) => {
    const image = imageWrap.querySelector('img')

    gsap.fromTo(
      imageWrap,
      {
        clipPath: 'inset(16% 0% 16% 0%)',
        y: 58,
        opacity: 0,
      },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        y: 0,
        opacity: 1,
        duration: 1.12,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: imageWrap,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      },
    )

    if (image) {
      gsap.fromTo(
        image,
        { scale: 1.12, yPercent: -4 },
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
    }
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
  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      openingAnimation()

      qs(document, '[data-motion-section]').forEach((section) => {
        revealHeading(section)
        revealCards(section)
        revealImages(section)
      })
    })

    return () => context.revert()
  }, [])
}
