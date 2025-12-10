import { motion } from 'framer-motion'

function GlobeIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 12h20M12 2c2 3 2 7 2 10s0 7-2 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
    </svg>
  )
}
function ConferenceIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M8 6v-2M16 6v-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}
function TechIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M14 7h7M7 17H3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

export default function EventOverview({ overview }) {
  const paragraphs = Array.isArray(overview)
    ? overview
    : overview.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean)

  const parts = [
    paragraphs[0] || '',
    paragraphs[1] || '',
    paragraphs[2] || ''
  ]

  const blocks = [
    { title: 'Industry shift', icon: GlobeIcon, text: parts[0], accent: 'bg-[linear-gradient(90deg,#e0f2fe,#bae6fd)]' },
    { title: 'Summit focus', icon: ConferenceIcon, text: parts[1], accent: 'bg-[linear-gradient(90deg,#fff5f2,#ffece6)]' },
    { title: 'Technologies & trends', icon: TechIcon, text: parts[2], accent: 'bg-[linear-gradient(90deg,#eefcfb,#e6f7ff)]' },
  ]

  return (
    <section id="event-overview" className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">Event Overview</h3>
          <div className="text-sm text-muted">What to expect • Key themes • Takeaways</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {blocks.map((b, i) => {
            const Icon = b.icon
            return (
              <motion.article
                key={i}
                initial={{ y: 8, opacity: 0, scale: 0.99 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="card flex flex-col gap-4"
                aria-labelledby={`overview-card-${i}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg ${b.accent} shadow-sm`} style={{ minWidth: 52 }}>
                    <Icon />
                  </div>
                  <div>
                    <h4 id={`overview-card-${i}`} className="font-semibold text-slate-900">{b.title}</h4>
                    <div className="text-xs text-muted mt-1">Key summary</div>
                  </div>
                </div>

                <div className="text-sm text-muted leading-relaxed" style={{ minHeight: 80 }}>
                  {b.text}
                </div>
                
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
