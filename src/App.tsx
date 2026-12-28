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
const turn = 360 / stops.length
const rimNames = ['Gateway of India', 'Meenakshi Temple', 'India Gate', 'Hawa Mahal', 'Kerala backwaters', 'Howrah Bridge']
const rimDetails = [
  ['Chhatrapati Shivaji Maharaj Terminus', 'Indian giant squirrel', 'Sahyadri waterfall', 'Mangroves and an egret'],
  ['Banana leaves and jasmine', 'Indian peacock', 'Mahabalipuram Shore Temple', 'Marina Beach'],
  ['Red Fort', 'Rose-ringed parakeet and bougainvillea', 'Qutub Minar', 'Jamun leaves and marigolds'],
  ['Amber Fort', 'Desert fox', 'Chand Baori stepwell', 'Khejri tree'],
  ['Coconut palms', 'Kingfisher and water lilies', 'Traditional nalukettu house', 'Nilgiri tahr and kurinji flowers'],
  ['Bishnupur terracotta temple', 'Bengal tiger', 'Kolkata yellow taxi', 'Sundarbans mangroves'],
]
const rimSlots = [
  { angle: -71, width: 20, sprite: 0 },
  { angle: -41, width: 22, sprite: 1 },
  { angle: -11, width: 26, sprite: null },
  { angle: 29, width: 23, sprite: 2 },
  { angle: 66, width: 21, sprite: 3 },
]

function rimPosition(angle: number) {
  const radians = angle * Math.PI / 180
  return {
    left: `${50 + 49.5 * Math.sin(radians)}%`,
    top: `${100 - 99 * Math.cos(radians)}%`,
  }
}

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

function RimSprite({ name, index, alt }: { name: string; index: number; alt: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span role="img" aria-label={alt} className="grid size-full place-items-center text-rust"><Icon name="spark" /></span> :
    <svg role="img" aria-label={alt} viewBox={`${index * 320} 0 320 320`} className="block size-full overflow-hidden">
      <image href={art(name)} width="1280" height="320" onError={() => setFailed(true)} />
    </svg>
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
  const current = useRef(0)
  const rim = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)
  const stopCount = stops.length - 1

  useEffect(() => {
    for (const stop of stops.slice(1)) {
      for (const layer of ['arc', 'rim']) new Image().src = art(`${layer}-${stop.id}`)
    }
  }, [])

  function paintRim(stage: HTMLDivElement, chapter: number) {
    const offset = chapter - Math.round(chapter)
    stage.style.setProperty('--journey-angle', `${-chapter * turn}deg`)
    stage.style.setProperty('--rim-ink', String(Math.min(1, (0.5 - Math.abs(offset)) * 11)))
    rim.current.forEach((node, index) => {
      if (!node) return
      const { left, top } = rimPosition(rimSlots[index].angle - offset * 13)
      node.style.left = left
      node.style.top = top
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
    <section id="explore" ref={section} className="relative h-[435svh] motion-reduce:h-auto" aria-label="Explore India">
      <div ref={frame} className="sticky top-0 isolate h-[100svh] overflow-hidden bg-cream text-ink [--arc-height:min(85vw,49svh)] [--disc:min(79vw,430px)] md:[--arc-height:calc(var(--disc)*.5)] md:[--disc:min(72vw,83svh,780px)] motion-reduce:relative">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.16] mix-blend-multiply [background-image:url(/art/grain.svg)]" />
        <JourneyNav />
        <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center gap-3 px-5 pt-[clamp(5.1rem,15svh,9rem)] text-center">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm font-bold tracking-[.13em] text-rust uppercase">{stops[active].region}</p>
            <h1 className={`mt-1.5 text-[clamp(2.35rem,5vw,4.6rem)] leading-[.97] font-normal tracking-[-1px] ${stops[active].id === 'kerala' ? 'font-antic-didone' : 'font-journey-heading'}`}>{stops[active].name}</h1>
            <p className="mx-auto mt-2.5 max-w-[38ch] text-sm leading-snug">{stops[active].intro}</p>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Journey navigation">
            <button type="button" aria-label="Previous destination" disabled={active === 0} onClick={() => go(active - 1)} className="grid size-11 place-items-center rounded-full border border-rust/50 text-center text-rust transition-colors hover:bg-[#deddf5] disabled:opacity-50"><Icon name="left" /></button>
            <button type="button" aria-label="Next destination" disabled={active === stopCount} onClick={() => go(active + 1)} className="grid size-11 place-items-center rounded-full bg-rust text-cream transition-colors hover:bg-ink disabled:opacity-50"><Icon name="right" /></button>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-[1] h-[var(--arc-height)] w-[var(--disc)] -translate-x-1/2 overflow-hidden bg-[#dfc8ad] [border-radius:50%_50%_0_0/100%_100%_0_0]" aria-hidden="true">
          <svg viewBox="0 0 800 400" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M12 400a388 388 0 0 1 776 0" fill="none" stroke="#50456b" strokeWidth="22" />
            <path d="M23 400a377 377 0 0 1 754 0" fill="none" stroke="#795f6c" strokeWidth="1.2" />
            <circle cx="400" cy="400" r="388" fill="none" stroke="#ffe093" strokeWidth="2" strokeDasharray="8 11" style={{ transformOrigin: '400px 400px', transform: 'rotate(var(--journey-angle, 0deg))' }} />
          </svg>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-[2] h-[var(--arc-height)] w-[var(--disc)] -translate-x-1/2 [opacity:var(--rim-ink,1)]">
          {rimSlots.map(({ angle, width, sprite }, i) => <div key={angle} ref={(node) => { rim.current[i] = node }} style={{ ...rimPosition(angle), width: `${width}%` }} className="absolute aspect-square -translate-x-1/2 -translate-y-full">
            {sprite === null
              ? <Art key={active} name={`rim-${stops[active].id}`} alt={rimNames[active]} eager className="size-full object-contain object-bottom" />
              : <RimSprite key={active} name={`arc-${stops[active].id}`} index={sprite} alt={rimDetails[active][sprite]} />}
          </div>)}
        </div>
        <Art name="rim-rickshaw" alt="An illustrated yellow and periwinkle auto rickshaw on the road" eager className="pointer-events-none absolute bottom-[calc(var(--arc-height)*.94)] left-[52%] z-[3] aspect-[1.36] w-[calc(var(--disc)*.18)] -translate-x-1/2 object-contain object-bottom" />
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
              <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[.91] font-black tracking-[-.067em]">Take a <span className="text-rust">detour.</span></h2>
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
              <h2 className="font-display text-[clamp(3.2rem,6vw,6rem)] leading-[.9] font-black tracking-[-.065em]">So, where <span className="block text-rust">to next?</span></h2>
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
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="font-display text-xl font-bold">The best stories happen along the way.</p><a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-sun">Back to top <Icon name="diagonal" className="size-4" /></a></div>
        </div>
      </footer>
      {selected && <Modal onClose={() => setDetails(null)}>
        <Art name={`field-${selected.id}`} alt={landscapes[details!]} className="aspect-[2] w-full object-cover" />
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
        <Art name={`field-${tripStop.id}`} alt="" className="aspect-[2.4] w-full object-cover" />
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
