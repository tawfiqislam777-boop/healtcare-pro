import { Heart, Shield, Zap } from 'lucide-react'
export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">About MediCarePro</h1>
      <p className="text-lg text-slate-600 mb-12 leading-relaxed">
        MediCarePro was built to solve a common problem: outdated, clunky patient management systems that slow down healthcare providers. We combined modern web technology with a clean, intuitive interface to deliver a platform that feels fast, secure, and professional.
      </p>
      
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        <div className="card text-center">
          <Heart className="w-8 h-8 text-medical-600 mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Patient First</h3>
          <p className="text-slate-500 text-sm">Designed around real clinical workflows, not engineering assumptions.</p>
        </div>
        <div className="card text-center">
          <Shield className="w-8 h-8 text-medical-600 mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Secure by Default</h3>
          <p className="text-slate-500 text-sm">Type-safe SQL queries, UUID primary keys, and encrypted connections.</p>
        </div>
        <div className="card text-center">
          <Zap className="w-8 h-8 text-medical-600 mx-auto mb-3" />
          <h3 className="font-semibold mb-2">Blazing Fast</h3>
          <p className="text-slate-500 text-sm">Next.js App Router + Prisma = sub-100ms data operations.</p>
        </div>
      </div>

      <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-xl font-bold mb-4">Our Tech Stack</h2>
        <div className="flex flex-wrap gap-3">
          {['Next.js 14', 'TypeScript', 'Prisma ORM', 'SQLite/PostgreSQL', 'Tailwind CSS', 'Lucide Icons'].map(t => (
            <span key={t} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
