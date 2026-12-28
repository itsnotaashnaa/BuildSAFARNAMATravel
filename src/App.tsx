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
const turn = 30
const scenery = Array.from({ length: 12 }, (_, index) => stops[index % stops.length])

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

function Wordmark({ warm = false }: { warm?: boolean }) {
  return <a href="#top" aria-label="Safarnama home" className="inline-flex min-h-11 items-center gap-2 font-display text-[25px] font-black tracking-[-.055em]"><Icon name="spark" className={`size-5 ${warm ? 'text-clay' : 'text-sun'}`} /> SAFARNAMA</a>
}

function JourneyNav() {
  const [menu, setMenu] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-5 md:px-10" onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) { setMenu(false); trigger.current?.focus() }
    }}>
      <div className="relative mx-auto flex max-w-[1480px] items-center justify-between gap-4 border-b border-rust/25 py-2 md:py-3">
        <Wordmark warm />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 md:flex lg:gap-9">
          {nav.filter(([, href]) => href !== '#plan').map(([text, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-rust">{text}</a>)}
        </nav>
        <a href="#plan" className="hidden min-h-11 items-center gap-2 rounded-full border border-rust/50 px-4 text-sm font-bold text-rust transition-colors hover:bg-rust hover:text-cream md:inline-flex">Plan Your Trip <Icon name="diagonal" className="size-4" /></a>
        <button ref={trigger} type="button" aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)} className="min-h-11 rounded-full border border-rust/50 px-4 text-sm font-bold text-rust md:hidden">{menu ? 'Close' : 'Menu'}</button>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} className="absolute inset-x-0 top-full rounded-b-xl border border-rust/30 bg-cream p-2 shadow-lg md:hidden">
          {nav.map(([text, href]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-semibold hover:bg-[#efc6aa]">{text}<Icon name="diagonal" className="size-4" /></a>)}
        </nav>
      </div>
    </header>
  )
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
      rotor.style.transform = `translateX(-50%) rotate(${-position * (stops.length - 1) * turn}deg)`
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
      wheel.current!.style.transform = `translateX(-50%) rotate(${-index * turn}deg)`
      meter.current!.style.transform = `scaleX(${index / 5})`
      return
    }
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + (el.offsetHeight - stage.offsetHeight) * index / 5, behavior: 'smooth' })
  }

  return (
    <section id="explore" ref={section} className="relative h-[435svh] motion-reduce:h-auto" aria-labelledby="journey-title">
      <div ref={frame} className="sticky top-0 isolate h-[100svh] overflow-hidden bg-[#f6dfc2] text-ink [--crest:clamp(225px,37svh,340px)] [--disc:max(900px,126vw)] md:[--crest:clamp(170px,38svh,365px)] md:[--disc:max(1000px,125vw)] motion-reduce:relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_49%_19%,#fff3d9_0%,#f6dfc2_42%,#d99170_100%)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-35 mix-blend-multiply [background-image:url(/art/grain.svg)]" />
        <JourneyNav />
        <div className="absolute top-[5.35rem] left-5 z-10 md:top-[clamp(5.7rem,15svh,11rem)] md:left-[max(2.5rem,5vw)]">
          <p className="mb-1.5 flex items-center gap-2 text-sm font-bold tracking-[.11em] text-rust uppercase"><Icon name="spark" className="size-3.5" /> The Indian road journal</p>
          <h1 id="journey-title" className="font-display text-[clamp(1.9rem,3.4vw,3.75rem)] leading-[.96] font-extrabold tracking-[-.055em]">A journey <i className="text-rust md:block">through India.</i></h1>
        </div>
        <p className="absolute top-[clamp(5.8rem,16svh,11.5rem)] right-[max(2.5rem,5vw)] z-10 hidden items-center gap-3 text-sm font-bold text-rust md:flex"><span className="grid size-8 place-items-center rounded-full border border-rust/45"><Icon name="down" className="size-4" /></span> Scroll to drive</p>
        <div className="pointer-events-none absolute top-[var(--crest)] left-1/2 w-[var(--disc)] will-change-transform motion-reduce:will-change-auto" ref={wheel} style={{ transform: 'translateX(-50%)' }} aria-hidden="true">
          <svg viewBox="0 0 1800 1800" className="block w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="travel-disc"><circle cx="900" cy="900" r="855" /></clipPath>
              <linearGradient id="travel-blend"><stop stopColor="white" stopOpacity="0" /><stop offset=".22" stopColor="white" /><stop offset=".78" stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" /></linearGradient>
              <linearGradient id="travel-depth" x2="0%" y2="100%"><stop offset=".72" stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" /></linearGradient>
              <mask id="travel-taper" style={{ maskType: 'alpha' }}><rect x="520" width="760" height="755" fill="url(#travel-depth)" /></mask>
              <mask id="travel-seam" style={{ maskType: 'alpha' }}><rect x="520" width="760" height="755" fill="url(#travel-blend)" mask="url(#travel-taper)" /></mask>
              <radialGradient id="travel-earth"><stop offset=".25" stopColor="#722d29" /><stop offset="1" stopColor="#d68b5f" /></radialGradient>
              <radialGradient id="travel-road"><stop offset=".942" stopColor="#a65338" /><stop offset=".977" stopColor="#79392c" /><stop offset="1" stopColor="#b96845" /></radialGradient>
            </defs>
            <circle cx="900" cy="900" r="899" fill="url(#travel-road)" />
            <g clipPath="url(#travel-disc)">
              <circle cx="900" cy="900" r="855" fill="url(#travel-earth)" />
              {scenery.map((stop, i) => <g key={`${stop.id}-${i}`} transform={`rotate(${i * turn} 900 900)`} mask="url(#travel-seam)">
                {failed.includes(stop.id) ? <path d="M520 755V365L670 180 785 290 950 160 1280 390V755Z" fill="#9b523d" /> : <image href={art(stop.id)} x="520" y="37" width="760" height="718" preserveAspectRatio="xMidYMid slice" onError={() => setFailed((old) => old.includes(stop.id) ? old : [...old, stop.id])} />}
              </g>)}
              <circle cx="900" cy="900" r="855" fill="#b44e32" opacity=".13" style={{ mixBlendMode: 'multiply' }} />
            </g>
            <circle cx="900" cy="900" r="896" fill="none" stroke="#74382a" strokeWidth="4" />
            <circle cx="900" cy="900" r="888" fill="none" stroke="#f9cc92" strokeWidth="2" />
            <circle cx="900" cy="900" r="875" fill="none" stroke="#ffd7a0" strokeOpacity=".9" strokeWidth="2.2" strokeDasharray="18 19" />
            <circle cx="900" cy="900" r="855" fill="none" stroke="#f3b979" strokeWidth="3" />
          </svg>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-[var(--crest)] bottom-0 opacity-30 mix-blend-multiply [background-image:url(/art/grain.svg)]" />
        <div className="pointer-events-none absolute top-[calc(var(--crest)+var(--disc)*.015)] left-1/2 z-[1] h-2 w-[clamp(6rem,15vw,15rem)] -translate-x-1/2 rounded-[50%] bg-[#4e2118]/75 blur-[3px]" />
        <Art name="terracotta-rickshaw" alt="An Indian auto rickshaw on the curved road" eager className="pointer-events-none absolute top-[calc(var(--crest)+var(--disc)*.025)] left-1/2 z-[2] aspect-[680/622] w-[clamp(130px,44vw,210px)] max-w-[calc((var(--crest)-125px)*1.08)] origin-bottom -translate-x-1/2 -translate-y-full -rotate-[8deg] object-contain drop-shadow-[0_2px_1px_#47231980] md:w-[clamp(200px,24vw,370px)] md:max-w-[calc((var(--crest)-75px)*1.06)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#401e1a]/90 via-[#401e1a]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 md:px-10 md:pb-6">
          <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-2 rounded-[18px] border border-[#a95740]/35 bg-cream p-3 shadow-[0_8px_25px_#4c211f30] md:gap-5 md:px-5 md:py-3.5">
            <div className="md:min-w-[270px]" aria-live="polite" aria-atomic="true">
              <p className="text-sm font-bold tracking-[.11em] text-rust uppercase">Stop {number(active)} / 06</p>
              <h2 className="font-display text-[clamp(1.5rem,2.75vw,2.7rem)] leading-[1.02] font-black tracking-[-.055em]">{stops[active].name}</h2>
              <p className="mt-1 hidden text-sm leading-snug min-[365px]:block">{stops[active].intro}</p>
            </div>
            <div className="hidden shrink-0 items-center lg:flex" role="group" aria-label="Journey stops">
              {stops.map((stop, i) => <button key={stop.id} type="button" onClick={() => go(i)} aria-label={`Go to ${stop.name}`} aria-current={i === active ? 'step' : undefined} className="group grid size-11 place-items-center rounded-full"><span className={`grid size-8 place-items-center rounded-full text-sm font-bold transition-colors ${i === active ? 'bg-rust text-cream' : 'text-rust group-hover:bg-[#f3ccac]'}`}>{number(i)}</span></button>)}
            </div>
            <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
              <button type="button" aria-label="Previous stop" disabled={active === 0} onClick={() => go(active - 1)} className="grid size-11 place-items-center rounded-full border border-rust/45 text-rust transition-colors hover:bg-[#f3ccac] disabled:opacity-50"><Icon name="left" /></button>
              <button type="button" aria-label="Next stop" disabled={active === stops.length - 1} onClick={() => go(active + 1)} className="grid size-11 place-items-center rounded-full bg-rust text-cream transition-colors hover:bg-[#682f25] disabled:opacity-50"><Icon name="right" /></button>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#6e372b]"><span ref={meter} className="absolute inset-0 origin-left scale-x-0 bg-[#ffd49d]" /></div>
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
