import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const stops = [
  { id: 'maharashtra', name: 'Maharashtra', city: 'Mumbai', region: 'THE KONKAN COAST', color: '#f4a873', intro: 'Salt in the air, chai on the boil, and a city that never misses a beat.', things: ['Catch the sunset at the Gateway of India', 'Try vada pav and cutting chai in Mumbai', 'Take the long road into the Sahyadris'] },
  { id: 'tamil-nadu', name: 'Tamil Nadu', city: 'Chennai', region: 'THE COROMANDEL COAST', color: '#e5b1cf', intro: 'Temple towers, fresh kolams, and the unmistakable smell of filter coffee.', things: ['Look up at the Meenakshi Temple gopurams', 'Walk Marina Beach in the early morning', 'Sip filter coffee from a traditional davara'] },
  { id: 'delhi', name: 'Delhi', city: 'Delhi', region: 'THE CAPITAL TERRITORY', color: '#f5c46f', intro: 'Empires, bazaars, and a hundred delicious reasons to take a detour.', things: ['See India Gate at dusk', 'Explore the Red Fort and Old Delhi lanes', 'Follow the street food stalls of Chandni Chowk'] },
  { id: 'rajasthan', name: 'Rajasthan', city: 'Jaipur', region: 'THE THAR DESERT', color: '#eca78f', intro: 'Rose-coloured palaces, living crafts, and dunes that glow after sundown.', things: ['Watch the light change on Hawa Mahal', 'Discover block printing in Bagru', 'Visit the Chand Baori stepwell'] },
  { id: 'kerala', name: 'Kerala', city: 'Kochi', region: 'THE MALABAR COAST', color: '#c1ce9c', intro: 'Coconut palms, slow backwaters, and spice-scented afternoons.', things: ['Drift along the Alappuzha backwaters', 'Watch a Kathakali performance', 'Taste fresh banana chips at a local market'] },
  { id: 'west-bengal', name: 'West Bengal', city: 'Kolkata', region: 'THE HOOGHLY RIVER', color: '#cabceb', intro: 'Yellow taxis, terracotta temples, and something sweet at every turn.', things: ['Cross the Howrah Bridge on foot', 'Explore the terracotta temples of Bishnupur', 'Try mishti doi at a Kolkata sweet shop'] },
]

const nav = [['Explore India', '#explore'], ['Destinations', '#destinations'], ['Plan Your Trip', '#plan'], ['About', '#about']]
const art = (name: string) => `/art/${name}.webp`
const number = (i: number) => String(i + 1).padStart(2, '0')
const action = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-2.5 text-sm font-bold transition-colors'
const label = 'text-sm font-bold uppercase tracking-[.17em]'

function Icon({ name, className = 'size-5' }: { name: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'spark' ? <path d="M12 1.5c.8 6.8 3.7 9.7 10.5 10.5-6.8.8-9.7 3.7-10.5 10.5C11.2 15.7 8.3 12.8 1.5 12 8.3 11.2 11.2 8.3 12 1.5Z" fill="currentColor" stroke="none" /> :
        name === 'down' ? <path d="M12 4v15m-6-6 6 6 6-6" /> :
        name === 'diagonal' ? <path d="M5 19 19 5M8 5h11v11" /> :
        name === 'left' ? <path d="M20 12H4m6-6-6 6 6 6" /> :
        name === 'close' ? <path d="m6 6 12 12M18 6 6 18" /> :
        <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  )
}

function Art({ name, alt, className, eager }: { name: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} grid place-items-center bg-[radial-gradient(circle_at_65%_35%,#f4ac7d,#5350a6_60%,#292044)] text-cream`}><Icon name="spark" className="size-12" /></div> :
    <img src={art(name)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function Wordmark() {
  return <a href="#top" aria-label="Safarnama home" className="inline-flex min-h-11 items-center gap-2 font-display text-[25px] font-black tracking-[-.055em]"><Icon name="spark" className="size-5 text-sun" /> SAFARNAMA</a>
}

function Journey() {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const wheel = useRef<HTMLDivElement>(null)
  const meter = useRef<HTMLSpanElement>(null)
  const current = useRef(0)
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState<string[]>([])

  useEffect(() => {
    const el = section.current!
    const stage = frame.current!
    const rotor = wheel.current!
    const bar = meter.current!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let target = 0
    let position = 0
    let id = 0
    let previous = 0
    const paint = (now: number) => {
      id = 0
      const dt = previous ? Math.min(now - previous, 50) : 16
      previous = now
      const settled = Math.abs(target - position) < .00015
      position = reduce.matches || settled ? target : position + (target - position) * (1 - Math.exp(-dt / 92))
      const step = Math.round(position * 5)
      rotor.style.transform = `translateX(-50%) rotate(${-position * 150}deg)`
      bar.style.transform = `scaleX(${position})`
      if (current.current !== step) {
        current.current = step
        setActive(step)
      }
      if (position !== target) id = requestAnimationFrame(paint)
      else previous = 0
    }
    const update = () => {
      target = reduce.matches ? current.current / 5 : Math.max(0, Math.min(1, -el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - stage.offsetHeight)))
      if (!id) id = requestAnimationFrame(paint)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    reduce.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      reduce.removeEventListener('change', update)
    }
  }, [])

  function go(i: number) {
    const el = section.current!
    const stage = frame.current!
    const index = Math.max(0, Math.min(5, i))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = index
      setActive(index)
      wheel.current!.style.transform = `translateX(-50%) rotate(${-index * 30}deg)`
      meter.current!.style.transform = `scaleX(${index / 5})`
      return
    }
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + (el.offsetHeight - stage.offsetHeight) * index / 5, behavior: 'smooth' })
  }

  return (
    <section id="explore" ref={section} className="relative h-[480svh] motion-reduce:h-auto" aria-label="Illustrated road trip">
      <div ref={frame} className="sticky top-0 isolate h-[100svh] min-h-[540px] overflow-hidden bg-peri text-cream motion-reduce:relative motion-reduce:h-[760px]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_55%,#b5a0ec_0%,#665dc3_48%,#3c3386_96%)]" />
        <div className="absolute inset-0 -z-10 opacity-30 [background-image:url(/art/grain.svg)]" />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start justify-between gap-6 px-6 pt-8 md:px-12 md:pt-11">
          <div>
            <p className={`${label} mb-2 flex items-center gap-2 text-[#ffe37d]`}><Icon name="spark" className="size-4" /> 01 / The road trip</p>
            <h2 className="font-display text-[clamp(2.65rem,6vw,6rem)] leading-[.93] font-black tracking-[-.065em]">The long way <i>home.</i></h2>
          </div>
          <p className="mt-2 hidden max-w-48 border-t border-cream/45 pt-3 text-sm leading-relaxed md:block">{'Scroll to drive. India unfolds one bend at a time.'}</p>
        </div>
        <div className="pointer-events-none absolute top-[30%] left-1/2 w-[max(970px,135vw)] max-w-[2260px] will-change-transform motion-reduce:will-change-auto" ref={wheel} style={{ transform: 'translateX(-50%)' }} aria-hidden="true">
          <svg viewBox="0 0 1800 1800" className="block w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="travel-wedge"><path d="M900 900 666.9 30.7 A900 900 0 0 1 1133.1 30.7Z" /></clipPath>
              <linearGradient id="travel-depth" x2="0%" y2="100%"><stop offset=".55" stopColor="#28192a" stopOpacity="0" /><stop offset="1" stopColor="#28192a" stopOpacity=".72" /></linearGradient>
              <linearGradient id="travel-fade"><stop stopColor="#f7bd8c" /><stop offset="1" stopColor="#b584b5" /></linearGradient>
            </defs>
            <g>
              {stops.map((stop, i) => <g key={stop.id} transform={`rotate(${i * 30} 900 900)`} clipPath="url(#travel-wedge)">
                <rect x="656" y="0" width="488" height="900" fill={stop.color} />
                {failed.includes(stop.id) ? <path d="M652 395 755 173 813 260 922 116 1148 409Z" fill="#58447e" /> : <image href={art(stop.id)} x="656" y="0" width="488" height="495" preserveAspectRatio="xMidYMid slice" onError={() => setFailed((old) => [...old, stop.id])} />}
                <rect x="656" y="0" width="488" height="495" fill="url(#travel-depth)" />
                <path d="M667 31 900 900" stroke="#ffda9d" strokeOpacity=".5" strokeWidth="2" />
              </g>)}
              <path d="M400 900 A500 500 0 0 1 1400 900" fill="none" stroke="#44263e" strokeWidth="98" transform="rotate(75 900 900)" />
              <path d="M400 900 A500 500 0 0 1 1400 900" fill="none" stroke="url(#travel-fade)" strokeOpacity=".72" strokeWidth="2" strokeDasharray="14 24" transform="rotate(75 900 900)" />
              <path d="M0 900 A900 900 0 0 1 1800 900" fill="none" stroke="#ffd693" strokeWidth="5" transform="rotate(75 900 900)" />
            </g>
          </svg>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[47%] bg-gradient-to-t from-[#211635] via-[#211635]/80 to-transparent" />
        <Art name="rickshaw" alt="" eager className="pointer-events-none absolute bottom-[10%] left-1/2 z-[1] w-[clamp(172px,29vw,370px)] -translate-x-1/2 object-contain drop-shadow-[0_16px_13px_#251321c9] md:bottom-[11%]" />
        <div className="absolute inset-x-0 bottom-0 z-[2]">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-2 px-5 pb-5 md:px-12 md:pb-8">
            <div className="max-w-[23rem] rounded-xl bg-[#211635]/85 px-3 py-2 md:px-4">
              <p className={`${label} text-sun`}>Stop {number(active)} / 06</p>
              <h3 className="font-display text-[clamp(1.5rem,3.8vw,3.5rem)] leading-none font-black tracking-[-.055em]">{stops[active].name}</h3>
              <p className="mt-1.5 max-w-60 text-sm leading-snug md:max-w-none">{stops[active].intro}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button type="button" aria-label="Previous stop" disabled={active === 0} onClick={() => go(active - 1)} className="grid size-11 place-items-center rounded-full border border-cream/60 bg-ink hover:bg-cream hover:text-ink disabled:opacity-50"><Icon name="left" /></button>
              <button type="button" aria-label="Next stop" disabled={active === 5} onClick={() => go(active + 1)} className="grid size-11 place-items-center rounded-full bg-sun text-ink hover:bg-cream disabled:opacity-50"><Icon name="right" /></button>
            </div>
          </div>
          <div className="relative h-1 bg-cream/25"><span ref={meter} className="absolute inset-0 origin-left scale-x-0 bg-sun" /></div>
        </div>
      </div>
    </section>
  )
}

function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => { dialog.close() }
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-0 m-auto max-h-[88svh] w-[min(92vw,560px)] overflow-auto rounded-3xl bg-cream p-0 text-ink shadow-2xl backdrop:bg-[#211635]/80">
    <div className="relative">
      <button type="button" autoFocus aria-label="Close" onClick={onClose} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-cream text-ink hover:bg-sun"><Icon name="close" /></button>
      {children}
    </div>
  </dialog>
}

function localDate() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function dateLabel(date: string) {
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(`${date}T12:00:00`))
}

export default function App() {
  const [details, setDetails] = useState<number | null>(null)
  const [destination, setDestination] = useState('')
  const [start, setStart] = useState('')
  const [trip, setTrip] = useState<{ from: string; to: string; start: string; end: string; people: string } | null>(null)
  const [menu, setMenu] = useState(false)
  const today = localDate()
  const selected = details === null ? null : stops[details]
  const tripStop = stops.find((stop) => stop.id === trip?.to)

  function plan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setTrip({ from: String(form.get('from')), to: destination, start, end: String(form.get('end')), people: String(form.get('people')) })
  }

  const field = 'mt-2 min-h-12 w-full min-w-0 rounded-xl border border-[#8f78a0] bg-[#f9edff] px-3 text-base text-ink'

  return (
    <>
      <main id="top">
        <section className="relative isolate flex min-h-[720px] flex-col overflow-hidden bg-[#232139] text-cream md:min-h-[clamp(720px,56.25vw,920px)]" aria-labelledby="hero-title">
          <Art name="hero" alt="" eager className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_center] md:object-center" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#212038_0%,#212038e8_18%,#21203872_48%,transparent_73%)] md:bg-[linear-gradient(90deg,#21203842,transparent_66%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#201b3180,transparent_22%,transparent_74%,#23172a61)]" />
          <header className="relative z-20 mx-auto flex w-full max-w-[1600px] items-center justify-between gap-5 px-6 py-5 md:px-[5.45%] md:py-5">
            <Wordmark />
            <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex lg:gap-9">
              {nav.map(([text, href], i) => <a key={href} href={href} className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold transition-colors hover:text-sun ${i === 2 ? 'rounded-full border border-cream/50 px-4' : ''}`}>{text}{i === 2 && <Icon name="diagonal" className="size-3.5" />}</a>)}
            </nav>
            <button type="button" aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)} className="min-h-11 rounded-full border border-cream/55 px-4 text-sm font-bold md:hidden">{menu ? 'Close' : 'Menu'}</button>
            <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} className="absolute top-full right-6 left-6 rounded-xl bg-[#28213c] p-3 shadow-xl md:hidden">
              {nav.map(([text, href]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-semibold hover:bg-[#42335a]">{text}<Icon name="diagonal" className="size-4" /></a>)}
            </nav>
          </header>
          <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-start justify-center px-6 pt-10 pb-20 md:px-[5.45%] md:pt-4 md:pb-16">
            <p className={`${label} mb-5 flex items-center gap-2.5 text-sun`}><Icon name="spark" className="size-[18px]" /> An illustrated Indian road trip</p>
            <h1 id="hero-title" className="font-display text-[clamp(3.65rem,8.45vw,9rem)] leading-[.88] font-black tracking-[-.068em] [text-shadow:0_3px_25px_#221b3233]">
              <span className="block">India is</span><span className="block">better on</span><em className="block font-extrabold text-sun">the way.</em>
            </h1>
            <p className="mt-6 max-w-[24rem] text-base leading-relaxed font-medium md:text-lg">One rickshaw. A thousand stories.<br />Where shall we take you?</p>
            <a href="#explore" className={`${action} mt-6 bg-sun text-ink hover:bg-cream`}>Explore India <Icon name="diagonal" className="size-4" /></a>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto flex max-w-[1600px] items-center justify-between px-6 md:bottom-5 md:px-[5.45%]">
            <a href="#explore" className="pointer-events-auto flex min-h-11 items-center gap-2.5 text-sm font-semibold text-cream hover:text-sun"><span className="grid size-8 place-items-center rounded-full border border-cream/70"><Icon name="down" className="size-4" /></span> Scroll to ride</a>
            <span className="hidden items-center gap-2 rounded-full bg-[#2c2136]/85 px-3 py-1.5 text-sm font-semibold sm:flex"><Icon name="spark" className="size-4 text-sun" /> From the roads of India</span>
          </div>
        </section>
        <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-1 overflow-hidden bg-sun px-4 py-3 text-center text-ink sm:gap-x-7" aria-label="Six stops on the journey">
          {stops.map((stop) => <span className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[.095em] sm:gap-6" key={stop.id}><Icon name="spark" className="size-3" /> {stop.name}</span>)}
        </div>
        <Journey />
        <section id="destinations" className="relative bg-cream text-ink">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:url(/art/grain.svg)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
            <p className={`${label} mb-3 flex items-center gap-2 text-[#594294]`}><Icon name="spark" className="size-4" /> 02 / The field guide</p>
            <div className="mb-9 flex flex-wrap items-end justify-between gap-4 md:mb-12">
              <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[.91] font-black tracking-[-.067em]">Take a <i>detour.</i></h2>
              <p className="max-w-68 text-base leading-relaxed">Six stops, six different worlds. Pick a place and see what’s waiting just around the corner.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {stops.map((stop, i) => <article key={stop.id} className="group flex flex-col overflow-hidden rounded-[22px] border border-ink/25 bg-[#fff2e0]">
                <div className="relative overflow-hidden">
                  <Art name={stop.id} alt={`${stop.name} illustrated travel collage`} className="aspect-[1.65] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-cream px-3 py-1.5 text-xs font-bold tracking-widest">STOP {number(i)}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-bold tracking-wider text-[#594294]">{stop.region}</p>
                  <h3 className="mt-1 font-display text-[2rem] leading-tight font-black tracking-[-.05em]">{stop.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{stop.intro}</p>
                  <ul className="mt-4 mb-5 grid gap-1.5 text-sm leading-snug">{stop.things.map((thing) => <li key={thing} className="flex gap-2"><Icon name="spark" className="mt-0.5 size-3.5 shrink-0 text-[#7952ac]" />{thing}</li>)}</ul>
                  <button type="button" aria-haspopup="dialog" onClick={() => setDetails(i)} style={{ backgroundColor: stop.color }} className={`${action} mt-auto self-start text-ink hover:brightness-95`}>Explore destination <Icon name="diagonal" className="size-4" /></button>
                </div>
              </article>)}
            </div>
          </div>
        </section>
        <section id="plan" className="relative isolate bg-[#d8c2f0] text-ink">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-25 [background-image:url(/art/grain.svg)]" />
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-[1fr_1.12fr] md:items-center md:px-12 md:py-24">
            <div>
              <p className={`${label} mb-4 flex items-center gap-2 text-[#594294]`}><Icon name="spark" className="size-4" /> 03 / Make it yours</p>
              <h2 className="font-display text-[clamp(3.2rem,6vw,6rem)] leading-[.9] font-black tracking-[-.065em]">So, where <i className="block">to next?</i></h2>
              <p className="mt-5 max-w-sm leading-relaxed">Tell us where you’re headed and we’ll sketch out a little adventure. No bookings, just good ideas for the road.</p>
            </div>
            <form onSubmit={plan} className="grid gap-4 rounded-3xl border border-[#977bb2] bg-[#efe2fa] p-5 shadow-[6px_6px_0_#9b7eb8] sm:grid-cols-2 md:p-7">
              <label className="min-w-0 text-sm font-bold">Departure city<input className={field} name="from" required pattern={'.*\\S.*'} placeholder="e.g. Pune" /></label>
              <label className="min-w-0 text-sm font-bold">Destination<select className={field} required value={destination} onChange={(event) => setDestination(event.target.value)}><option value="">Choose a stop</option>{stops.map((stop) => <option key={stop.id} value={stop.id}>{stop.name}</option>)}</select></label>
              <label className="min-w-0 text-sm font-bold">Depart on<input type="date" className={field} required min={today} value={start} onChange={(event) => setStart(event.target.value)} /></label>
              <label className="min-w-0 text-sm font-bold">Return on<input type="date" className={field} name="end" required min={start || today} /></label>
              <label className="min-w-0 text-sm font-bold">Travellers<input type="number" className={field} name="people" required min="1" max="30" defaultValue="2" /></label>
              <button className={`${action} self-end bg-ink text-cream hover:bg-[#523779]`} aria-haspopup="dialog">Explore trips <Icon name="right" className="size-4" /></button>
            </form>
          </div>
        </section>
      </main>
      <footer id="about" className="bg-ink text-cream">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-7 md:px-12">
          <div className="grid gap-8 border-b border-cream/30 pb-10 md:grid-cols-[1.35fr_1fr_.85fr]">
            <div><Wordmark /><p className="mt-2 max-w-sm text-sm leading-relaxed">An illustrated travel journal for the incurably curious, seen from the back seat of an Indian auto rickshaw.</p></div>
            <div><h2 className={`${label} mb-2 text-sun`}>Explore destinations</h2><div className="flex flex-wrap gap-x-4">{stops.map((stop, i) => <button className="min-h-11 text-sm hover:text-sun" key={stop.id} onClick={() => setDetails(i)} aria-haspopup="dialog">{stop.name}</button>)}</div></div>
            <div><h2 className={`${label} mb-2 text-sun`}>Contact</h2><a href="mailto:hello@safarnama.travel" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-sun">hello@safarnama.travel <Icon name="diagonal" className="size-4" /></a></div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="font-display text-xl font-bold italic">The best stories happen along the way.</p><a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-sun">Back to top <Icon name="diagonal" className="size-4" /></a></div>
        </div>
      </footer>
      {selected && <Modal onClose={() => setDetails(null)}>
        <Art name={selected.id} alt={`${selected.name} illustrated travel collage`} className="aspect-[2] w-full object-cover" />
        <div className="p-6 md:p-8">
          <p className={`${label} text-[#594294]`}>{selected.region}</p>
          <h2 id="dialog-title" className="mt-1 font-display text-4xl font-black tracking-[-.055em]">{selected.name}</h2>
          <p className="mt-3">{selected.intro}</p>
          <h3 className="mt-5 font-bold">Three reasons to stop</h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5">{selected.things.map((thing) => <li key={thing}>{thing}</li>)}</ol>
          <a href="#plan" onClick={() => { setDestination(selected.id); setDetails(null) }} className={`${action} mt-6 bg-ink text-cream hover:bg-[#523779]`}>Plan this trip <Icon name="right" className="size-4" /></a>
        </div>
      </Modal>}
      {trip && tripStop && <Modal onClose={() => setTrip(null)}>
        <Art name={tripStop.id} alt="" className="aspect-[2.4] w-full object-cover" />
        <div className="p-6 md:p-8">
          <p className={`${label} text-[#594294]`}>Your trip sketch</p>
          <h2 id="dialog-title" className="mt-1 font-display text-4xl font-black tracking-[-.05em]">Off to {tripStop.name}!</h2>
          <p className="mt-3">{trip.from.trim()} → {tripStop.city} · {trip.people} {trip.people === '1' ? 'traveller' : 'travellers'}</p>
          <p>{dateLabel(trip.start)} – {dateLabel(trip.end)}</p>
          <h3 className="mt-5 font-bold">Ideas for your route</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">{tripStop.things.map((thing) => <li key={thing}>{thing}</li>)}</ul>
          <p className="mt-5 text-sm text-[#594269]">This is a suggested itinerary, not a reservation. Nothing is saved or sent.</p>
          <button onClick={() => setTrip(null)} className={`${action} mt-5 bg-ink text-cream hover:bg-[#523779]`}>Edit trip</button>
        </div>
      </Modal>}
    </>
  )
}
