import { PatternBg, Divider } from './Ornaments.jsx'
import Reveal from './Reveal.jsx'
import { FAMILY } from '../config.js'

export default function Family() {
  return (
    <section className="paper-dark relative overflow-hidden px-6 py-24 text-center text-ivory sm:py-32" aria-labelledby="family-h">
      <PatternBg opacity={0.08} size={92} />
      <div className="relative mx-auto max-w-2xl">
        <Reveal>
          <p id="family-h" className="label text-gold">With the blessings and best wishes of</p>
          <div className="mt-8 space-y-1 font-serif text-[2rem] font-light leading-tight sm:text-5xl">
            <p>{FAMILY.blessingsOf[0]}</p>
            <p className="gold-text text-3xl italic">&amp;</p>
            <p>{FAMILY.blessingsOf[1]}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}><Divider className="my-12" /></Reveal>
        <Reveal delay={0.15}>
          <p className="label text-gold">With warm invitations from</p>
          <ul className="mt-8 space-y-3.5 font-serif text-2xl text-ivory/95 sm:text-[1.75rem]">
            {FAMILY.invitedBy.map((n, i) => (
              <li key={n} className={i === FAMILY.invitedBy.length - 1 ? 'pt-3 italic text-gold-pale' : ''}>{n}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
