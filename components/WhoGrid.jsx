import { BriefcaseIcon, UsersIcon, UserGroupIcon, BadgeCheckIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'
const ICONS = [BriefcaseIcon, UsersIcon, UserGroupIcon, BadgeCheckIcon]
export default function WhoGrid({ items = [] }) {
  const colorClasses = ['from-indigo-50 to-indigo-100 text-indigo-700','from-emerald-50 to-emerald-100 text-emerald-700','from-rose-50 to-rose-100 text-rose-700','from-amber-50 to-amber-100 text-amber-700']
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((it, idx) => {
        const Icon = ICONS[idx % ICONS.length] || UsersIcon
        const color = colorClasses[idx % colorClasses.length]
        return (
          <motion.article key={idx} initial={{ y: 8, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: idx * 0.05 }} className="card flex items-start gap-4">
            <div className={`flex-shrink-0 w-14 h-14 rounded-lg flex items-center justify-center bg-gradient-to-br ${color} shadow-sm`}><Icon className="w-6 h-6" /></div>
            <div className="flex-1"><h4 className="font-semibold text-slate-800">{it}</h4><p className="text-sm text-slate-500 mt-1">{shortDesc(it)}</p></div>
          </motion.article>
        )
      })}
    </div>
  )
}
function shortDesc(text) {
  if (/CIO|CTO|Technology/i.test(text)) return 'Leaders shaping bank technology & strategy.'
  if (/Digital/i.test(text)) return 'Driving digital transformation and modern platforms.'
  if (/Marketing/i.test(text)) return 'Growth, CX and product marketing heads.'
  if (/Retail|Corporate/i.test(text)) return 'Retail & corporate banking decision makers.'
  if (/Customer Experience/i.test(text)) return 'Leads focused on customer journeys and loyalty.'
  if (/Payments|Cards/i.test(text)) return 'Payments, cards & payments product specialists.'
  if (/Data|Analytics/i.test(text)) return 'Data, analytics & AI specialists.'
  if (/Governance|Compliance/i.test(text)) return 'Risk, governance and compliance leaders.'
  return 'Senior industry professionals attending to network and learn.'
}
