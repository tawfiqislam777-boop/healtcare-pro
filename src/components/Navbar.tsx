'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, HeartPulse } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const links = [
    { href: '/', label: 'Home' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ]
  
  useEffect(() => { if (open) setOpen(false) }, [pathname])

  return (
    <nav className="fixed top-0 w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-medical-700">
            <HeartPulse className="w-7 h-7 text-medical-600" />
            <span>MediCare<span className="text-slate-400">Pro</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={`font-medium transition-colors ${pathname === l.href ? 'text-medical-600' : 'text-slate-500 hover:text-medical-600'}`}>
                {l.label}
              </Link>
            ))}
            <Link href="/dashboard" className="btn btn-primary text-sm">Launch Dashboard</Link>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-slate-600">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 animate-fade-up">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={`block px-4 py-2 rounded-lg font-medium ${pathname === l.href ? 'bg-medical-50 text-medical-700' : 'text-slate-600'}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
