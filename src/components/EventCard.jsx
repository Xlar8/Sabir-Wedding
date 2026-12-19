import { Clock, MapPin, Navigation } from 'lucide-react'
import { Corner, Divider } from './Ornaments.jsx'
import Reveal from './Reveal.jsx'

function Row({ icon: Icon, children }) {
  return (
    <div className="flex items-center justify-center gap-3 text-ink/85">
      <Icon size={17} strokeWidth={1.3} className="shrink-0 text-gold-deep" aria-hidden="true" />
      <span className="font-serif text-xl">{children}</span>
    </div>
  )
}

export default function EventCard({ event }) {
  return (
    <Reveal className="relative mx-auto max-w-xl">
      <div className="relative border border-gold-deep/50 bg-ivory/70 px-6 py-12 text-center shadow-[0_30px_60px_-30px_rgba(15,61,51,.35)] sm:px-14 sm:py-16">
        <div className="pointer-events-none absolute inset-2 border border-gold/50" />
        <Corner className="absolute left-3 top-3" color="#7A5C22" />
        <Corner className="absolute right-3 top-3 -scale-x-100" color="#7A5C22" />
        <Corner className="absolute bottom-3 left-3 -scale-y-100" color="#7A5C22" />
        <Corner className="absolute bottom-3 right-3 -scale-100" color="#7A5C22" />

        <p lang="ar" dir="rtl" className="font-arabic text-3xl text-gold-deep">{event.arabic}</p>
        <h2 className="label mt-3 !text-[.9rem] !tracking-[.5em] text-emerald">{event.title}</h2>
        <Divider color="#7A5C22" className="my-6" />

        <p className="font-serif text-[2rem] leading-tight text-emerald sm:text-[2.4rem]">
          {event.weekday}, <span className="whitespace-nowrap">{event.dateLabel}</span>
        </p>
        <p className="mt-2 font-serif text-xl italic text-gold-deep">{event.hijri}</p>

        <div className="mt-6 space-y-3">
          {event.time && <Row icon={Clock}>{event.time}</Row>}
        </div>

        <Divider color="#7A5C22" className="my-7" />

        <p className="label text-gold-deep">Venue</p>
        <div className="mt-3 flex items-start justify-center gap-3">
          <MapPin size={19} strokeWidth={1.3} className="mt-1.5 shrink-0 text-gold-deep" aria-hidden="true" />
          <div>
            <p className="font-serif text-[1.7rem] font-medium leading-tight text-emerald">{event.venue}</p>
            <address className="mt-2 font-serif text-lg not-italic leading-relaxed text-ink/80">
              {event.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
        </div>

        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative mt-9 inline-flex items-center gap-3 bg-emerald px-8 py-4 text-[.78rem] uppercase tracking-[.28em] text-ivory transition-colors hover:bg-emerald-soft"
        >
          <span className="absolute inset-[3px] border border-gold/45" aria-hidden="true" />
          <Navigation size={16} strokeWidth={1.5} aria-hidden="true" />
          Get Directions
        </a>
      </div>
    </Reveal>
  )
}
