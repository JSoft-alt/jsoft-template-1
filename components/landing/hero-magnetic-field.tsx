"use client"

import { useEffect, useRef } from "react"

/**
 * Signature JSoft magnetic-field / iron-filings layer.
 * Pointer-reactive contours + cyan–violet bloom. pointer-events: none.
 */
export function HeroMagneticField() {
  const fieldRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const field = fieldRef.current
    const host = field?.parentElement
    if (!field || !host) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const setIdle = () => {
      field.style.setProperty("--field-opacity", "0")
    }

    const onMove = (event: PointerEvent) => {
      if (reduceMotion.matches) {
        setIdle()
        return
      }
      const bounds = host.getBoundingClientRect()
      if (bounds.width === 0 || bounds.height === 0) return
      const x = ((event.clientX - bounds.left) / bounds.width) * 100
      const y = ((event.clientY - bounds.top) / bounds.height) * 100
      field.style.setProperty("--field-x", `${x.toFixed(2)}%`)
      field.style.setProperty("--field-y", `${y.toFixed(2)}%`)
      field.style.setProperty("--field-opacity", "1")
    }

    field.style.setProperty("--field-x", "50%")
    field.style.setProperty("--field-y", "42%")
    setIdle()

    host.addEventListener("pointermove", onMove, { passive: true })
    host.addEventListener("pointerleave", setIdle)
    host.addEventListener("pointercancel", setIdle)

    const onReduceChange = () => {
      if (reduceMotion.matches) setIdle()
    }
    reduceMotion.addEventListener("change", onReduceChange)

    return () => {
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", setIdle)
      host.removeEventListener("pointercancel", setIdle)
      reduceMotion.removeEventListener("change", onReduceChange)
    }
  }, [])

  return (
    <div
      ref={fieldRef}
      aria-hidden="true"
      className="hero-magnetic-field pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div className="hero-magnetic-field__bloom" />
      <div className="hero-magnetic-field__contours" />
      <div className="hero-magnetic-field__filings" />
    </div>
  )
}
