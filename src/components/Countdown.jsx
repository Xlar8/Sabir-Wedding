import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

export default function Countdown({ target, end, label }) {
  const t0 = new Date(target).getTime() // ISO strings carry +05:30 so the instant is exact in IST
  const t1 = new Date(end).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const diff = t0 - now
  if (diff <= 0) {
    return (
      <p className="text-center font-serif text-2xl italic text-emerald">
        {now < t1 ? 'Today is the day, Alhamdulillah.' : 'Alhamdulillah. Thank you for your prayers and blessings.'}
      </p>
    )
  }
  const s = Math.floor(diff / 1000)
  const units = [
    ['Days', Math.floor(s / 86400)],
    ['Hours', Math.floor((s % 86400) / 3600)],
    ['Minutes', Math.floor((s % 3600) / 60)],
    ['Seconds', s % 60],
  ]
  return (
    <div role="timer" aria-label={`Countdown to ${label}`}>
      <div className="mx-auto flex max-w-md items-start justify-center divide-x divide-gold/50">
        {units.map(([name, val]) => (
          <div key={name} className="flex-1 px-2 text-center sm:px-4">
            <div className="font-serif text-[2.4rem] font-light leading-none tabular-nums text-emerald sm:text-5xl">{pad(val)}</div>
            <div className="label mt-2 !text-[.6rem] text-gold-deep sm:!text-[.66rem]">{name}</div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center font-serif text-lg italic text-ink/70">until {label}</p>
    </div>
  )
}
