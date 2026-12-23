import { useCallback, useEffect, useRef, useState } from 'react'
import Hero from './components/Hero'

const SECTIONS = ['home', 'about', 'skills', 'projects', 'opensource', 'contact'] as const

export default function App() {
  const [index, setIndex] = useState(0)
  const lock = useRef(false)

  const goTo = useCallback((i: number) => {
    if (i < 0 || i >= SECTIONS.length) return
    if (lock.current) return
    lock.current = true
    setIndex(i)
    window.setTimeout(() => { lock.current = false }, 900)
  }, [])

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 8) return
      e.preventDefault()
      if (e.deltaY > 0) { goTo(index + 1) } else { goTo(index - 1) }
    }
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); goTo(index + 1) }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(index - 1) }
      if (e.key === 'Home') { e.preventDefault(); goTo(0) }
      if (e.key === 'End') { e.preventDefault(); goTo(SECTIONS.length - 1) }
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('wheel', onWheel); window.removeEventListener('keydown', onKey) }
  }, [index, goTo])

  const touchX = useRef<number | null>(null)
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = touchX.current - e.changedTouches[0].clientX
    if (Math.abs(dx) > 50) { if (dx > 0) { goTo(index + 1) } else { goTo(index - 1) } }
    touchX.current = null
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#e63946] text-[#f5f1ea] relative" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="fixed left-6 bottom-6 z-50 flex gap-3">
        <button onClick={() => goTo(index - 1)} disabled={index === 0} className="border border-[#f5f1ea] px-4 py-2 disabled:opacity-30">Prev</button>
        <button onClick={() => goTo(index + 1)} disabled={index === SECTIONS.length - 1} className="border border-[#f5f1ea] px-4 py-2 disabled:opacity-30">Next</button>
      </div>
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {SECTIONS.map((s, i) => (
          <button key={s} onClick={() => goTo(i)} aria-label={s}
            className={`w-3 h-3 rounded-full border border-[#f5f1ea] transition-all ${i === index ? 'bg-[#f5f1ea] scale-125' : 'bg-transparent'}`} />
        ))}
      </nav>

      <div className="h-full flex transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" style={{ transform: `translateX(-${index * 100}vw)` }}>
        <section className="h-screen w-screen flex-shrink-0"><Hero active={index === 0} /></section>

        <section className="h-screen w-screen flex-shrink-0 flex items-center px-6 md:px-16">
          <div className="max-w-5xl mx-auto w-full">
            <p className="uppercase tracking-[0.3em] text-sm mb-4 opacity-70">02 — About</p>
            <h2 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.85] mb-8">Beyond<br />the Code.</h2>
            <div className="grid md:grid-cols-2 gap-10 mt-6">
              <p className="text-lg md:text-xl leading-relaxed opacity-95">
                I'm Kartik Yadav, a first-year B.Tech Computer Science student specialising in Artificial Intelligence and Machine Learning at Newton School of Technology.
              </p>
              <p className="text-lg md:text-xl leading-relaxed opacity-95">
                I'm interested in software development, problem-solving, open-source contributions and building practical projects.
              </p>
            </div>
            <div className="mt-10">
              <p className="uppercase tracking-[0.25em] text-sm mb-4 opacity-70">What I'm Exploring</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-lg md:text-xl">
                {['Python programming','Git and GitHub','Open-source development','AI and Machine Learning','Building real-world projects with AI-assisted development'].map(s=>(
                  <li key={s} className="border border-[#f5f1ea]/40 px-5 py-3">{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="h-screen w-screen flex-shrink-0 flex items-center px-6 md:px-16">
          <div className="max-w-6xl mx-auto w-full">
            <p className="uppercase tracking-[0.3em] text-sm mb-4 opacity-70">03 — Skills</p>
            <h2 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.85] mb-10">Skillset.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title:'Programming', items:['Python'] },
                { title:'Development Tools', items:['Git','GitHub','VS Code','Antigravity'] },
                { title:'Areas of Interest', items:['Artificial Intelligence','Machine Learning','Open Source Development','Frontend Prototyping','Problem Solving'] },
              ].map(g=>(
                <div key={g.title}>
                  <h3 className="text-2xl font-bold mb-4 border-b border-[#f5f1ea]/40 pb-2">{g.title}</h3>
                  <ul className="space-y-3">
                    {g.items.map(it=>(
                      <li key={it} className="text-lg md:text-xl px-4 py-2 border border-[#f5f1ea]/30 hover:bg-[#f5f1ea] hover:text-[#e63946] transition-colors cursor-default">{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="h-screen w-screen flex-shrink-0 flex items-center px-6 md:px-16 ">
          <div className="max-w-6xl mx-auto w-full py-10">
            <p className="uppercase tracking-[0.3em] text-sm mb-4 opacity-70">04 — Projects</p>
            <h2 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.85] mb-10">Selected<br />Work.</h2>
            <div className="space-y-8">
              <article className="border border-[#f5f1ea]/40 p-6 md:p-10 hover:bg-[#f5f1ea]/5 transition-colors">
                <p className="uppercase tracking-[0.25em] text-xs mb-2 opacity-70">Industry Skill Intelligence Platform</p>
                <h3 className="text-4xl md:text-6xl font-black mb-4">SkillBridge</h3>
                <p className="text-lg md:text-xl max-w-2xl mb-4 opacity-95">A platform concept designed to bridge the gap between industry skill demands and available workforce skills.</p>
                <ul className="text-sm md:text-base space-y-1 opacity-80">
                  <li>• SIH 2026-related project</li>
                  <li>• Skill gap analysis and industry demand insights</li>
                  <li>• Contribution: Frontend development</li>
                  <li>• Status: In Development</li>
                </ul>
              </article>
              <article className="border border-[#f5f1ea]/40 p-6 md:p-10 hover:bg-[#f5f1ea]/5 transition-colors">
                <p className="uppercase tracking-[0.25em] text-xs mb-2 opacity-70">Fashion / Streetwear E-commerce</p>
                <h3 className="text-4xl md:text-6xl font-black mb-4">ShopSphere</h3>
                <p className="text-lg md:text-xl max-w-2xl mb-4 opacity-95">A fashion and streetwear e-commerce concept focused on creating a modern online shopping experience.</p>
                <ul className="text-sm md:text-base space-y-1 opacity-80">
                  <li>• Fashion-focused e-commerce concept</li>
                  <li>• Contribution: Frontend development</li>
                  <li>• Status: In Development</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="h-screen w-screen flex-shrink-0 flex items-center px-6 md:px-16">
          <div className="max-w-5xl mx-auto w-full">
            <p className="uppercase tracking-[0.3em] text-sm mb-4 opacity-70">05 — Open Source</p>
            <h2 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.85] mb-6">Building<br />in the Open.</h2>
            <p className="text-lg md:text-xl max-w-2xl mb-10 opacity-95">I'm actively exploring open-source development, learning from existing codebases and contributing to collaborative software projects.</p>
            <div className="space-y-4">
              {[
                { repo:'TheAlgorithms/Java', pr:'#46', url:'https://github.com/nst-org/TheAlgorithms-Java/pull/46' },
                { repo:'TheAlgorithms/Java', pr:'#47', url:'https://github.com/nst-org/TheAlgorithms-Java/pull/47' },
              ].map(c=>(
                <div key={c.pr} className="flex flex-col md:flex-row md:items-center justify-between border border-[#f5f1ea]/40 px-6 py-5 hover:bg-[#f5f1ea]/5 transition-colors">
                  <div>
                    <p className="text-xl md:text-2xl font-bold">{c.repo}</p>
                    <p className="text-sm opacity-70">Pull Request {c.pr} — submitted</p>
                  </div>
                  <a href={c.url} target="_blank" rel="noreferrer" className="mt-3 md:mt-0 underline text-lg">{c.pr} ↗</a>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <a href="https://github.com/salvenox" target="_blank" rel="noreferrer" className="underline text-lg opacity-90">github.com/salvenox ↗</a>
            </div>
          </div>
        </section>

        <section className="h-screen w-screen flex-shrink-0 flex flex-col justify-between px-6 md:px-16 py-12">
          <div className="max-w-6xl mx-auto w-full">
            <p className="uppercase tracking-[0.3em] text-sm mb-4 opacity-70">06 — Contact</p>
            <h2 className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8">Let's Build<br />Something Together.</h2>
            <a href="mailto:kartik090607@gmai.com" className="inline-block text-2xl md:text-3xl font-bold border border-[#f5f1ea] px-8 py-4 hover:bg-[#f5f1ea] hover:text-[#e63946] transition-colors">Say Hello ↗</a>
            <ul className="mt-10 space-y-3 text-lg md:text-xl">
              <li><a href="mailto:kartik090607@gmai.com" className="underline hover:opacity-80">kartik090607@gmai.com</a></li>
              <li><a href="https://github.com/salvenox" target="_blank" rel="noreferrer" className="underline hover:opacity-80">github.com/salvenox</a></li>
              <li><a href="https://www.linkedin.com/in/kartik-yadav-6b3549362/" target="_blank" rel="noreferrer" className="underline hover:opacity-80">linkedin.com/in/kartik-yadav</a></li>
            </ul>
          </div>
          <footer className="max-w-6xl mx-auto w-full text-sm opacity-70 flex justify-between">
            <span>© 2026 Kartik Yadav</span>
            <span>Built with care.</span>
          </footer>
        </section>
      </div>
    </div>
  )
}
