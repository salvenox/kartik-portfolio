import { useEffect, useState } from 'react'

export default function Hero({ active }: { active: boolean }) {
  const [progress, setProgress] = useState(0)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!active) return
    if (reduced) { setProgress(1); return }
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400)
      setProgress(p)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, reduced])


  return (
    <div className="h-screen w-full relative overflow-hidden flex items-center px-6 md:px-16">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <svg viewBox="0 0 1200 800" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 18 }).map((_, i) => {
            const y = 60 + i * 40
            const amp = 120 + (i % 3) * 30
            return (
              <path key={i}
                d={`M0 ${y} Q300 ${y - amp} 600 ${y} T1200 ${y}`}
                fill="none" stroke="#f5f1ea" strokeWidth="2"
                style={{ transform: `translateX(${(1 - progress) * -200}px)`, opacity: 0.3 + (i % 4) * 0.15 }} />
            )
          })}
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full max-w-6xl mx-auto">
        <div style={{ opacity: progress, transform: `translateY(${(1 - progress) * 40}px)` }}>
          <p className="uppercase tracking-[0.3em] text-sm mb-4">Portfolio</p>
          <h1 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tight">
            Kartik<br />Yadav
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-md opacity-90">
            First-year B.Tech CSE · AI &amp; ML · Newton School of Technology
          </p>
        </div>
        <div className="flex justify-center md:justify-end" style={{ opacity: progress, transform: `scale(${0.9 + progress * 0.1})` }}>
          <div className="w-56 h-56 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-[#f5f1ea] shadow-2xl">
            <img src="/images/profile-cutout.png" alt="Kartik Yadav" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>
    </div>
  )
}
