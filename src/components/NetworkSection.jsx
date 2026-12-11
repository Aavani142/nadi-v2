import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { network } from '../data/network.js'
import { Reveal } from '../lib/Motion.jsx'
import PartnerWall from './PartnerWall.jsx'
import PaperBackdrop from './PaperBackdrop.jsx'
import ThreadHead from './thread/ThreadHead.jsx'

/** Our Network — the collaborators listed in the Annual Report: a drifting wall of their logos, then the key relationships. */
export default function NetworkSection({ n = '09', wall = true, full = false }) {
  const [tab, setTab] = useState(0)
  const group = network[tab]
  return (
    <section id="network" aria-label="Our Network" className="g-blue relative overflow-hidden pb-24 pt-24 sm:pt-32 lg:pb-36 lg:pt-40">
      <PaperBackdrop tone="dark" seed={9} />
      <div className="frame">
        {wall && <PartnerWall className="mt-16 lg:mt-24" />}

        {/* featured relationships documented in the report text */}
        <Reveal className="mt-16 grid gap-4 sm:grid-cols-3 [&>div]:rounded-[18px]">
          {[
            { k: 'Affiliation', v: 'Ministry of Youth Affairs and Sports', d: 'NADI Foundation is affiliated with the Ministry.', bg: 'bg-[#FCF8F1] text-[#1C3557]' },
            { k: 'Collaboration', v: 'HLL Lifecare Limited', d: 'EKATVA is implemented in collaboration with HLL Lifecare Limited.', bg: 'bg-[#FCF8F1] text-[#1C3557]' },
            { k: 'Youth platforms', v: 'NYKS · MY Bharat', d: 'Youth for Action connected young people with Nehru Yuva Kendra, NYKS and MY Bharat.', bg: 'bg-[#FCF8F1] text-[#1C3557]' },
          ].map((f) => (
            <div key={f.k} className={`${f.bg} p-6 sm:p-7`}>
              <p className="eyebrow text-[#B2583A]">{f.k}</p>
              <p className="mt-3 font-display text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">{f.v}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#2C2830]/75">{f.d}</p>
            </div>
          ))}
        </Reveal>

        {full ? (<>
        <div role="tablist" aria-label="Collaborator groups" className="mt-16 flex flex-wrap gap-2">
          {network.map((g, i) => (
            <button key={g.id} role="tab" type="button" aria-selected={tab === i} aria-controls={`net-${g.id}`} onClick={() => setTab(i)}
              className={`relative rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors ${tab === i ? 'text-[#1C3557]' : 'text-fg/75 hover:text-fg'}`}>
              {tab === i && <motion.span layoutId="net-tab" className="absolute inset-0 rounded-full bg-[#FCF8F1]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="relative">{g.title}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 min-h-[22rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={group.id} id={`net-${group.id}`} role="tabpanel" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <p className="eyebrow text-fg/50">{group.note}</p>
              <ul className="mt-5 font-display text-[clamp(1.25rem,5.2vw,2.3rem)] font-bold leading-[1.3] tracking-[-0.02em] lg:text-[clamp(1.35rem,2.5vw,2.3rem)]">
                {group.names.map((n, k) => (
                  <motion.li key={n} className="inline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: Math.min(k * 0.015, 0.5) }}>
                    <span className="cursor-default text-fg/80 transition-colors duration-300 hover:text-accent">{n}</span>
                    {k < group.names.length - 1 && <span aria-hidden="true" className="mx-[0.35em] inline-block h-[0.22em] w-[0.22em] -translate-y-[0.18em] rounded-full bg-accent" />}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-10 text-[12.5px] text-fg/60">Transcribed from the Annual Report 2025–2026 (pp. 39–43). Logos whose names could not be read with certainty are not listed.</p>
        </>) : (
          <Link to="/network" className="group mt-12 inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#FCF8F1] py-2 pl-6 pr-2 text-[14px] font-semibold text-[#1C3557]">
            All {network.reduce((a, g) => a + g.names.length, 0)} collaborators
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1C3557] text-white transition-transform group-hover:rotate-45"><ArrowUpRight size={16} /></span>
          </Link>
        )}
      </div>
    </section>
  )
}
