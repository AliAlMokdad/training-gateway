import { useEffect } from 'react'
import { LandingPage } from './components/LandingPage'

export function App() {
  // Enables the scroll-reveal system: the CSS only hides .reveal blocks while
  // `.js` is present, so without JS the page renders fully visible.
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js')
    return () => root.classList.remove('js')
  }, [])

  return <LandingPage />
}
