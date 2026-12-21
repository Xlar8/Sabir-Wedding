import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Opening from './components/Opening.jsx'
import Landing from './components/Landing.jsx'
import Hero from './components/Hero.jsx'
import Countdown from './components/Countdown.jsx'
import EventCard from './components/EventCard.jsx'
import Family from './components/Family.jsx'
import Contact from './components/Contact.jsx'
import Closing from './components/Closing.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import Reveal from './components/Reveal.jsx'
import { Divider } from './components/Ornaments.jsx'
import { EVENTS, MUSIC } from './config.js'

/* ?invite=nikah | ?invite=walima  (anything else → landing page) */
function readInvite() {
  const v = new URLSearchParams(window.location.search).get('invite')?.trim().toLowerCase()
  return v && Object.prototype.hasOwnProperty.call(EVENTS, v) ? v : null
}

export default function App() {
  const invite = useMemo(readInvite, [])
  const event = invite ? EVENTS[invite] : null

  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [audioOk, setAudioOk] = useState(true)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!event) return
    document.body.style.overflow = started ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [started, event])

  const startMusic = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    a.volume = MUSIC.volume
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }, [])

  const toggleMusic = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) startMusic()
    else { a.pause(); setPlaying(false) }
  }

  const onOpen = () => {
    setStarted(true)
    startMusic() // triggered by the visitor's tap, so autoplay rules are respected
  }

  if (!event) return <Landing />

  const shareUrl = `${window.location.origin}${window.location.pathname}?invite=${invite}`

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audioRef} src={MUSIC.src} loop preload="none" onError={() => setAudioOk(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      {started && audioOk && <MusicToggle playing={playing} onToggle={toggleMusic} />}
      <Opening onOpen={onOpen} />

      <main>
        <Hero started={started} />

        <section id="details" className="paper relative px-6 py-24 text-center sm:py-32" aria-labelledby="invite-h">
          <Reveal className="mx-auto max-w-2xl">
            <p lang="ar" dir="rtl" className="font-arabic text-2xl text-gold-deep">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <h2 id="invite-h" className="mx-auto mt-6 max-w-xl font-serif text-[1.55rem] font-light leading-[1.5] text-ink/90 sm:text-[1.9rem]">
              {event.intro}
            </h2>
            <p className="mt-5 font-serif text-4xl italic text-emerald sm:text-5xl">Sabir Khan &amp; Tayyaba</p>
            <Divider color="#7A5C22" className="mt-8" />
          </Reveal>

          <div className="mx-auto mt-16 max-w-xl">
            <Reveal>
              <Countdown target={event.countdownTarget} end={event.countdownEnd} label={`${event.dateLabel}`} />
            </Reveal>
          </div>

          <div className="mt-20 space-y-16 sm:space-y-20">
            {event.show.map((k) => (
              <EventCard key={k} event={EVENTS[k]} />
            ))}
          </div>
        </section>

        <Family />
        <Contact />
        <Closing shareUrl={shareUrl} shareText={event.shareText} />
      </main>
    </MotionConfig>
  )
}
