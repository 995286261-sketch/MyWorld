import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './LiquidEther.css'

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const fragmentShader = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec2 vUv;

  float wave(vec2 p, float scale, float speed) {
    return sin(p.x * scale + uTime * speed) * cos(p.y * (scale * 0.72) - uTime * speed * 0.8);
  }

  void main() {
    vec2 uv = vUv;
    vec2 center = uv - 0.5;
    float pointer = 1.0 - smoothstep(0.0, 0.42, distance(uv, uPointer));
    float fluid =
      wave(uv + vec2(0.0, pointer * 0.06), 6.0, 0.34) * 0.36 +
      wave(uv.yx + vec2(pointer * 0.08, 0.0), 10.0, 0.22) * 0.28 +
      wave(center + pointer * 0.04, 17.0, 0.16) * 0.12;

    float ribbon = smoothstep(0.28, 0.86, fluid + pointer * 0.38 + 0.44);
    float depth = smoothstep(0.86, 0.05, length(center));
    vec3 color = mix(uColorA, uColorB, ribbon);
    color = mix(color, uColorC, depth * 0.26 + pointer * 0.22);

    float alpha = (ribbon * 0.34 + pointer * 0.22 + depth * 0.12);
    gl_FragColor = vec4(color, alpha);
  }
`

function LiquidEther({
  colors = ['#caff55', '#21b7c8', '#eef7ff'],
  className = '',
  autoSpeed = 0.35,
  pointerEase = 0.075,
}) {
  const containerRef = useRef(null)
  const pointerRef = useRef(new THREE.Vector2(0.35, 0.5))
  const targetPointerRef = useRef(new THREE.Vector2(0.35, 0.5))

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let frameId = 0
    let isVisible = false
    let renderer = null
    let scene = null
    let camera = null
    let mesh = null
    let uniforms = null
    const clock = new THREE.Clock()

    const resize = () => {
      if (!renderer) return
      const rect = container.getBoundingClientRect()
      renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false)
    }

    const movePointer = (event) => {
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetPointerRef.current.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height)
    }

    const render = () => {
      if (!renderer || !scene || !camera || !uniforms) return
      const elapsed = clock.getElapsedTime()
      const pointer = pointerRef.current
      const target = targetPointerRef.current
      target.x += Math.sin(elapsed * autoSpeed) * 0.0008
      target.y += Math.cos(elapsed * autoSpeed * 0.78) * 0.0007
      pointer.lerp(target, pointerEase)
      uniforms.uTime.value = elapsed
      uniforms.uPointer.value = pointer
      renderer.render(scene, camera)
      if (isVisible) frameId = window.requestAnimationFrame(render)
    }

    const stop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const dispose = () => {
      stop()
      mesh?.geometry.dispose()
      mesh?.material.dispose()
      renderer?.dispose()
      renderer?.domElement.remove()
      renderer = null
      scene = null
      camera = null
      mesh = null
      uniforms = null
    }

    const start = () => {
      if (!renderer) {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
        renderer.setClearColor(0x000000, 0)
        container.appendChild(renderer.domElement)

        scene = new THREE.Scene()
        camera = new THREE.Camera()
        uniforms = {
          uTime: { value: 0 },
          uPointer: { value: pointerRef.current },
          uColorA: { value: new THREE.Color(colors[0]) },
          uColorB: { value: new THREE.Color(colors[1]) },
          uColorC: { value: new THREE.Color(colors[2]) },
        }
        mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(2, 2),
          new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms,
            transparent: true,
            depthWrite: false,
          }),
        )
        scene.add(mesh)
        resize()
      }

      if (!frameId) frameId = window.requestAnimationFrame(render)
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (isVisible) start()
      else dispose()
    }, { rootMargin: '80px' })

    observer.observe(container)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', movePointer)

    return () => {
      isVisible = false
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', movePointer)
      dispose()
    }
  }, [autoSpeed, colors, pointerEase])

  return <div className={`liquid-ether ${className}`} ref={containerRef} aria-hidden="true" />
}

export default LiquidEther
