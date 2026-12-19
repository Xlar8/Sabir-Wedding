import Reveal from './Reveal.jsx'
import ShareBar from './ShareBar.jsx'
import { PatternBg, archPath, Lantern, Divider } from './Ornaments.jsx'
import { COUPLE } from '../config.js'

export default function Closing({ shareUrl, shareText }) {
  return (
    <footer className="paper-dark relative overflow-hidden px-6 pb-16 pt-28 text-center text-ivory sm:pt-36">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(242,200,121,.18), rgba(10,42,35,0) 60%), linear-gradient(#0A2A23, #0F3D33 50%, #0A2A23)' }} />
      <PatternBg opacity={0.08} size={92} />
      <svg viewBox="0 0 300 560" className="absolute left-1/2 top-6 h-[560px] -translate-x-1/2 opacity-70" aria-hidden="true" fill="none">
        {[0, 1, 2].map((i) => (
          <path key={i} d={archPath(8 + i * 12, 8 + i * 12, 284 - i * 24, 552 - i * 12)} stroke="#C4A265" strokeWidth={i === 0 ? 1.2 : 0.6} opacity={0.7 - i * 0.2} />
        ))}
      </svg>
      <div className="sway absolute left-[6%] top-0 opacity-80 md:left-[16%]"><Lantern scale={0.7} /></div>
      <div className="sway absolute right-[6%] top-0 opacity-80 md:right-[16%]" style={{ animationDelay: '-3.5s' }}><Lantern scale={0.6} /></div>

      <div className="relative mx-auto max-w-xl">
        <Reveal>
          <p lang="ar" dir="rtl" className="font-arabic text-[1.7rem] leading-[2] text-gold-pale sm:text-4xl">
            بَارَكَ ٱللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="mx-auto mt-5 max-w-sm font-serif text-lg italic text-ivory/75">
            May Allah bless you both, shower His blessings upon you, and unite you in goodness.
          </p>
        </Reveal>
        <Reveal delay={0.1}><Divider className="my-10" /></Reveal>
        <Reveal delay={0.15}>
          <p className="font-serif text-[1.7rem] font-light leading-snug sm:text-3xl">
            Your presence and blessings will make our celebration even more special.
          </p>
          <p className="label mt-8 text-gold">With gratitude</p>
          <p className="gold-text mt-4 font-serif text-4xl italic sm:text-5xl">
            {COUPLE.groom} &amp; {COUPLE.bride}
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-16">
          <p className="label mb-5 text-gold/90">Share this invitation</p>
          <ShareBar url={shareUrl} text={shareText} />
        </Reveal>
      </div>
    </footer>
  )
}
