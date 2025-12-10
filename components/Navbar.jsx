import React from 'react'
import { Bars3Icon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

export default function Navbar(){
  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-40 bg-white/60 backdrop-blur border-b"
    >
      <div className="container flex items-center justify-between py-3">
        <a href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="logo" className="h-11" />
          <div className="hidden sm:block">
            <div className="text-sm font-semibold">Future Banks Summit</div>
            <div className="text-xs text-muted">Sept 11–12 • Riyadh Marriott</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#overview" className="text-sm text-slate-700 hover:text-primary transition">Overview</a>
          <a href="#topics" className="text-sm text-slate-700 hover:text-primary transition">Topics</a>
          <a href="#why" className="text-sm text-slate-700 hover:text-primary transition">Why Attend</a>
          <a href="#register" className="btn-primary">Register</a>
        </nav>

        <div className="md:hidden">
          <button aria-label="Open menu" className="p-2 rounded-lg bg-white shadow-sm border">
            <Bars3Icon className="h-6 w-6 text-slate-700"/>
          </button>
        </div>
      </div>
    </motion.header>
  )
}
