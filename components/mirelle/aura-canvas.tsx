"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

/** Global WebGL particle aura — z-0 forest field */
export function AuraCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const w = mount.clientWidth || window.innerWidth
    const h = mount.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100)
    camera.position.z = 28

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    renderer.domElement.className = "auraCanvas absolute inset-0 h-full w-full"
    mount.appendChild(renderer.domElement)

    const count = reduce ? 400 : 1400
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
      speeds[i] = 0.15 + Math.random() * 0.45
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({
      color: 0xc8e6a0,
      size: 0.07,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let frame = 0
    let raf = 0
    const animate = () => {
      frame += 0.008
      const pos = geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < count; i++) {
        const iy = i * 3 + 1
        pos.array[iy] += Math.sin(frame * speeds[i]! + i) * 0.004
      }
      pos.needsUpdate = true
      points.rotation.y = frame * 0.03
      points.rotation.x = Math.sin(frame * 0.2) * 0.05
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    if (!reduce) animate()
    else renderer.render(scene, camera)

    const onResize = () => {
      const nw = mount.clientWidth || window.innerWidth
      const nh = mount.clientHeight || window.innerHeight
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }
    window.addEventListener("resize", onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  )
}
