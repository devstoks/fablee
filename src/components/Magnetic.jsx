import { motion, useMotionValue, useSpring } from 'motion/react'
import { isFinePointer, prefersReduced } from '../lib/gsap'

// Botão/link magnético com mola (Motion). No toque, vira um link normal com feedback de toque.
export default function Magnetic({ as = 'a', strength = 0.3, className = '', children, ...props }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 })
  const Comp = as === 'button' ? motion.button : motion.a
  const active = typeof window !== 'undefined' && isFinePointer() && !prefersReduced()

  return (
    <Comp
      {...props}
      className={className}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => {
        if (!active) return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength * 1.3)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </Comp>
  )
}
