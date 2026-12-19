import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { archPath, PatternBg, Lantern } from './Ornaments.jsx'
import { COUPLE } from '../config.js'

export default function Hero({ started }) {
  const { scrollY } = useScroll()
  const archY = useTransform(scrollY, [0, 700], [0, 90])
  const textY = useTransform(scrollY, [0, 700], [0, -40])
  const ease = [0.22, 0.61, 0.36, 1]
  const d = (n) => n

  return (
    <header className="paper-dark relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center text-ivory">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 42%, rgba(242,200,121,.20) 0%, rgba(10,42,35,0) 62%), linear-gradient(#0A2A23cc, #0F3D33 60%, #0A2A23)' }} />
      <PatternBg opacity={0.1} size={92} />

      <motion.svg style={{ y: archY }} viewBox="0 0 300 560" className="absolute left-1/2 top-[6%] h-[88%] max-w-none -translate-x-1/2 opacity-70 sm:opacity-100" aria-hidden="true" fill="none">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={archPath(8 + i * 10, 8 + i * 10, 284 - i * 20, 552 - i * 10)} stroke="#C4A265" strokeWidth={i === 0 ? 1.4 : 0.7} opacity={0.5 - i * 0.1} />
        ))}
      </motion.svg>

      <div className="sway absolute left-[3%] top-0 hidden opacity-90 sm:block md:left-[10%]"><Lantern scale={0.9} /></div>
      <div className="sway absolute right-[3%] top-0 hidden opacity-90 sm:block md:right-[10%]" style={{ animationDelay: '-3s' }}><Lantern scale={0.75} /></div>

      <motion.div style={{ y: textY }} className="relative z-10 flex flex-col items-center">
        <motion.p className="label text-gold" initial={{ opacity: 0, y: 14 }} animate={started ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1.4, ease, delay: d(0.5) }}>
          Together with their families
        </motion.p>
        <h1 className="mt-8 flex flex-col items-center font-serif font-light uppercase leading-[0.95] text-ivory" aria-label={`${COUPLE.groom} and ${COUPLE.bride}`}>
          <motion.span className="text-[clamp(2.7rem,12.5vw,6.8rem)] tracking-[.08em]" initial={{ opacity: 0, y: 28, letterSpacing: '.3em' }} animate={started ? { opacity: 1, y: 0, letterSpacing: '.08em' } : undefined} transition={{ duration: 2, ease, delay: d(0.8) }}>
            {COUPLE.groom}
          </motion.span>
          <motion.span className="gold-text my-2 font-serif text-[clamp(1.8rem,6vw,3.2rem)] italic normal-case" initial={{ opacity: 0, scale: 0.8 }} animate={started ? { opacity: 1, scale: 1 } : undefined} transition={{ duration: 1.6, ease, delay: d(1.4) }}>
            &amp;
          </motion.span>
          <motion.span className="text-[clamp(2.7rem,12.5vw,6.8rem)] tracking-[.08em]" initial={{ opacity: 0, y: 28, letterSpacing: '.3em' }} animate={started ? { opacity: 1, y: 0, letterSpacing: '.08em' } : undefined} transition={{ duration: 2, ease, delay: d(1.7) }}>
            {COUPLE.bride}
          </motion.span>
        </h1>
        <motion.p className="mt-10 max-w-md font-serif text-[1.25rem] italic leading-relaxed text-ivory/85 sm:text-[1.4rem]" initial={{ opacity: 0 }} animate={started ? { opacity: 1 } : undefined} transition={{ duration: 1.8, delay: d(2.4) }}>
          With the blessings of Allah and the love of our families, we joyfully invite you to celebrate the beginning of a beautiful new journey.
        </motion.p>
      </motion.div>

      <motion.a href="#details" aria-label="Scroll to details" className="absolute bottom-7 z-10 text-gold" initial={{ opacity: 0 }} animate={started ? { opacity: 1, y: [0, 7, 0] } : undefined} transition={{ opacity: { delay: d(3.2), duration: 1 }, y: { repeat: Infinity, duration: 2.6, delay: d(3.2) } }}>
        <ChevronDown strokeWidth={1.2} size={30} />
      </motion.a>
    </header>
  )
}
