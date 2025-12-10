export default function ContentSection({ title, children }) {
  return (
    <section id={title.toLowerCase().replace(/\s+/g,'-')} className="py-12" aria-labelledby={`sec-${title}`}>
      <div className="container">
        <h2 id={`sec-${title}`} className="text-2xl font-semibold mb-6">{title}</h2>
        <div className="text-gray-700 leading-relaxed">{children}</div>
      </div>
    </section>
  )
}
