import Link from 'next/link'
import { ShieldCheck, Clock, Users, ArrowRight, Activity, Stethoscope, ClipboardList } from 'lucide-react'

const features = [
  { icon: ShieldCheck, title: 'Data Security', desc: 'Enterprise-grade encryption and secure SQL storage for sensitive records.' },
  { icon: Clock, title: 'Real-time Updates', desc: 'Instant dashboard sync with zero latency. Changes reflect immediately.' },
  { icon: Users, title: 'Patient-Centric', desc: 'Intuitive interface designed for rapid data entry and quick retrieval.' }
]

export default function Home() {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="max-w-7xl mx-auto py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-medical-50 text-medical-700 text-sm font-medium mb-6 border border-medical-100">
          <Activity className="w-4 h-4" /> Next-Gen Healthcare Management
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6 animate-fade-up">
          Manage Patient Records <br className="hidden md:block" />
          <span className="text-medical-600">Beautifully & Securely</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          A modern, fast, and elegant platform for healthcare providers. Built with Next.js, Prisma, and SQL. Zero clutter. Maximum efficiency.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <Link href="/dashboard" className="btn btn-primary flex items-center justify-center gap-2">Open Dashboard <ArrowRight className="w-4 h-4" /></Link>
          <Link href="/about" className="btn btn-secondary">Learn More</Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto py-16 grid md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div key={i} className="card animate-fade-up" style={{ animationDelay: `${0.1 * i}s` }}>
            <f.icon className="w-8 h-8 text-medical-600 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-slate-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto py-16 bg-slate-900 rounded-3xl text-white px-8 mb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-medical-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative grid md:grid-cols-3 gap-8 text-center">
          <div><div className="text-4xl font-bold mb-2">99.9%</div><div className="text-slate-400">Uptime Guarantee</div></div>
          <div><div className="text-4xl font-bold mb-2">50ms</div><div className="text-slate-400">Avg Query Speed</div></div>
          <div><div className="text-4xl font-bold mb-2">AES-256</div><div className="text-slate-400">Data Encryption</div></div>
        </div>
      </section>
    </div>
  )
}
