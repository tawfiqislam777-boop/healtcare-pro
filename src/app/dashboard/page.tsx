'use client'
import { useState, useEffect } from 'react'
import PatientTable from '@/components/PatientTable'
import PatientForm from '@/components/PatientForm'
import { Users, Plus, Search, AlertCircle } from 'lucide-react'

type Patient = { 
  id: string; 
  name: string; 
  email: string; 
  phone: string; 
  age: number; 
  condition: string; 
  createdAt: string 
}

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Patient | null>(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchPatients = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/patients')
      if (!res.ok) throw new Error('Failed to fetch patients')
      const data = await res.json()
      setPatients(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { 
    fetchPatients() 
  }, [])

  const handleSave = async (data: Omit<Patient, 'id'> & { id?: string }) => {
    try {
      setIsSubmitting(true)
      setError(null)
      const method = data.id ? 'PUT' : 'POST'
      const res = await fetch('/api/patients', { 
        method, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(data) 
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || `Failed to ${method} patient`)
      }
      setShowForm(false)
      setEditing(null)
      await fetchPatients()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
      console.error('Save error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this patient record? This cannot be undone.')) return
    try {
      setIsSubmitting(true)
      setError(null)
      const res = await fetch('/api/patients', { 
        method: 'DELETE', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ id }) 
      })
      if (!res.ok) throw new Error('Failed to delete patient')
      await fetchPatients()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed')
      console.error('Delete error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const filtered = patients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.condition.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Error Banner */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 animate-fade-up">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
          <button onClick={() => setError(null)} className="ml-auto text-red-500 hover:text-red-700">×</button>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Dashboard</h1>
          <p className="text-slate-500">Manage records, track conditions, and export data.</p>
        </div>
        <button 
          onClick={() => { setEditing(null); setShowForm(true) }} 
          className="btn btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          <Plus className="w-4 h-4" /> Add Patient
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Users className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{patients.length}</div>
            <div className="text-sm text-slate-500">Total Patients</div>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><Search className="w-6 h-6" /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{filtered.length}</div>
            <div className="text-sm text-slate-500">Filtered Results</div>
          </div>
        </div>
      </div>

      {/* Search - FIXED CLASSES */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
        <input 
          placeholder="Search by name or condition..." 
          aria-label="Search patients"
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-medical-500 focus:border-medical-500 outline-none transition bg-white"
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
      </div>

      <PatientTable 
        patients={filtered} 
        onEdit={p => { setEditing(p); setShowForm(true) }} 
        onDelete={handleDelete} 
        loading={loading} 
      />
      
      {showForm && (
        <PatientForm 
          initial={editing} 
          onSubmit={handleSave} 
          onClose={() => { setShowForm(false); setEditing(null) }} 
          disabled={isSubmitting}
        />
      )}
    </div>
  )
}