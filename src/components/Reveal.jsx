import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.95, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </M>
  )
}
