import { useCallback } from 'react'

export function useSmoothScroll() {
  const scrollTo = useCallback((target: string | number) => {
    if (typeof target === 'string') {
      const element = document.querySelector(target)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' })
    }
  }, [])

  return { scrollTo }
}