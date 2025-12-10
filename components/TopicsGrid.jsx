import { ChartBarIcon, CloudIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'
import { SparklesIcon } from '@heroicons/react/24/solid'
import { motion } from 'framer-motion'

const icons = [ChartBarIcon, CloudIcon, CurrencyDollarIcon, SparklesIcon]

export default function TopicsGrid({ topics = [] }) {
  const [first, ...rest] = topics

  return (
    <section id="topics" className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">Topic Highlights</h3>
          <div className="text-sm text-muted">Panels • Case studies • Keynotes</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* FEATURED — now compact: fixed height */}
          {first && (
            <motion.article
              initial={{ y: 8, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="topic-feature lg:col-span-1 flex flex-col justify-between overflow-hidden"
              style={{ minHeight: 220, maxHeight: 220 }} // compact, consistent height
              aria-label="Featured topic"
            >
              <div>
                <div className="chip mb-3">Featured</div>
                <h4 className="text-xl font-bold leading-tight">{first}</h4>
                {/* compact description area — limit height to avoid overflow */}
                <p className="mt-2 text-sm" style={{ maxHeight: 64, overflow: 'hidden' }}>
                  In-depth strategic discussion on vision, regulation and market shifts — led by regional leaders. This session will include a short Q&A and short practical case study.
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <a href="#register" className="btn-primary">Attend this session</a>
                <button className="btn-ghost">Add to calendar</button>
              </div>
            </motion.article>
          )}

          {/* MOSAIC GRID — right side */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {rest.map((t, i) => {
              const Icon = icons[(i + 1) % icons.length] || SparklesIcon
              return (
                <motion.article
                  key={i}
                  initial={{ y: 8, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.04 }}
                  className="card topic-accent flex gap-4 items-start"
                >
                  <div className="flex-shrink-0 p-3 rounded-lg bg-[color:var(--brand-50)] shadow-sm">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h5 className="font-semibold text-slate-900">{t}</h5>
                      <span className="text-xs text-muted">45 min</span>
                    </div>

                    <p className="text-sm text-muted mt-2">Practical examples, vendor showcases and interactive discussion.</p>

                    <div className="mt-3 flex gap-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-[color:var(--brand-100)] text-primary font-semibold">Panel</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-[color:var(--brand-50)] text-muted">Case Study</span>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
