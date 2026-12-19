import Reveal from './Reveal.jsx'
import Scene from './Scenes.jsx'
import { Divider } from './Ornaments.jsx'
import { GALLERY } from '../config.js'

export default function Gallery() {
  return (
    <section className="paper px-5 pb-24 pt-8 sm:px-8 sm:pb-32" aria-labelledby="gallery-h">
      <Reveal className="text-center">
        <p id="gallery-h" className="label text-gold-deep">Details of the day</p>
        <h2 className="mt-4 font-serif text-4xl font-light italic text-emerald sm:text-5xl">Arches, lanterns &amp; light</h2>
        <Divider color="#7A5C22" className="mt-6" />
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {GALLERY.map((g, i) => (
          <Reveal key={g.caption} delay={(i % 3) * 0.08} className={i % 3 === 1 ? 'md:mt-10' : ''}>
            <figure className="group relative overflow-hidden border border-gold-deep/40 bg-emerald">
              <div className="aspect-[4/5] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]">
                {g.image ? <img src={g.image} alt={g.caption} loading="lazy" decoding="async" className="h-full w-full object-cover" /> : <Scene kind={g.kind} />}
              </div>
              <div className="pointer-events-none absolute inset-1.5 border border-gold/50" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-deep/90 to-transparent px-3 pb-3 pt-10 text-center font-serif text-lg italic text-ivory">
                {g.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
