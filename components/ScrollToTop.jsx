import { useEffect, useState } from 'react'
import { ChevronUpIcon } from '@heroicons/react/24/solid'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    function onScroll() { setVisible(window.scrollY > 300) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function goTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return (
    <button onClick={goTop} aria-label="Scroll to top" className={`fixed right-5 bottom-6 z-50 p-3 rounded-full shadow-lg transform transition-opacity duration-300 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'} bg-primary text-white`} title="Back to top">
      <ChevronUpIcon className="w-5 h-5" />
    </button>
  )
}
