import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react'
import { gsap, useGsap } from '../lib/gsap.js'
import { CountUp } from '../lib/Motion.jsx'
import { Img, PillLink, SdgChips, StepPath } from '../components/ui.jsx'
import PaperSeam, { SeamDefs } from '../components/PaperSeam.jsx'
import Locator from '../components/keralamap/Locator.jsx'
import ProjectLineArt from '../components/motion/ProjectLineArt.jsx'
import ProjectHero, { Print } from '../components/project/ProjectHero.jsx'
import { PROJECTS, projectBySlug } from '../data/projects.js'
import { instagramPosts, stories, sdgColors, sdgNames } from '../data/nadi.js'
import { SDG_CONTRIBUTION } from '../data/sdg.js'
import { EVENTS } from '../data/events.js'
import { dateParts } from '../components/events/eventUtils.jsx'

/**
 * A page per initiative. It opens on the project's own colour with its continuous-line drawing, then
 * lays out everything NADI's records say about it — what it does, where, its figures and goals, its
 * photographs and what has happened — in compact bands, each about a screen tall.
 * Every fact comes from data/projects.js (which restates nadi.js, places.js, sdg.js and events.js).
 */
const handle = (url) => url?.match(/instagram\.com\/([^/]+)/)?.[1]
const TILT = [-3, 2, -1.5, 3, -2.5, 1.5, -1]

function Label({ children, className = '' }) {
  return <p className={`font-serif text-[16px] italic leading-none ${className}`}>{children}</p>
}

export default function Project() {
  const { slug } = useParams()
  const p = projectBySlug(slug)
  const ref = useRef(null)

  useEffect(() => { if (p) document.title = `${p.name} — NADI Foundation` }, [p])

  useGsap(ref, () => {
    // the opening: one quick, ordered sequence while the drawing is made
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from('.pj-word', { yPercent: 110, duration: 0.9, stagger: 0.06 }, 0)
      .from('.pj-in', { y: 14, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0.15)
      .from('.pj-hero .pj-print', { y: -28, autoAlpha: 0, rotate: '+=7', scale: 0.94, duration: 0.9, stagger: 0.1, ease: 'back.out(1.6)' }, 0.5)
      .fromTo('.pj-hero .pj-img', { scale: 1.2, filter: 'grayscale(1)' }, { scale: 1, filter: 'grayscale(0)', duration: 1.2, stagger: 0.1 }, 0.5)
      .from('.pj-fact', { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.7)

    const st = (trigger, start = 'top 85%') => ({ trigger, start, once: true })
    gsap.utils.toArray('.pj-reveal').forEach((el) => {
      gsap.from(el, { y: 22, autoAlpha: 0, duration: 0.8, ease: 'expo.out', scrollTrigger: st(el, 'top 90%') })
    })
    // what it does: each item's rule is drawn across, then its words follow
    gsap.utils.toArray('.pj-work').forEach((list) => {
      const t = gsap.timeline({ scrollTrigger: st(list) })
      t.from(list.querySelectorAll('.pj-rule'), { scaleX: 0, transformOrigin: '0 50%', duration: 0.7, stagger: 0.08, ease: 'power3.inOut' })
        .from(list.querySelectorAll('.pj-wtext'), { y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: 'expo.out' }, 0.25)
    })
    // figures rise out of their rows; goal rows slide in after them
    gsap.utils.toArray('.pj-figs').forEach((row) => {
      gsap.from(row.querySelectorAll('.pj-fig'), { yPercent: 60, autoAlpha: 0, duration: 0.8, stagger: 0.07, ease: 'expo.out', scrollTrigger: st(row) })
    })
    gsap.utils.toArray('.pj-goal').forEach((el, k) => {
      gsap.from(el, { x: -24, autoAlpha: 0, duration: 0.7, delay: k * 0.06, ease: 'expo.out', scrollTrigger: st(el.parentElement) })
    })
    // the contact sheet: prints are dealt onto the table, each settling at its own angle
    gsap.utils.toArray('.pj-sheet').forEach((sheet) => {
      gsap.from(sheet.querySelectorAll('.pj-shot'), { y: 60, x: -30, rotate: -12, autoAlpha: 0, duration: 0.8, stagger: 0.07, ease: 'back.out(1.4)', scrollTrigger: st(sheet) })
    })
    gsap.utils.toArray('.pj-row').forEach((el) => {
      gsap.from(el, { y: 20, autoAlpha: 0, duration: 0.7, ease: 'expo.out', scrollTrigger: st(el, 'top 92%') })
    })
  }, [slug])

  if (!p) return <Navigate to="/work" replace />

  const i = PROJECTS.indexOf(p)
  const next = PROJECTS[(i + 1) % PROJECTS.length]
  const ig = p.instagram
  const igHandle = handle(ig) || 'nadi.india'
  const igUrl = ig || 'https://www.instagram.com/nadi.india/'
  const posts = instagramPosts.filter((x) => x.account === igHandle).slice(0, 4)
  const name = p.name.toLowerCase()
  const events = EVENTS.filter((e) => e.initiative === p.key || e.location?.toLowerCase().includes(name))
  const notes = [stories.featured, ...stories.grid].filter((s) => s.tag.toLowerCase().includes(name))
  const field = [
    ...events.map((e) => ({ id: e.id, photo: e.image, when: dateParts(e.date)?.full || e.dateLabel, title: e.title, text: e.description, where: e.location, href: e.instagram })),
    ...notes.map((s) => ({ id: s.title, photo: s.photo, when: s.tag.replace(/^.*·\s*/, ''), title: s.title, text: s.text })),
  ]
  const tone = p.dark ? 'text-[#F7F5EF]' : 'text-[#183D31]'
  const rule = p.dark ? 'border-[#F7F5EF]/20' : 'border-[#183D31]/15'
  const mark = p.dark ? '#164B72' : p.accent

  return (
    <main id="main" ref={ref} key={slug}>
      <SeamDefs />

      {/* ── opening, in the project's own colour, with its line drawing ── */}
      <section id="top" aria-labelledby="pj-title" className={`pj-hero relative overflow-hidden pb-8 pt-[clamp(96px,12svh,128px)] ${tone}`} style={{ background: p.ground }}>
        <ProjectHero p={p} />

        {/* the record, at a glance */}
        <dl className={`frame mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-5 lg:grid-cols-4 lg:gap-x-8 ${rule}`}>
          <div className="pj-fact col-span-2 sm:col-span-1">
            <dt><Label className="opacity-75">Where</Label></dt>
            <dd className="mt-3"><Locator ids={p.where.map(([id]) => id)} label={p.where.map(([, l]) => l).join(' & ')} dark={p.dark} className="rounded-[10px]" /></dd>
          </div>
          <div className="pj-fact col-span-2 sm:col-span-1">
            <dt><Label className="opacity-75">Towards the Global Goals</Label></dt>
            <dd className="mt-3"><SdgChips list={p.sdgs} size="sm" light={p.dark} /></dd>
          </div>
          <div className="pj-fact">
            <dt><Label className="opacity-75">{p.partner ? 'In collaboration with' : 'Area of work'}</Label></dt>
            <dd className="mt-3 text-[15px] font-bold leading-snug">{p.partner || p.theme}</dd>
            {p.partner && <dd className="mt-1 text-[14px] opacity-75">{p.theme}</dd>}
            <dd className="mt-1 text-[14px] opacity-75">An initiative of NADI Foundation</dd>
          </div>
          <div className="pj-fact">
            <dt><Label className="opacity-75">Follow the work</Label></dt>
            <dd className="mt-3">
              <a href={igUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[15px] font-bold hover:underline">
                <Instagram size={17} aria-hidden="true" />@{igHandle}<ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </dd>
            <dd className="mt-1 text-[14px] opacity-75">{ig ? `${p.name}'s own account` : "Shared on NADI's account"}</dd>
          </div>
        </dl>
      </section>
      <PaperSeam to="#F7F5EF" seed={51} />

      {/* ── what it does ── */}
      <section aria-labelledby="pj-about" className="g-ivory py-[clamp(48px,6vw,80px)]">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Label className="pj-reveal text-accent">About the project</Label>
            <h2 id="pj-about" className="pj-reveal display fs-h2 mt-3 leading-[1] text-heading">What {p.name} does</h2>
            <p className="pj-reveal mt-5 text-[16px] leading-[1.7] text-fg/80">{p.body || p.lede}</p>
            {p.milestone && (
              <p className="pj-reveal mt-6 border-l-[3px] pl-4 text-[15px] font-semibold leading-snug text-heading" style={{ borderColor: mark }}>
                <span className="block font-serif text-[14px] font-normal italic text-fg/65">Milestone</span>{p.milestone}
              </p>
            )}
            {p.flow && (
              <div className="pj-reveal mt-8">
                <Label className="text-fg/65">How young people move through it</Label>
                <StepPath steps={p.flow} label="Steps" className="mt-3 !max-w-[420px]" />
              </div>
            )}
          </div>
          <ul className="pj-work grid content-start gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-7">
            {p.work.map(([what, detail]) => (
              <li key={what}>
                <span className="pj-rule block h-[2px] w-full" style={{ background: mark }} />
                <div className="pj-wtext">
                  <h3 className="display mt-4 text-[1.4rem] leading-tight text-heading">{what}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-fg/75">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── figures and goals ── */}
      <PaperSeam to="#183D31" seed={52} />
      <section aria-labelledby="pj-goals" className="relative overflow-hidden bg-[#183D31] py-[clamp(48px,6vw,80px)] text-[#F7F5EF]">
        <ProjectLineArt slug={p.slug} mode="scroll" color="#E9D47E" paper="#183D31" className="absolute -right-[4%] top-[6%] hidden h-[70%] w-[50%] opacity-[0.16] lg:block" />
        <div className="frame relative">
          {p.stats && (
            <>
              <Label className="pj-reveal text-[#E9D47E]">{p.name} at a glance, from the Annual Report 2025–2026</Label>
              <ul className={`pj-figs mt-6 grid grid-cols-2 gap-x-6 gap-y-8 ${p.stats.length > 4 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'}`}>
                {p.stats.map((s) => (
                  <li key={s.l} className="overflow-hidden border-l border-[#F7F5EF]/20 pl-4">
                    <div className="pj-fig">
                      <p className="display text-[clamp(2.2rem,3.4vw,3rem)] leading-none text-[#E9D47E]"><CountUp to={s.v} suffix={s.s} duration={1.4} /></p>
                      <p className="mt-2 text-[13.5px] font-semibold leading-snug text-[#F7F5EF]/80">{s.l}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2 id="pj-goals" className={`pj-reveal display fs-h3 leading-[1.05] ${p.stats ? 'mt-14' : ''}`}>How {p.name} serves the Global Goals</h2>
          <ul className="mt-6 grid gap-3 lg:grid-cols-2">
            {p.sdgs.map((n) => (
              <li key={n} className="pj-goal flex items-stretch gap-4 bg-[#F7F5EF]/[0.06] p-3 pr-5">
                <span className="flex min-h-[64px] w-[64px] shrink-0 flex-col justify-between p-1.5 text-white" style={{ background: sdgColors[n] }}>
                  <span className="text-[9px] font-bold opacity-85">SDG</span>
                  <span className="font-display text-[1.6rem] leading-none">{n}</span>
                </span>
                <span className="self-center">
                  <span className="block text-[14.5px] font-bold">{sdgNames[n]}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-[#F7F5EF]/75">{SDG_CONTRIBUTION[p.key]?.[n] || p.lede}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── photographs, as a contact sheet of small prints ── */}
      <PaperSeam to="#ECE6D6" seed={53} />
      <section aria-labelledby="pj-photos" className="bg-[#ECE6D6] py-[clamp(48px,6vw,80px)] text-[#212D34]">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <Label className="pj-reveal text-[#A84E42]">Photographs</Label>
            <h2 id="pj-photos" className="pj-reveal display fs-h3 mt-3 leading-[1.05]">Inside {p.name}</h2>
            <p className="pj-reveal mt-3 text-[14.5px] leading-relaxed text-[#212D34]/70">{p.photos.length} moments from the project, as documented by NADI Foundation.</p>
          </div>
          <ul className="pj-sheet grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 lg:col-span-9 lg:flex lg:justify-end">
            {p.photos.map(([photo, caption], k) => (
              <li key={caption} className="pj-shot relative lg:-ml-3 lg:w-[clamp(120px,11vw,168px)] lg:shrink-0 lg:first:ml-0 lg:hover:z-10" style={{ zIndex: k % 2 ? 1 : 2 }}>
                <Print photo={photo} caption={caption} rotate={TILT[k % TILT.length]} sizes="(min-width:1024px) 12vw, 44vw" className="transition-transform duration-300 hover:-translate-y-2" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── from the field, Instagram and press ── */}
      <PaperSeam to="#F7F5EF" seed={54} />
      <section aria-labelledby="pj-field" className="g-ivory py-[clamp(48px,6vw,80px)]">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Label className="pj-reveal text-accent">From the field</Label>
            <h2 id="pj-field" className="pj-reveal display fs-h3 mt-3 leading-[1.05] text-heading">What has happened</h2>
            <ul className="mt-6">
              {field.map((f) => {
                const Tag = f.href ? 'a' : 'div'
                return (
                  <li key={f.id} className="pj-row border-t border-fg/10 last:border-b">
                    <Tag {...(f.href ? { href: f.href, target: '_blank', rel: 'noopener noreferrer' } : {})} className="group grid grid-cols-[76px_1fr] gap-4 py-3 sm:grid-cols-[88px_1fr]">
                      <span className="block aspect-square overflow-hidden bg-fg/5">{f.photo && <Img photo={f.photo} sizes="110px" className="transition-transform duration-500 group-hover:scale-105" />}</span>
                      <span>
                        <span className="block text-[12.5px] font-bold" style={{ color: mark }}>{f.when}</span>
                        <span className="display mt-1 block text-[1.2rem] leading-tight text-heading">{f.title}{f.href && <ArrowUpRight size={15} className="ml-1 inline align-baseline opacity-60" />}</span>
                        <span className="mt-1 line-clamp-2 text-[14px] leading-snug text-fg/70">{f.text}</span>
                        {f.where && <span className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-fg/55"><MapPin size={12} aria-hidden="true" />{f.where}</span>}
                      </span>
                    </Tag>
                  </li>
                )
              })}
              {field.length === 0 && <li className="pj-row border-t border-fg/10 py-4 text-[15px] text-fg/70">New updates from {p.name} are posted on Instagram first.</li>}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="pj-reveal bg-[#164B72] p-6 text-[#F7F5EF]">
              <p className="inline-flex items-center gap-2 font-serif text-[16px] italic text-[#E9D47E]"><Instagram size={15} aria-hidden="true" />On Instagram</p>
              <p className="display mt-2 break-words text-[1.7rem] leading-tight">@{igHandle}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#F7F5EF]/75">
                {ig ? `${p.name} posts its sessions, campaigns and updates on its own account.` : `${p.name} updates are shared on NADI Foundation's account.`}
              </p>
              {posts.length > 0 && (
                <ul className="mt-4">
                  {posts.map((x) => (
                    <li key={x.url} className="border-t border-[#F7F5EF]/15">
                      <a href={x.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-[44px] items-center justify-between gap-4 py-2 text-[14px]">
                        <span><span className="font-bold">{x.type}</span><span className="text-[#F7F5EF]/60">, posted {x.date}</span></span>
                        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <PillLink href={igUrl} external variant="ivory" className="mt-5">Open @{igHandle}</PillLink>
            </div>

            {p.press && (
              <div className="mt-8">
                <Label className="pj-reveal text-[#A84E42]">In the press</Label>
                <ul className="pj-sheet mt-4 grid grid-cols-4 gap-3">
                  {p.press.map((c, k) => (
                    <li key={c.src} className="pj-shot" style={{ rotate: `${[-2, 1.5, -1, 2][k % 4]}deg` }}>
                      <div className="bg-white p-1.5 shadow-[0_8px_18px_rgba(33,45,52,.15)]"><div className="aspect-[3/4] overflow-hidden"><Img photo={c} sizes="120px" className="object-top" /></div></div>
                    </li>
                  ))}
                </ul>
                <p className="pj-reveal mt-3 text-[13px] text-fg/60">Clippings on Kappiness, as collected in the Annual Report 2025–2026.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── next project ── */}
      <PaperSeam to={next.ground} seed={56} />
      <section aria-label="Next project" className={next.dark ? 'text-[#F7F5EF]' : 'text-[#183D31]'} style={{ background: next.ground }}>
        <Link to={`/work/${next.slug}`} className="group frame grid items-center gap-6 py-[clamp(40px,5vw,64px)] sm:grid-cols-[1fr_auto]">
          <span>
            <span className="block font-serif text-[16px] italic opacity-75">Next project</span>
            <span className="display fs-h2 mt-2 block leading-[1] transition-transform duration-500 group-hover:translate-x-2">{next.name}</span>
            <span className="mt-2 block text-[15px] font-semibold opacity-80">{next.focus}</span>
          </span>
          <span className="relative block h-[110px] w-[170px] overflow-hidden rounded-[12px] sm:h-[130px] sm:w-[200px]">
            <Img photo={next.photos[0][0]} sizes="200px" className="transition-transform duration-700 group-hover:scale-110" />
          </span>
        </Link>
      </section>
    </main>
  )
}
