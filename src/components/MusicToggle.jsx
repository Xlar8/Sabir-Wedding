import { Volume2, VolumeX } from 'lucide-react'

export default function MusicToggle({ playing, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-emerald-deep/70 text-gold-pale backdrop-blur transition-colors hover:bg-emerald-deep"
      style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
    >
      {playing ? <Volume2 size={18} strokeWidth={1.4} /> : <VolumeX size={18} strokeWidth={1.4} />}
    </button>
  )
}
