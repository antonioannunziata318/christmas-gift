import { useCallback, useEffect, useRef, useState } from 'react'
import { GiftBox } from './components/GiftBox'
import { Ground } from './components/Ground'
import { PhotoFrame } from './components/PhotoFrame'
import { Sky } from './components/Sky'
import { Snow } from './components/Snow'
import { StringLights } from './components/StringLights'

export type Phase = 'closed' | 'opening' | 'revealed'

/** Safety net in case `animationend` never fires (e.g. tab in background). */
const OPENING_TIMEOUT_MS = 1800
const OPENING_TIMEOUT_REDUCED_MS = 700

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('closed')
  const revealRef = useRef<HTMLElement>(null)

  const open = useCallback(() => {
    setPhase((current) => (current === 'closed' ? 'opening' : current))
  }, [])

  const finishOpening = useCallback(() => {
    setPhase((current) => (current === 'opening' ? 'revealed' : current))
  }, [])

  useEffect(() => {
    if (phase !== 'opening') return
    const timeout = prefersReducedMotion() ? OPENING_TIMEOUT_REDUCED_MS : OPENING_TIMEOUT_MS
    const id = window.setTimeout(finishOpening, timeout)
    return () => window.clearTimeout(id)
  }, [phase, finishOpening])

  useEffect(() => {
    if (phase === 'revealed') revealRef.current?.focus()
  }, [phase])

  return (
    <div className="stage">
      <Sky />
      <Snow />
      <Ground />

      {phase !== 'revealed' && (
        <main className="gift-scene">
          <GiftBox opening={phase === 'opening'} onOpen={open} onOpened={finishOpening} />
        </main>
      )}

      {phase === 'revealed' && (
        <main className="reveal" ref={revealRef} tabIndex={-1} aria-label="Il tuo regalo">
          <header className="reveal__header">
            <h1 className="title" lang="en">
              Merry Christmas
            </h1>
            <StringLights />
          </header>
          <div className="reveal__photo">
            <PhotoFrame />
          </div>
          <div className="reveal__footer" aria-hidden="true" />
        </main>
      )}
    </div>
  )
}
