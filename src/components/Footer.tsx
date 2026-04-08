import { Heart, Mail, MapPin, Phone } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-3">MediCare<span className="text-medical-400">Pro</span></h3>
          <p className="text-slate-400 text-sm leading-relaxed">Modern, secure patient management built for healthcare professionals who value efficiency and data integrity.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-medical-400 transition">Home</a></li>
            <li><a href="/dashboard" className="hover:text-medical-400 transition">Dashboard</a></li>
            <li><a href="/about" className="hover:text-medical-400 transition">About Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 123 Health Ave, Medical City</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@medicare.pro</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Legal</h4>
          <p className="text-slate-500 text-xs">This is a demo project for educational purposes. Not HIPAA compliant for production use without additional security layers.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MediCarePro. Built with Next.js & Prisma.
      </div>
    </footer>
  )
}
