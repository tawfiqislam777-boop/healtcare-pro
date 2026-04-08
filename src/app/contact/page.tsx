'use client'
import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true) }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
        <p className="text-slate-600">Questions, feedback, or enterprise inquiries? We'd love to hear from you.</p>
      </div>

      {sent ? (
        <div className="card text-center py-12 animate-fade-up">
          <Mail className="w-12 h-12 text-medical-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Message Received!</h2>
          <p className="text-slate-500">Our team will respond within 24 hours.</p>
          <button onClick={() => setSent(false)} className="btn btn-primary mt-6">Send Another</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card space-y-5 animate-fade-up">
          <div className="grid md:grid-cols-2 gap-5">
            <div><label className="text-sm font-medium text-slate-700 mb-1 block">Name</label><input required placeholder="Your name" /></div>
            <div><label className="text-sm font-medium text-slate-700 mb-1 block">Email</label><input required type="email" placeholder="you@company.com" /></div>
          </div>
          <div><label className="text-sm font-medium text-slate-700 mb-1 block">Subject</label><input required placeholder="How can we help?" /></div>
          <div><label className="text-sm font-medium text-slate-700 mb-1 block">Message</label><textarea required rows={4} placeholder="Detailed message..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-medical-500 outline-none resize-none" /></div>
          <button type="submit" className="btn btn-primary w-full flex items-center justify-center gap-2">
            <Send className="w-4 h-4" /> Send Message
          </button>
        </form>
      )}
    </div>
  )
}
