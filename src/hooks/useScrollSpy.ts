'use client'

import { useState, useEffect } from 'react'

export function useScrollSpy(ids: string[], offset = 100) {
  const [activeSection, setActiveSection] = useState(ids[0])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset

      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(ids[i])
          return
        }
      }
      setActiveSection(ids[0])
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ids, offset])

  return activeSection
}
