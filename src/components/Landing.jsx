import { motion } from 'framer-motion'
import { ArchFrame, BISMILLAH } from './Opening.jsx'
import { PatternBg, Divider } from './Ornaments.jsx'
import { COUPLE } from '../config.js'

export default function Landing() {
  return (
    <main className="paper relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-14 text-center">
      <PatternBg opacity={0.12} size={84} color="#8A6B2F" />
      <motion.div className="relative z-10" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4 }}>
        <ArchFrame>
          <p lang="ar" dir="rtl" className="font-arabic text-[1.65rem] leading-[1.9] text-emerald sm:text-[1.9rem]">{BISMILLAH}</p>
          <span className="label mt-5 text-gold-deep">Wedding Invitation</span>
        </ArchFrame>
        <h1 className="mt-9 font-serif text-4xl font-light tracking-wide text-emerald sm:text-5xl">
          {COUPLE.groom} <span className="italic text-gold-deep">&amp;</span> {COUPLE.bride}
        </h1>
        <Divider color="#8A6B2F" className="mt-5" />
        <p className="mx-auto mt-5 max-w-md font-serif text-xl leading-relaxed text-ink/85">
          This is a personal wedding invitation. Please open the invitation link shared with you by the family to view your details.
        </p>
      </motion.div>
    </main>
  )
}
