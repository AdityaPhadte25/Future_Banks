import { motion } from 'framer-motion'

function ExecIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 3v6l4 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function MarketIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="3" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 11h3v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function PeerIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="9" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 20c1-4 6-4 6-4s5 0 6 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17" cy="9" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 19c.6-2.2 2.8-2.2 2.8-2.2s1.9 0 2.2 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const items = [
  {
    title: 'Executive Strategy',
    desc: 'High-level playbooks and leadership sessions to help you align tech and business strategy.',
    Icon: ExecIcon,
    color: 'bg-[linear-gradient(90deg,#ff7b59,#ff6b3f)]' // accent
  },
  {
    title: 'Market Intelligence',
    desc: 'Analyst insights and market trends to inform product and investment decisions.',
    Icon: MarketIcon,
    color: 'bg-[linear-gradient(90deg,#0ea5e9,#0284c7)]' // brand blue
  },
  {
    title: 'Peer Networking',
    desc: 'Curated peer roundtables and matchmaking sessions to discover partnerships.',
    Icon: PeerIcon,
    color: 'bg-[linear-gradient(90deg,#ff7b59,#ff6b3f)]'
  }
]

export default function WhyAttend() {
  return (
    <section id="why" className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">Why Attend?</h3>
          <div className="text-sm text-muted">Select sessions • Networking • Business outcomes</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it, idx) => {
            const Icon = it.Icon || ExecIcon
            const leftAccent = idx % 2 === 0
            return (
              <motion.article
                key={idx}
                initial={{ y: 8, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="card flex items-start gap-4"
                style={{ alignItems: 'stretch' }}
              >
                <div
                  className={`w-1 rounded-l-xl ${leftAccent ? 'bg-[color:var(--accent)]' : 'bg-[color:var(--brand-500)]'}`}
                />

                <div className="flex-1 pl-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-3 rounded-lg ${it.color} text-white`} style={{ minWidth: 48 }}>
                      <Icon />
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900">{it.title}</h4>
                      <p className="text-sm text-muted mt-2" style={{ maxHeight: 72, overflow: 'hidden' }}>
                        {it.desc}
                      </p>

                      <div className="mt-4">
                        <a className="text-sm font-semibold text-primary hover:underline" href="#register">Learn more</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center pr-3">
                  <span className="text-xs px-2 py-1 rounded-full bg-[color:var(--brand-100)] text-primary font-semibold">Track</span>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
