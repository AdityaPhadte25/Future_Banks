import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SponsorsCarousel({ items = [], autoplay = true, interval = 3000 }) {
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)
  const containerRef = useRef(null)
  const timeoutRef = useRef(null)
  const hoverRef = useRef(false)

  const maxIndex = Math.max(0, items.length - perView)

  useEffect(() => {
    function updatePerView() {
      const w = window.innerWidth
      if (w < 640) setPerView(1)
      else if (w < 1024) setPerView(2)
      else setPerView(3)
    }
    updatePerView()
    window.addEventListener('resize', updatePerView)
    return () => window.removeEventListener('resize', updatePerView)
  }, [])

  useEffect(() => {
    setIndex((i) => Math.min(i, Math.max(0, items.length - perView)))
  }, [perView, items.length])

  useEffect(() => {
    if (!autoplay) return
    if (hoverRef.current) return
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1))
    }, interval)
    return () => clearTimeout(timeoutRef.current)
  }, [index, autoplay, interval, maxIndex])

  function prev() {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1))
  }
  function next() {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1))
  }

  const shiftPercent = perView > 0 ? (100 / perView) * index : 0

  return (
    <section aria-label="Partners & Sponsors" className="py-10">
      <div className="container">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Partners & Sponsors</h3>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous sponsors"
              className="p-2 rounded-md border bg-white shadow-sm hover:shadow-md"
              title="Previous"
            >
              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M12 16L6 10l6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button
              onClick={next}
              aria-label="Next sponsors"
              className="p-2 rounded-md border bg-white shadow-sm hover:shadow-md"
              title="Next"
            >
              <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="relative overflow-hidden"
          onMouseEnter={() => (hoverRef.current = true)}
          onMouseLeave={() => {
            hoverRef.current = false
            if (autoplay) {
              clearTimeout(timeoutRef.current)
              timeoutRef.current = setTimeout(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), interval)
            }
          }}
        >
          <div className="flex items-stretch">
            <motion.div
              animate={{ x: `-${shiftPercent}%` }}
              transition={{ ease: 'easeInOut', duration: 0.6 }}
              className="flex gap-6 will-change-transform"
              style={{ width: `${(items.length / perView) * 100}%` }} // allow long row width
            >
              {items.map((src, i) => (
                <div
                  key={i}
                  className="flex-none w-full"
                  style={{ width: `${100 / items.length}%`, minWidth: `${100 / perView}%` }}
                >
                  <div className="h-16 flex items-center justify-center bg-white rounded shadow p-3 mx-1">
                    <img src={src} alt={`sponsor-${i}`} className="max-h-12 object-contain" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, dot) => (
            <button
              key={dot}
              onClick={() => setIndex(dot)}
              aria-label={`Go to slide ${dot + 1}`}
              className={`w-2 h-2 rounded-full ${index === dot ? 'bg-[color:var(--brand-500)]' : 'bg-gray-300'}`}
              title={`Slide ${dot + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
