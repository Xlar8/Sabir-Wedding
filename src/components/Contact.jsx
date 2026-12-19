import { Phone } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { Divider } from './Ornaments.jsx'
import { CONTACTS } from '../config.js'

export default function Contact() {
  return (
    <section className="paper px-6 py-24 text-center sm:py-28" aria-labelledby="contact-h">
      <Reveal>
        <p id="contact-h" className="label text-gold-deep">For any assistance, please contact</p>
        <Divider color="#7A5C22" className="mt-6" />
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-2xl gap-6 sm:grid-cols-2">
        {CONTACTS.map((c, i) => (
          <Reveal key={c.tel} delay={0.1 * i}>
            <a
              href={`tel:${c.tel}`}
              className="group relative block border border-gold-deep/40 bg-ivory/60 px-6 py-8 transition-colors hover:bg-ivory"
              aria-label={`Call ${c.name} on ${c.display}`}
            >
              <span className="pointer-events-none absolute inset-1.5 border border-gold/40" aria-hidden="true" />
              <p className="font-serif text-[1.65rem] text-emerald">{c.name}</p>
              <p className="mt-2 flex items-center justify-center gap-2.5 font-serif text-2xl tabular-nums text-gold-deep">
                <Phone size={17} strokeWidth={1.4} aria-hidden="true" />
                {c.display}
              </p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
