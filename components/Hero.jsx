import { motion } from 'framer-motion'
import { SparklesIcon } from '@heroicons/react/24/solid'

export default function Hero(){
  return (
    <section className="relative overflow-hidden pb-8">
      <div className="absolute -left-56 -top-36 w-[680px] h-[680px] rounded-full opacity-30 blur-3xl pointer-events-none" style={{background:'radial-gradient(circle,#0ea5e9 0%, transparent 55%)'}} />
      <div className="absolute right-[-160px] top-12 w-[420px] h-[420px] rounded-full opacity-20 blur-2xl pointer-events-none" style={{background:'radial-gradient(circle,#0284c7 0%, transparent 60%)'}} />

      <div className="container relative z-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ x:-10, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }}>
            <div className="inline-flex items-center gap-3 bg-white glass px-3 py-1 rounded-full mb-6 shadow-sm">
              <SparklesIcon className="w-5 h-5 text-primary" />
              <span className="text-sm text-primary font-semibold">4th Annual</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Future Banks <span className="text-primary">Summit</span>
            </h1>

            <p className="mt-4 text-lg text-muted max-w-xl">
              How cloud, AI and customer-first payments are reshaping banking across the Kingdom — practical strategies, case studies and partnerships.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#register" className="btn-primary">Register Now</a>
              <a href="#overview" className="btn-ghost">Learn More</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="card glass flex items-center gap-3">
                <div className="p-3 bg-white rounded-md shadow-sm">
                  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none"><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div>
                  <div className="text-sm font-semibold">2 days</div>
                  <div className="text-xs text-muted">Sept 11–12</div>
                </div>
              </div>

              <div className="card glass flex items-center gap-3">
                <div className="p-3 bg-white rounded-md shadow-sm">
                  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none"><path d="M3 7h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div>
                  <div className="text-sm font-semibold">Riyadh</div>
                  <div className="text-xs text-muted">Marriott Hotel</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ scale:0.98, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.6 }} className="flex justify-center">
            <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-br from-white to-slate-50 p-8 flex items-center justify-center">
                <img src="/logo.png" alt="logo" className="w-full object-contain max-h-52" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
