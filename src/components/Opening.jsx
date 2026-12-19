import { useState } from 'react'
import { motion } from 'framer-motion'
import { archPath, PatternBg } from './Ornaments.jsx'

export const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'

/* Shared arch frame used by both the opening screen and the landing page */
export function ArchFrame({ children }) {
  return (
    <div className="relative mx-auto w-[min(82vw,340px)] sm:w-[360px]" style={{ aspectRatio: '300 / 400' }}>
      <svg viewBox="0 0 300 420" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
        <path d={archPath(10, 10, 280, 400, true)} fill="rgba(255,250,236,.55)" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={archPath(10 + i * 7, 10 + i * 7, 280 - i * 14, 400 - i * 7)} stroke="#B8975A" strokeWidth={i === 0 ? 1.6 : 0.8} opacity={1 - i * 0.25} />
        ))}
        <g stroke="#B8975A" strokeWidth=".8" opacity=".7">
          <path d="M150 34 l6 6 -6 6 -6 -6 Z" />
          <path d="M40 410 h220" />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pt-20 pb-6 text-center">{children}</div>
    </div>
  )
}

export default function Opening({ onOpen }) {
  const [opening, setOpening] = useState(false)
  const [gone, setGone] = useState(false)
  if (gone) return null

  const handle = () => {
    if (opening) return
    setOpening(true)
    onOpen?.()
  }
  const ease = [0.7, 0, 0.2, 1]

  return (
    <div className="fixed inset-x-0 top-0 z-[60] overflow-hidden" style={{ height: '100dvh' }} role="dialog" aria-label="Wedding invitation cover">
      {/* two door-like halves of the invitation cover */}
      {['left', 'right'].map((side) => (
        <motion.div
          key={side}
          className="paper absolute top-0 bottom-0 w-1/2 overflow-hidden"
          style={{ [side]: 0, boxShadow: opening ? (side === 'left' ? 'inset -1px 0 0 rgba(184,151,90,.6)' : 'inset 1px 0 0 rgba(184,151,90,.6)') : 'none' }}
          initial={{ x: 0 }}
          animate={{ x: opening ? (side === 'left' ? '-101%' : '101%') : 0 }}
          transition={{ duration: 1.7, ease, delay: opening ? 0.55 : 0 }}
          onAnimationComplete={() => opening && side === 'left' && setGone(true)}
        >
          <div className="absolute top-0 h-full w-[200vw]" style={{ [side]: side === 'left' ? 0 : 'auto', right: side === 'right' ? 0 : 'auto' }}>
            <PatternBg opacity={0.16} size={84} color="#8A6B2F" />
          </div>
          <div className="absolute inset-3 border border-gold/50" style={{ [side === 'left' ? 'borderRight' : 'borderLeft']: 'none' }} />
        </motion.div>
      ))}

      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-4"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={opening ? { opacity: 0, scale: 1.12 } : { opacity: 1, scale: 1 }}
        transition={{ duration: opening ? 0.9 : 1.6, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <ArchFrame>
          <motion.p
            lang="ar"
            dir="rtl"
            className="font-arabic text-[1.65rem] leading-[1.9] text-emerald sm:text-[1.9rem]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.4 }}
          >
            {BISMILLAH}
          </motion.p>
          <motion.span
            className="label mt-5 text-gold-deep"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1.4 }}
          >
            Wedding Invitation
          </motion.span>
        </ArchFrame>
        <motion.button
          type="button"
          onClick={handle}
          className="group relative border border-gold-deep/70 bg-emerald px-9 py-3.5 font-sans text-[.78rem] uppercase tracking-[.3em] text-ivory shadow-lg shadow-emerald/20 transition-colors hover:bg-emerald-soft"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
        >
          <span className="absolute inset-[3px] border border-gold/40" aria-hidden="true" />
          Open Invitation
        </motion.button>
      </motion.div>
    </div>
  )
}
