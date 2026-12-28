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
const landscapes = [
  'The Gateway of India, Sahyadri hills, Mumbai’s coastal railway and a giant squirrel among the leaves',
  'The Meenakshi Temple, a peacock, banana leaves, jasmine and the waves off Marina Beach',
  'India Gate, the Red Fort, bright bougainvillea and a peafowl in Delhi',
  'Hawa Mahal, a stepwell, a camel and a desert fox among the dunes and khejri trees',
  'A Kerala houseboat, coconut palms, pink water lilies and a kingfisher beside the backwaters',
  'Howrah Bridge and a yellow Kolkata taxi, with a Bengal tiger among mangroves',
]
const number = (i: number) => String(i + 1).padStart(2, '0')
const action = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-2.5 text-sm font-bold transition-colors'
const label = 'text-sm font-bold uppercase tracking-[.17em]'
const turn = 180
const shoreline = 'M222 502v-2a278 278 0 0 1 556 0v2h-50v-2a228 228 0 0 0-456 0v2Z'
const skyline = [
  { angle: -77, width: 155, source: 0 },
  { angle: -54, width: 157, source: 1 },
  { angle: -24, width: 231, source: 'rim' },
  { angle: 10, width: 203, source: 'district' },
  { angle: 38, width: 179, source: 2 },
  { angle: 66, width: 166, source: 3 },
] as const
const panoramaDescriptions = [
  'Mumbai’s Gateway of India, a local train and a Malabar giant squirrel in a coastal Maharashtra collage.',
  'Tamil Nadu’s Meenakshi Temple and Mamallapuram Shore Temple, with a peacock among banana leaves.',
  'Delhi’s Red Fort, India Gate and Qutub Minar framed by bougainvillea.',
  'Jaipur’s Hawa Mahal, a camel in the Thar Desert and the Chand Baori stepwell in a Rajasthan collage.',
  'A thatched kettuvallam houseboat amid coconut palms, water lilies and a kingfisher in Kerala’s backwaters.',
  'West Bengal’s Howrah Bridge, a yellow Kolkata taxi, a terracotta temple and a Bengal tiger among mangroves.',
]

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
  return failed ? <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} grid place-items-center bg-[#5b58a4] text-cream`}><Icon name="spark" className="size-12" /></div> :
    <img src={art(name)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function Panorama({ stop, initial, register }: { stop: typeof stops[number]; initial: boolean; register: (node: SVGGElement | null) => void }) {
  const [failed, setFailed] = useState<string[]>([])
  return <g ref={register} visibility={initial ? 'visible' : 'hidden'} clipPath="url(#panorama-sector)">
    <path d={shoreline} fill={stop.color} />
    <path d={shoreline} fill="url(#panorama-grain)" opacity=".36" />
    <path d="M246 500a254 254 0 0 1 508 0" fill="none" stroke="#744c56" strokeWidth="2.5" />
    {[-88, -65, -39, -9, 25, 53, 82].map((angle, i) => <g key={angle} transform={`rotate(${angle} 500 500)`}>
      <path d="M451 269q15-16 29-12 4-19 20-19 13 0 17 12 10-7 19 0l14 19Z" fill={i % 2 ? '#755b66' : '#655d7e'} />
      <path d="M464 260q12-16 25-10m15 4q11-11 24-8" fill="none" stroke="#ead4b4" strokeWidth="2" strokeLinecap="round" />
    </g>)}
    {skyline.map(({ angle, width, source }) => {
      const name = `${typeof source === 'number' ? 'arc' : source}-${stop.id}`
      const x = 500 - width / 2
      const y = 274 - width
      const onError = () => setFailed((seen) => seen.includes(name) ? seen : [...seen, name])
      return <g key={angle} transform={`rotate(${angle} 500 500)`}>
        {failed.includes(name) ? <path d="M467 272v-44h11v-19h20v-14h14v14h16v19h9v44Z" fill="#83708d" stroke="#59465f" strokeWidth="2" /> :
          typeof source === 'number'
            ? <svg x={x} y={y} width={width} height={width} viewBox={`${source * 320} 0 320 320`} overflow="hidden">
                <image href={art(name)} width="1280" height="320" onError={onError} />
              </svg>
            : <image href={art(name)} x={x} y={y} width={width} height={width} preserveAspectRatio="xMidYMax meet" onError={onError} />}
      </g>
    })}
    <path d="M268 500a232 232 0 0 1 464 0" fill="none" stroke="#f4ddad" strokeWidth="4" />
    <path d="M218 500h54m456 0h54" stroke="#50456b" strokeWidth="5" />
  </g>
}

function Wordmark({ warm = false }: { warm?: boolean }) {
  return <a href="#top" aria-label="Safarnama home" className="inline-flex min-h-11 items-center gap-2 font-display text-[25px] tracking-[-.025em]"><Icon name="spark" className={`size-5 ${warm ? 'text-clay' : 'text-sun'}`} /> SAFARNAMA</a>
}

function JourneyNav() {
  const [menu, setMenu] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-4 pt-[env(safe-area-inset-top)] sm:px-5 md:px-10" onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) { setMenu(false); trigger.current?.focus() }
    }}>
      <div className="relative mx-auto flex max-w-[1480px] items-center justify-between gap-4 border-b border-rust/25 py-2 md:py-3">
        <Wordmark warm />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 md:flex lg:gap-9">
          <a href="#about" className="inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-rust">About</a>
        </nav>
        <button ref={trigger} type="button" aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)} className="min-h-11 shrink-0 rounded-full border border-rust/50 px-4 text-sm font-bold text-rust md:hidden">{menu ? 'Close' : 'Menu'}</button>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} className="absolute inset-x-0 top-full max-h-[calc(100svh_-_5rem_-_env(safe-area-inset-top))] overflow-y-auto overscroll-contain rounded-b-xl border border-rust/30 bg-cream p-2 shadow-lg md:hidden">
          {nav.map(([text, href]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-semibold hover:bg-[#efc6aa]">{text}<Icon name="diagonal" className="size-4" /></a>)}
        </nav>
      </div>
    </header>
  )
}

function Journey() {
  const section = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const sectors = useRef<Array<SVGGElement | null>>([])
  const current = useRef(0)
  const [active, setActive] = useState(0)
  const stopCount = stops.length - 1

  function paintRim(stage: HTMLDivElement, chapter: number) {
    const outgoing = Math.floor(chapter)
    stage.style.setProperty('--journey-angle', `${-chapter * turn}deg`)
    // Adjacent half-turn panels share the same pivot and meet along a radial edge.
    sectors.current.forEach((panel, index) => {
      if (!panel) return
      const visible = index === outgoing || (index === outgoing + 1 && chapter > outgoing)
      panel.setAttribute('visibility', visible ? 'visible' : 'hidden')
      if (visible) panel.setAttribute('transform', `rotate(${(index - chapter) * turn} 500 500)`)
    })
  }

  useEffect(() => {
    const el = section.current!
    const stage = frame.current!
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
      const chapter = position * stopCount
      const step = Math.round(chapter)
      paintRim(stage, chapter)
      if (current.current !== step) {
        current.current = step
        setActive(step)
      }
      if (position !== target) id = requestAnimationFrame(paint)
      else previous = 0
    }
    const update = () => {
      target = reduce.matches ? current.current / stopCount : Math.max(0, Math.min(1, -el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - stage.offsetHeight)))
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
  }, [stopCount])

  function go(i: number) {
    const el = section.current!
    const stage = frame.current!
    const index = Math.max(0, Math.min(stopCount, i))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = index
      setActive(index)
      paintRim(stage, index)
      return
    }
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + (el.offsetHeight - stage.offsetHeight) * index / stopCount, behavior: 'smooth' })
  }

  return (
    <section id="explore" ref={section} className="relative h-[350svh] [container-type:inline-size] md:h-[435svh] motion-reduce:h-auto!" aria-label="Explore India">
      <div ref={frame} className="sticky top-0 isolate h-[100svh] overflow-hidden bg-cream text-ink [--disc:min(105.485cqw,82svh)] [--arc-height:calc(var(--disc)*.5)] [--wheel-center:50%] md:[--disc:min(105.485cqw,max(16rem,calc(174svh_-_24rem)))] motion-reduce:relative compact-landscape:[--disc:min(53cqw,114svh)]! compact-landscape:[--wheel-center:74%]">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.16] mix-blend-multiply [background-image:url(/art/grain.svg)]" />
        <JourneyNav />
        <div className="absolute inset-x-0 top-[calc(3.95rem_+_env(safe-area-inset-top))] bottom-[var(--arc-height)] z-10 mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-4 px-4 py-2 text-center md:relative md:inset-auto md:justify-start md:gap-3 md:px-5 md:pt-[clamp(5.1rem,15svh,9rem)] md:pb-0 compact-landscape:absolute! compact-landscape:top-[calc(4.25rem_+_env(safe-area-inset-top))]! compact-landscape:right-auto! compact-landscape:bottom-0! compact-landscape:left-0! compact-landscape:w-[48%]! compact-landscape:items-start! compact-landscape:justify-center! compact-landscape:gap-2! compact-landscape:px-6! compact-landscape:py-1! compact-landscape:text-left!">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm font-bold tracking-[.13em] text-rust uppercase">{stops[active].region}</p>
            <h1 className="mt-1.5 font-display text-[clamp(2.25rem,11cqw,3.7rem)] leading-[.97] tracking-[-1px] md:text-[clamp(2.35rem,5vw,4.6rem)] compact-landscape:text-[clamp(1.8rem,6.5svh,2.75rem)]!">{stops[active].name}</h1>
            <p className="mx-auto mt-2.5 max-w-[31ch] text-sm leading-snug md:max-w-[38ch] compact-landscape:mx-0 compact-landscape:mt-1.5">{stops[active].intro}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3 md:gap-2" role="group" aria-label="Journey navigation">
            <button type="button" aria-label="Previous destination" disabled={active === 0} onClick={() => go(active - 1)} className="grid size-12 place-items-center rounded-full border border-rust/50 text-center text-rust transition-colors hover:bg-[#deddf5] disabled:opacity-50 md:size-11"><Icon name="left" /></button>
            <button type="button" aria-label="Next destination" disabled={active === stopCount} onClick={() => go(active + 1)} className="grid size-12 place-items-center rounded-full bg-rust text-cream transition-colors hover:bg-ink disabled:opacity-50 md:size-11"><Icon name="right" /></button>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-[var(--wheel-center)] z-[1] h-[var(--arc-height)] w-[var(--disc)] -translate-x-1/2 overflow-hidden">
          <svg viewBox="0 0 800 400" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M210 400a190 190 0 0 1 380 0Z" fill="#dfc8ad" />
          </svg>
          <svg viewBox="0 0 1000 500" role="img" aria-label={panoramaDescriptions[active]} className="absolute inset-0 size-full">
            <defs>
              <clipPath id="panorama-sector"><rect width="1000" height="502" /></clipPath>
              <pattern id="panorama-grain" width="160" height="160" patternUnits="userSpaceOnUse"><image href="/art/grain.svg" width="160" height="160" /></pattern>
            </defs>
            {stops.map((stop, index) => <Panorama key={stop.id} stop={stop} initial={index === 0} register={(node) => { sectors.current[index] = node }} />)}
          </svg>
          <svg viewBox="0 0 800 400" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M225 400a175 175 0 0 1 350 0" fill="none" stroke="#50456b" strokeWidth="29" />
            <path d="M211 400a189 189 0 0 1 378 0M239 400a161 161 0 0 1 322 0" fill="none" stroke="#aa8980" strokeWidth="1.5" />
            <circle cx="400" cy="400" r="175" fill="none" stroke="#ffe093" strokeWidth="1.7" strokeDasharray="8 11" style={{ transformOrigin: '400px 400px', transform: 'rotate(var(--journey-angle, 0deg))' }} />
          </svg>
        </div>
        <Art name="rim-rickshaw" alt="An illustrated yellow and periwinkle auto rickshaw driving through the region" eager className="pointer-events-none absolute bottom-[calc(var(--arc-height)*.39)] left-[var(--wheel-center)] z-[3] aspect-[1.36] w-[calc(var(--disc)*.26)] -translate-x-1/2 object-contain object-bottom" />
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
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-x-0 top-auto bottom-0 mx-auto max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-cream p-0 text-ink shadow-2xl backdrop:bg-[#211635]/80 sm:inset-0 sm:m-auto sm:w-[min(92vw,560px)] sm:rounded-3xl">
    <div className="relative">
      <button type="button" autoFocus aria-label="Close" onClick={onClose} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-cream text-ink hover:bg-sun"><Icon name="close" /></button>
      <div className="max-h-[88dvh] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)] sm:pb-0">{children}</div>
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

  const field = 'mt-2 block h-12 w-full min-w-0 rounded-xl border border-[#8f78a0] bg-[#f9edff] px-3 text-base text-ink'

  return (
    <>
      <main id="top">
        <Journey />
        <section id="destinations" className="relative bg-cream text-ink">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:url(/art/grain.svg)]" />
          <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-12 md:py-24">
            <p className={`${label} mb-3 flex items-center gap-2 text-[#594294]`}><Icon name="spark" className="size-4" /> 02 / The field guide</p>
            <div className="mb-9 flex flex-wrap items-end justify-between gap-4 md:mb-12">
              <h2 className="font-display text-[clamp(2.65rem,7vw,6.5rem)] leading-[.91] tracking-[-.035em]">Take a <span className="text-rust">detour.</span></h2>
              <p className="max-w-68 text-base leading-relaxed">Six stops, six different worlds. Pick a place and see what’s waiting just around the corner.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {stops.map((stop, i) => <article key={stop.id} className="group flex flex-col overflow-hidden rounded-[22px] border border-ink/25 bg-[#fff2e0]">
                <div className="relative overflow-hidden">
                  <Art name={`field-${stop.id}`} alt={landscapes[i]} className="aspect-[1.65] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-cream px-3 py-1.5 text-xs font-bold tracking-widest">STOP {number(i)}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-bold tracking-wider text-[#594294]">{stop.region}</p>
                  <h3 className="mt-1 font-display text-[2rem] leading-tight tracking-[-.02em]">{stop.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{stop.intro}</p>
                  <ul className="mt-4 mb-5 grid gap-1.5 text-sm leading-snug">{stop.things.map((thing) => <li key={thing} className="flex gap-2"><Icon name="spark" className="mt-0.5 size-3.5 shrink-0 text-[#7952ac]" />{thing}</li>)}</ul>
                  <button type="button" aria-haspopup="dialog" onClick={() => setDetails(i)} style={{ backgroundColor: stop.color }} className={`${action} mt-auto w-full justify-between text-ink hover:brightness-95 sm:w-auto sm:justify-center sm:self-start`}>Explore destination <Icon name="diagonal" className="size-4 shrink-0" /></button>
                </div>
              </article>)}
            </div>
          </div>
        </section>
        <section id="plan" className="relative isolate bg-[#d8c2f0] text-ink">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-25 [background-image:url(/art/grain.svg)]" />
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] md:items-center md:px-12 md:py-24">
            <div>
              <p className={`${label} mb-4 flex items-center gap-2 text-[#594294]`}><Icon name="spark" className="size-4" /> 03 / Make it yours</p>
              <h2 className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-[.9] tracking-[-.035em]">So, where <span className="block text-rust">to next?</span></h2>
              <p className="mt-5 max-w-sm leading-relaxed">Tell us where you’re headed and we’ll sketch out a little adventure. No bookings, just good ideas for the road.</p>
            </div>
            <form onSubmit={plan} className="grid min-w-0 grid-cols-1 gap-4 rounded-3xl border border-[#977bb2] bg-[#efe2fa] p-4 shadow-[6px_6px_0_#9b7eb8] sm:grid-cols-2 sm:p-5 md:grid-cols-1 lg:grid-cols-2 lg:p-7">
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
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-7 sm:px-6 md:px-12">
          <div className="grid gap-8 border-b border-cream/30 pb-10 md:grid-cols-[1.35fr_1fr_.85fr]">
            <div><Wordmark /><p className="mt-2 max-w-sm text-sm leading-relaxed">An illustrated travel journal for the incurably curious, seen from the back seat of an Indian auto rickshaw.</p></div>
            <div><h2 className={`${label} mb-2 text-sun`}>Explore destinations</h2><div className="grid grid-cols-2 gap-x-4 sm:flex sm:flex-wrap">{stops.map((stop, i) => <button className="min-h-11 text-left text-sm hover:text-sun" key={stop.id} onClick={() => setDetails(i)} aria-haspopup="dialog">{stop.name}</button>)}</div></div>
            <div><h2 className={`${label} mb-2 text-sun`}>Contact</h2><a href="mailto:hello@safarnama.travel" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-sun">hello@safarnama.travel <Icon name="diagonal" className="size-4" /></a></div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="font-display text-xl">The best stories happen along the way.</p><a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-sun">Back to top <Icon name="diagonal" className="size-4" /></a></div>
        </div>
      </footer>
      {selected && <Modal onClose={() => setDetails(null)}>
        <Art name={`field-${selected.id}`} alt={landscapes[details!]} className="aspect-[2] w-full object-cover" />
        <div className="p-6 md:p-8">
          <p className={`${label} text-[#594294]`}>{selected.region}</p>
          <h2 id="dialog-title" className="mt-1 font-display text-4xl tracking-[-.02em]">{selected.name}</h2>
          <p className="mt-3">{selected.intro}</p>
          <h3 className="mt-5 font-bold">Three reasons to stop</h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5">{selected.things.map((thing) => <li key={thing}>{thing}</li>)}</ol>
          <a href="#plan" onClick={() => { setDestination(selected.id); setDetails(null) }} className={`${action} mt-6 bg-ink text-cream hover:bg-[#523779]`}>Plan this trip <Icon name="right" className="size-4" /></a>
        </div>
      </Modal>}
      {trip && tripStop && <Modal onClose={() => setTrip(null)}>
        <Art name={`field-${tripStop.id}`} alt="" className="aspect-[2.4] w-full object-cover" />
        <div className="p-6 md:p-8">
          <p className={`${label} text-[#594294]`}>Your trip sketch</p>
          <h2 id="dialog-title" className="mt-1 font-display text-4xl tracking-[-.02em]">Off to {tripStop.name}!</h2>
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
