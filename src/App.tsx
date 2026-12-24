import { useEffect, useState } from 'react'
import Stage from './components/Stage'
import { LEAVES } from './data'

export default function App() {
  const [index, setIndex] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    document.title = `${LEAVES[index].label} — SÉVER, Issue 01`
  }, [index])

  return (
    <div id="stage">
      <div className="grain" aria-hidden="true" />
      <Stage
        index={index}
        reduced={reduced}
        onAdvance={() => setIndex((i) => (i + 1) % LEAVES.length)}
        onJump={(i) => setIndex(i)}
      />
    </div>
  )
}
