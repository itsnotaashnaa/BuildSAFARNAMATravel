import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import keralaPanorama from './assets/panorama-kerala.webp'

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
const panoramaSrc = (id: string) => id === 'kerala' ? keralaPanorama : art(`panorama-${id}`)
const landscapes = [
  'The Gateway of India on a quiet waterfront, with Mumbai’s skyline fading into the haze',
  'The terracotta gopurams of Meenakshi Temple rising against a cream sky',
  'India Gate with Mughal domes and pavilions softened by dust in the distance',
  'The repeating sandstone arches of Hawa Mahal, with a distant hill fort in the haze',
  'A woven-roof houseboat on still Kerala backwaters, with coconut palms along the bank',
  'Howrah Bridge over the Hooghly beside Kolkata’s heritage buildings and a tram',
]
const action = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-2.5 text-sm font-bold transition-colors'
const label = 'text-sm font-bold uppercase tracking-[.17em]'
const turn = 180
const panoramaDescriptions = [
  'A Mumbai local train passes the Sahyadri foothills and the Gateway of India, with a giant squirrel by the coast.',
  'A peacock stands among banana leaves near the Meenakshi and Shore temples, with Marina Beach on the other side.',
  'The Red Fort, India Gate and Qutub Minar sit among Delhi’s bougainvillea and jamun trees.',
  'A camel caravan crosses the dunes below Amber Fort, Hawa Mahal and a stepwell, with a desert fox nearby.',
  'A houseboat drifts between coconut palms, the Western Ghats and a kingfisher in the Kerala backwaters.',
  'A Bengal tiger prowls the mangroves beside the Hooghly River, across from Howrah Bridge and a Kolkata taxi.',
]

function Icon({ name, className = 'size-5' }: { name: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'chakra' ? <>
        <circle cx="12" cy="12" r="10.25" strokeWidth="1.25" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d="M12 9.5V2" strokeWidth=".67" transform={`rotate(${i * 15} 12 12)`} />)}
        <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
      </> :
        name === 'spark' ? <path d="M12 1.5c.8 6.8 3.7 9.7 10.5 10.5-6.8.8-9.7 3.7-10.5 10.5C11.2 15.7 8.3 12.8 1.5 12 8.3 11.2 11.2 8.3 12 1.5Z" fill="currentColor" stroke="none" /> :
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

function DestinationPlate({ index }: { index: number }) {
  const [failed, setFailed] = useState(false)
  const alt = landscapes[index]
  return failed
    ? <div className="grid aspect-[3/2] w-full place-items-center bg-journal-sand p-4 text-center text-sm" role="img" aria-label={`${alt}. Illustration unavailable.`}>Illustration unavailable</div>
    : <img src={art(`journal-${stops[index].id}`)} alt={alt} width={1440} height={960} loading="lazy" onError={() => setFailed(true)} className="block h-auto w-full bg-journal-sand" />
}

const journalLink = 'inline-flex min-h-11 w-fit items-center gap-2.5 text-sm font-bold text-journal-vermilion underline decoration-1 underline-offset-[5px] transition-colors hover:text-journal-espresso'

function DestinationCard({ index, onExplore }: { index: number; onExplore: () => void }) {
  const stop = stops[index]
  const wide = index % 4 === 0 || index % 4 === 3
  return (
    <article className={`min-w-0 ${wide ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-14'}`} aria-labelledby={`destination-${stop.id}`}>
      <DestinationPlate index={index} />
      <div className="mt-5 border-t border-journal-sand pt-4 sm:mt-6 sm:pt-5">
        <p className="text-sm font-bold uppercase tracking-[.15em] text-journal-vermilion">{stop.region}</p>
        <h3 id={`destination-${stop.id}`} className="mt-2 font-display text-[clamp(2.5rem,4.4vw,4.65rem)] leading-none tracking-[-.045em]">{stop.name}</h3>
        <p className="mt-3 max-w-[44ch] text-base leading-relaxed">{stop.intro}</p>
        <ul className="mt-5 grid gap-2 text-sm leading-relaxed">
          {stop.things.map((thing) => <li key={thing} className="flex items-start gap-2.5"><Icon name="chakra" className="mt-[3px] size-3.5 shrink-0 text-journal-vermilion" />{thing}</li>)}
        </ul>
        <button type="button" aria-haspopup="dialog" aria-label={`Explore destination: ${stop.name}`} onClick={onExplore} className={`${journalLink} mt-4`}>
          Explore destination <Icon name="diagonal" className="size-4 shrink-0" />
        </button>
      </div>
    </article>
  )
}

function Panorama({ src, initial, register }: { src: string; initial: boolean; register: (node: SVGGElement | null) => void }) {
  const [failed, setFailed] = useState(false)
  return <g ref={register} visibility={initial ? 'visible' : 'hidden'} clipPath="url(#panorama-sector)">
    {failed
      ? <g><path d="M26 502v-2a474 474 0 0 1 948 0v2h-243v-2a231 231 0 0 0-462 0v2Z" fill="#9285a6" /><text x="500" y="149" textAnchor="middle" fill="#211831" fontSize="21">Illustration unavailable</text></g>
      : <image href={src} width="1000" height="640" onError={() => setFailed(true)} />}
  </g>
}

function Wordmark({ name = 'SAFARNAMA' }: { name?: string }) {
  return <a href="#top" aria-label={`${name} home`} className="inline-flex min-h-11 items-center gap-2 font-display text-[25px] tracking-[-.025em]">{name}</a>
}

function JourneyNav() {
  const [menu, setMenu] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-4 pt-[env(safe-area-inset-top)] sm:px-5 md:px-10" onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) { setMenu(false); trigger.current?.focus() }
    }}>
      <div className="relative mx-auto flex max-w-[1480px] items-center justify-between gap-4 border-b border-rust/25 py-2 md:py-3">
        <Wordmark name="SAFARCHA" />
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

  useEffect(() => {
    for (const stop of stops.slice(1)) new Image().src = panoramaSrc(stop.id)
  }, [])

  function paintRim(stage: HTMLDivElement, chapter: number) {
    const outgoing = Math.floor(chapter)
    stage.style.setProperty('--journey-angle', `${-chapter * turn}deg`)
    stage.style.setProperty('--seam-opacity', chapter > outgoing ? '1' : '0')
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
            <path d="M20.8 400a379.2 379.2 0 0 1 758.4 0Z" fill="#dfc8ad" />
          </svg>
          <svg viewBox="0 0 1000 500" role="img" aria-label={panoramaDescriptions[active]} className="absolute inset-0 size-full">
            <defs><clipPath id="panorama-sector"><rect width="1000" height="502" /></clipPath></defs>
            {stops.map((stop, index) => <Panorama key={stop.id} src={panoramaSrc(stop.id)} initial={index === 0} register={(node) => { sectors.current[index] = node }} />)}
            <path d="M27 500H269M731 500H973" fill="none" stroke="#fff" strokeWidth="3.5" vectorEffect="non-scaling-stroke" style={{ opacity: 'var(--seam-opacity, 0)', transformOrigin: '500px 500px', transform: 'rotate(var(--journey-angle, 0deg))' }} />
          </svg>
          <svg viewBox="0 0 800 400" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M225 400a175 175 0 0 1 350 0" fill="none" stroke="#50456b" strokeWidth="29" />
            <path d="M211 400a189 189 0 0 1 378 0M239 400a161 161 0 0 1 322 0" fill="none" stroke="#aa8980" strokeWidth="1.5" />
            <circle cx="400" cy="400" r="175" fill="none" stroke="#ffe093" strokeWidth="1.7" strokeDasharray="8 11" style={{ transformOrigin: '400px 400px', transform: 'rotate(var(--journey-angle, 0deg))' }} />
          </svg>
        </div>
        <Art name="rim-rickshaw" alt="An illustrated yellow and periwinkle auto rickshaw driving through the region" eager className="pointer-events-none absolute bottom-[calc(var(--arc-height)*.39)] left-[var(--wheel-center)] z-[3] aspect-[1.36] w-[calc(var(--disc)*.26)] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_5px_7px_rgba(33,24,49,0.55)]" />
      </div>
    </section>
  )
}

function Modal({ children, onClose, editorial = false }: { children: ReactNode; onClose: () => void; editorial?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => { dialog.close() }
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }} className={`fixed inset-x-0 top-auto bottom-0 mx-auto max-h-[88dvh] w-full max-w-none overflow-hidden p-0 sm:inset-0 sm:m-auto ${editorial ? 'bg-journal-cream text-journal-espresso backdrop:bg-journal-espresso/75 sm:w-[min(92vw,640px)]' : 'rounded-t-3xl bg-cream text-ink shadow-2xl backdrop:bg-[#211635]/80 sm:w-[min(92vw,560px)] sm:rounded-3xl'}`}>
    <div className="relative">
      <button type="button" autoFocus aria-label="Close" onClick={onClose} className={`absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full ${editorial ? 'bg-journal-cream text-journal-espresso hover:bg-journal-sand' : 'bg-cream text-ink hover:bg-sun'}`}><Icon name="close" /></button>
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
        <section id="destinations" aria-labelledby="destinations-title" className="bg-journal-cream text-journal-espresso">
          <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-8 md:py-24 lg:px-14 lg:py-28">
            <header className="mb-9 grid items-end gap-5 border-b border-journal-vermilion pb-7 md:mb-13 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] md:gap-8 lg:pb-9">
              <h2 id="destinations-title" className="font-display text-[clamp(3.25rem,9vw,9rem)] leading-[.95] tracking-[-.055em]">Take a <span className="text-journal-vermilion">detour.</span></h2>
              <p className="max-w-[31ch] text-base leading-relaxed md:pb-1 lg:text-lg">Six stops, six different worlds. Pick a place and see what’s waiting just around the corner.</p>
            </header>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:items-start lg:gap-x-14 lg:gap-y-20">
              {stops.map((stop, i) => <DestinationCard key={stop.id} index={i} onExplore={() => setDetails(i)} />)}
            </div>
          </div>
        </section>
        <section id="plan" className="relative isolate bg-[#d8c2f0] text-ink">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-25 [background-image:url(/art/grain.svg)]" />
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] md:items-center md:px-12 md:py-24">
            <div>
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
      {selected && <Modal editorial onClose={() => setDetails(null)}>
        <DestinationPlate index={details!} />
        <div className="p-6 md:p-8">
          <p className={`${label} text-journal-vermilion`}>{selected.region}</p>
          <h2 id="dialog-title" className="mt-1 font-display text-4xl tracking-[-.02em]">{selected.name}</h2>
          <p className="mt-3">{selected.intro}</p>
          <h3 className="mt-5 font-bold">Three reasons to stop</h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5">{selected.things.map((thing) => <li key={thing}>{thing}</li>)}</ol>
          <a href="#plan" onClick={() => { setDestination(selected.id); setDetails(null) }} className={`${journalLink} mt-5`}>Plan this trip <Icon name="right" className="size-4" /></a>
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
