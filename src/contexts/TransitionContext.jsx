import { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TransitionOverlay from '../components/TransitionOverlay'

const TransitionContext = createContext(null)

export function usePageTransition() {
  return useContext(TransitionContext)
}

export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const [active, setActive] = useState(false)

  const transitionTo = (path) => {
    if (active) return
    setActive(true)
    // Navigate behind the overlay near end of plane animation
    setTimeout(() => {
      navigate(path)
      window.scrollTo(0, 0)
    }, 900)
    // Fade overlay out after navigation settles
    setTimeout(() => {
      setActive(false)
    }, 1400)
  }

  return (
    <TransitionContext.Provider value={{ transitionTo }}>
      {children}
      <TransitionOverlay active={active} />
    </TransitionContext.Provider>
  )
}
