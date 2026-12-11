import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { logos, nav, navHref, org, contact, ctas } from '../data/nadi.js'
import { useAnchorClick } from '../lib/anchors.js'
import { PillLink } from './ui.jsx'
import { ridge, SeamDefs } from './PaperSeam.jsx'

export default function Footer() {
  const onAnchor = useAnchorClick()
  const year = new Date().getFullYear()
  const col = 'eyebrow mb-5 text-[#F4B98A]'
  const item = 'inline-flex min-h-[40px] items-center text-[15px] text-ivory/75 transition-colors hover:text-white'

  return (
    <footer className="relative -mt-[clamp(40px,5vw,80px)] text-ivory">
      <SeamDefs />
      {/* the last sheet of paper: the footer rises as the landing's far hills, deep dusk */}
      <div aria-hidden="true" className="pointer-events-none relative h-[clamp(40px,5vw,80px)]">
        <svg viewBox="0 0 1600 110" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d={ridge(41, 20, 70).d} fill="#2B4268" opacity=".6" /></svg>
        <svg viewBox="0 0 1600 110" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[78%] w-full"><path d={ridge(17, 30, 92).d} fill="#1C3557" /></svg>
      </div>
      <div className="relative isolate -mt-px overflow-hidden bg-[#1C3557] pb-8">
        <div className="frame relative">
          <div className="grid gap-12 border-b border-white/10 pb-16 pt-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <a href="#top" onClick={(e) => onAnchor(e, '#top')} className="inline-block" aria-label="NADI Foundation — back to top">
                <img src={logos.onDark} alt="NADI Foundation" loading="lazy" className="h-16 w-auto sm:h-20" />
              </a>
              <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-ivory/75">{org.intro}</p>
              <dl className="mt-8 grid grid-cols-2 gap-6">
                <div><dt className="eyebrow text-[#F4B98A]">Vision</dt><dd className="mt-2 font-display text-xl font-bold leading-snug tracking-[-0.02em]">{org.vision}</dd></div>
                <div><dt className="eyebrow text-[#F4B98A]">Mission</dt><dd className="mt-2 font-display text-xl font-bold leading-snug tracking-[-0.02em]">{org.mission}</dd></div>
              </dl>
              <div className="mt-10 flex flex-wrap gap-3">
                <PillLink to="/donate" variant="ivory">Donate</PillLink>
                <PillLink href={ctas.volunteer.href} variant="ghost">{ctas.volunteer.label}</PillLink>
              </div>
            </div>

            <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
              <p className={col}>Explore</p>
              <ul className="grid gap-0.5">
                {nav.map((n) => (
                  <li key={n.id}>
                    {n.page
                      ? <Link to={n.path} className={item}>{n.label}</Link>
                      : <a href={navHref(n)} onClick={(e) => onAnchor(e, navHref(n))} className={`${item} ${n.cta ? '!text-[#F4B98A]' : ''}`}>{n.label}</a>}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-2">
              <p className={col}>Contact</p>
              <ul className="grid gap-0.5">
                <li><a href={`tel:+91${contact.phone}`} className={item}>{contact.phoneDisplay}</a></li>
                <li><a href={`mailto:${contact.email}`} className={`${item} break-all`}>{contact.email}</a></li>
                <li><a href={`https://${contact.website}`} target="_blank" rel="noopener noreferrer" className={item}>{contact.website}</a></li>
              </ul>
              <p className={`${col} mt-10`}>Follow</p>
              <ul className="grid gap-0.5">
                {contact.socials.map((s) => (
                  <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>{s.label} · {s.handle}</a></li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className={col}>Visit</p>
              <address className="text-[15px] not-italic leading-relaxed text-ivory/75">
                {contact.address.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
              <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-white">
                Open in Maps <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="grid gap-12 pb-6 pt-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-28">
            <div className="lg:col-span-12">
              <p className="folio flex items-center gap-3 text-[#F4B98A]"><span>Work with NADI</span><span aria-hidden="true" className="h-px w-10 bg-current opacity-50" /></p>
              <h2 className="display mt-6 uppercase leading-[0.86] text-[#FFF8EF] text-[clamp(3.1rem,14.5vw,8.6rem)] lg:text-[clamp(4rem,7.2vw,8.6rem)]" style={{ fontVariationSettings: "'wdth' 74" }}>
                Got a cause <br />worth <span className="accent normal-case text-[#F4B98A]">championing?</span>
              </h2>
              <a href={`mailto:${contact.email}`} className="group mt-10 inline-flex items-center gap-3 border-b-2 border-[#FFF8EF] pb-2 font-display text-[clamp(1.5rem,5vw,2.4rem)] font-extrabold uppercase tracking-[-0.02em] text-[#FFF8EF] transition-colors hover:border-[#F4B98A] hover:text-[#F4B98A]">
                Let's talk <ArrowUpRight className="h-[0.9em] w-[0.9em] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2.4} />
              </a>
            </div>
          </div>

          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-10 font-display text-[clamp(1.6rem,3.4vw,3rem)] font-bold tracking-[-0.03em] text-white">
            Equity <span aria-hidden="true" className="text-[#F4B98A]">·</span> Equality <span aria-hidden="true" className="text-[#F4B98A]">·</span> <span className="accent font-normal text-[#F4B98A]">Innovation</span>
          </p>
          <div className="flex flex-col gap-4 pt-8 text-[12.5px] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} NADI Foundation · Reg. No. TVM/TC/668/2022 · NGO Darpan KL/2023/0345250 · ISO 9001:2015 · 12A &amp; 80G certified</p>
            <a href="#top" onClick={(e) => onAnchor(e, '#top')} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ivory/80 hover:text-white">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
