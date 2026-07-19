import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './SideRays.css'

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
  uniform vec2 uResolution;
  uniform vec3 uRayColor1;
  uniform vec3 uRayColor2;
  uniform float uSpeed;
  uniform float uIntensity;
  uniform float uSpread;
  uniform float uTilt;
  uniform float uSaturation;
  uniform float uBlend;
  uniform float uFalloff;
  uniform float uOpacity;
  uniform vec2 uFlip;
  varying vec2 vUv;

  float rayStrength(vec2 raySource, vec2 rayDirection, vec2 coord, float seedA, float seedB, float speed) {
    vec2 sourceToCoord = coord - raySource;
    float distanceFade = clamp((uResolution.x - length(sourceToCoord)) / uResolution.x, 0.35, 1.0);
    float cosAngle = dot(normalize(sourceToCoord), rayDirection);
    float pulse =
      (0.45 + 0.15 * sin(cosAngle * seedA + uTime * speed)) +
      (0.3 + 0.2 * cos(-cosAngle * seedB + uTime * speed));
    return clamp(pulse, 0.0, 1.0) * distanceFade;
  }

  void main() {
    vec2 fragCoord = gl_FragCoord.xy;
    if (uFlip.x > 0.5) fragCoord.x = uResolution.x - fragCoord.x;
    if (uFlip.y > 0.5) fragCoord.y = uResolution.y - fragCoord.y;

    vec2 coord = vec2(fragCoord.x, uResolution.y - fragCoord.y);
    vec2 rayPos = vec2(uResolution.x * 1.08, -0.46 * uResolution.y);

    float tiltRad = radians(uTilt);
    float cs = cos(tiltRad);
    float sn = sin(tiltRad);
    vec2 rel = coord - rayPos;
    vec2 tiltedCoord = vec2(rel.x * cs - rel.y * sn, rel.x * sn + rel.y * cs) + rayPos;

    float halfSpread = uSpread * 0.275;
    vec2 rayRefDir1 = normalize(vec2(cos(0.785398 + halfSpread), sin(0.785398 + halfSpread)));
    vec2 rayRefDir2 = normalize(vec2(cos(0.785398 - halfSpread), sin(0.785398 - halfSpread)));

    vec4 rays1 = vec4(uRayColor1, 1.0) * rayStrength(rayPos, rayRefDir1, tiltedCoord, 36.2214, 21.11349, uSpeed);
    vec4 rays2 = vec4(uRayColor2, 1.0) * rayStrength(rayPos, rayRefDir2, tiltedCoord, 22.3991, 18.0234, uSpeed * 0.24);
    vec4 color = rays1 * (1.0 - uBlend) * 0.9 + rays2 * uBlend * 0.9;

    float distanceToLight = length(fragCoord.xy - vec2(rayPos.x, uResolution.y - rayPos.y)) / uResolution.y;
    float brightness = uIntensity * 0.4 / pow(max(distanceToLight, 0.001), uFalloff);
    color.rgb *= brightness;

    float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    color.rgb = mix(vec3(gray), color.rgb, uSaturation);
    color.a = max(color.r, max(color.g, color.b)) * uOpacity;

    gl_FragColor = color;
  }
`

function originToFlip(origin) {
  switch (origin) {
    case 'top-left':
      return new THREE.Vector2(1, 0)
    case 'bottom-right':
      return new THREE.Vector2(0, 1)
    case 'bottom-left':
      return new THREE.Vector2(1, 1)
    default:
      return new THREE.Vector2(0, 0)
  }
}

function SideRays({
  className = '',
  speed = 1.8,
  rayColor1 = '#caff55',
  rayColor2 = '#1fa2b6',
  intensity = 1.45,
  spread = 1.7,
  origin = 'top-right',
  tilt = -8,
  saturation = 1.2,
  blend = 0.66,
  falloff = 1.85,
  opacity = 0.86,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let renderer = null
    let frameId = 0
    let observer = null
    let resizeObserver = null
    let scene = null
    let mesh = null
    let uniforms = null
    const clock = new THREE.Clock()

    const resize = () => {
      if (!renderer || !uniforms) return
      const rect = container.getBoundingClientRect()
      const width = Math.max(1, rect.width)
      const height = Math.max(1, rect.height)
      renderer.setSize(width, height, false)
      uniforms.uResolution.value.set(width * renderer.getPixelRatio(), height * renderer.getPixelRatio())
    }

    const stop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const dispose = () => {
      stop()
      resizeObserver?.disconnect()
      resizeObserver = null
      if (mesh) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
      renderer?.dispose()
      renderer?.domElement.remove()
      renderer = null
      scene = null
      mesh = null
      uniforms = null
    }

    const render = () => {
      if (!renderer || !scene || !mesh || !uniforms) return
      uniforms.uTime.value = clock.getElapsedTime()
      renderer.render(scene, new THREE.Camera())
      frameId = window.requestAnimationFrame(render)
    }

    const start = () => {
      if (!renderer) {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4))
        renderer.setClearColor(0x000000, 0)
        container.appendChild(renderer.domElement)

        scene = new THREE.Scene()
        uniforms = {
          uTime: { value: 0 },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uRayColor1: { value: new THREE.Color(rayColor1) },
          uRayColor2: { value: new THREE.Color(rayColor2) },
          uSpeed: { value: speed },
          uIntensity: { value: intensity },
          uSpread: { value: spread },
          uTilt: { value: tilt },
          uSaturation: { value: saturation },
          uBlend: { value: blend },
          uFalloff: { value: falloff },
          uOpacity: { value: opacity },
          uFlip: { value: originToFlip(origin) },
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
        resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(container)
        resize()
      }

      if (!frameId) frameId = window.requestAnimationFrame(render)
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
        else dispose()
      },
      { rootMargin: '160px' },
    )
    observer.observe(container)

    return () => {
      observer?.disconnect()
      dispose()
    }
  }, [blend, falloff, intensity, opacity, origin, rayColor1, rayColor2, saturation, speed, spread, tilt])

  return <div className={`side-rays ${className}`} ref={containerRef} aria-hidden="true" />
}

export default SideRays
