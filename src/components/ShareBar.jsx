import { useState } from 'react'
import { Check, Link2, MessageCircle, Share2 } from 'lucide-react'

const btn =
  'relative inline-flex items-center justify-center gap-2.5 border border-gold/60 px-5 py-3 text-[.72rem] uppercase tracking-[.22em] text-ivory transition-colors hover:bg-ivory/10'

export default function ShareBar({ url, text }) {
  const [copied, setCopied] = useState(false)
  const canShare = typeof navigator !== 'undefined' && !!navigator.share

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const t = document.createElement('textarea')
      t.value = url
      t.style.position = 'fixed'
      t.style.opacity = '0'
      document.body.appendChild(t)
      t.select()
      try { document.execCommand('copy') } catch { /* ignore */ }
      document.body.removeChild(t)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }
  const share = async () => {
    try {
      await navigator.share({ title: 'Sabir Khan & Tayyaba · Wedding Invitation', text, url })
    } catch (e) {
      if (e?.name !== 'AbortError') copy()
    }
  }
  const wa = `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a className={btn} href={wa} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={16} strokeWidth={1.4} aria-hidden="true" /> WhatsApp
      </a>
      <button type="button" className={btn} onClick={copy} aria-live="polite">
        {copied ? <Check size={16} strokeWidth={1.6} aria-hidden="true" /> : <Link2 size={16} strokeWidth={1.4} aria-hidden="true" />}
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      {canShare && (
        <button type="button" className={btn} onClick={share}>
          <Share2 size={16} strokeWidth={1.4} aria-hidden="true" /> Share
        </button>
      )}
    </div>
  )
}
