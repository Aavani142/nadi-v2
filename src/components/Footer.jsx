import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { logos, nav, navHref, org, contact, ctas } from '../data/nadi.js'
import { useAnchorClick } from '../lib/anchors.js'
import { PillLink } from './ui.jsx'
import { ridge, SeamDefs } from './PaperSeam.jsx'

export default function Footer() {
  const onAnchor = useAnchorClick()
  const year = new Date().getFullYear()
  const col = 'eyebrow mb-3 text-[#E9D47E]'
  const item = 'inline-flex min-h-[32px] items-center text-[14px] text-ivory/75 transition-colors hover:text-white'

  return (
    <footer className="relative -mt-[clamp(40px,5vw,80px)] text-ivory">
      <SeamDefs />
      {/* the last sheet of paper: the footer rises as the landing's far hills, deep dusk */}
      <div aria-hidden="true" className="pointer-events-none relative h-[clamp(40px,5vw,80px)]">
        <svg viewBox="0 0 1600 110" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d={ridge(41, 20, 70).d} fill="#2B4268" opacity=".6" /></svg>
        <svg viewBox="0 0 1600 110" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[78%] w-full"><path d={ridge(17, 30, 92).d} fill="#183D31" /></svg>
      </div>
      <div className="relative isolate -mt-px overflow-hidden bg-[#183D31] pb-6">
        <div className="frame relative">
          {/* one line of invitation: work with NADI, write to us, or give */}
          <div className="grid gap-6 border-b border-white/10 pb-9 pt-2 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p className="folio flex items-center gap-3 text-[#E9D47E]"><span>Volunteer, partner or donate</span><span aria-hidden="true" className="h-px w-10 bg-current opacity-50" /></p>
              <h2 className="display mt-3 uppercase leading-[0.9] text-white text-[clamp(2rem,4.2vw,3.4rem)]" style={{ fontVariationSettings: "'wdth' 74" }}>Work with NADI.</h2>
              <a href={`mailto:${contact.email}`} className="group mt-4 inline-flex items-center gap-2 border-b border-white/60 pb-1 font-display text-[clamp(1rem,1.6vw,1.3rem)] font-bold break-all text-white transition-colors hover:border-[#E9D47E] hover:text-[#E9D47E] sm:break-normal">
                {contact.email} <ArrowUpRight className="h-[0.9em] w-[0.9em] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.4} />
              </a>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <PillLink to="/donate" variant="ivory">Donate</PillLink>
              <PillLink href={ctas.volunteer.href} variant="ghost">{ctas.volunteer.label}</PillLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-white/10 py-8 lg:grid-cols-12 lg:gap-8 lg:py-9">
            <div className="col-span-2 lg:col-span-4">
              <a href="#top" onClick={(e) => onAnchor(e, '#top')} className="inline-block" aria-label="NADI Foundation — back to top">
                <img src={logos.onDark} alt="NADI Foundation" loading="lazy" className="h-11 w-auto sm:h-12" />
              </a>
              <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-ivory/70">{org.intro}</p>
            </div>

            <nav aria-label="Footer" className="col-span-2 lg:col-span-3 lg:col-start-6">
              <p className={col}>Explore</p>
              <ul className="grid grid-cols-2 gap-x-6">
                {nav.map((n) => (
                  <li key={n.id}>
                    {n.page
                      ? <Link to={n.path} className={item}>{n.label}</Link>
                      : <a href={navHref(n)} onClick={(e) => onAnchor(e, navHref(n))} className={`${item} ${n.cta ? '!text-[#E9D47E]' : ''}`}>{n.label}</a>}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-2">
              <p className={col}>Contact</p>
              <ul>
                <li><a href={`tel:+91${contact.phone}`} className={item}>{contact.phoneDisplay}</a></li>
                <li><a href={`https://${contact.website}`} target="_blank" rel="noopener noreferrer" className={item}>{contact.website}</a></li>
                {contact.socials.map((s) => (
                  <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>{s.label} · {s.handle}</a></li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className={col}>Visit</p>
              <address className="text-[14px] not-italic leading-relaxed text-ivory/70">
                {contact.address.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
              <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[36px] items-center gap-1.5 text-[13.5px] font-semibold text-white">
                Open in Maps <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-5 text-[12px] text-ivory/70 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <p className="font-display text-[15px] font-bold tracking-[-0.01em] text-white">
              Equity <span aria-hidden="true" className="text-[#E9D47E]">·</span> Equality <span aria-hidden="true" className="text-[#E9D47E]">·</span> Innovation
            </p>
            <p>© {year} NADI Foundation · Reg. No. TVM/TC/668/2022 · NGO Darpan KL/2023/0345250 · ISO 9001:2015 · 12A &amp; 80G certified</p>
            <a href="#top" onClick={(e) => onAnchor(e, '#top')} className="inline-flex min-h-[40px] items-center gap-2 font-semibold text-ivory/80 hover:text-white">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
