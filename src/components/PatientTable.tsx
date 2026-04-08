'use client'
import { Edit3, Trash2, User } from 'lucide-react'

type Patient = { id: string; name: string; email: string; phone: string; age: number; condition: string; createdAt: string }

interface Props {
  patients: Patient[]
  onEdit: (p: Patient) => void
  onDelete: (id: string) => void
  loading: boolean
}

export default function PatientTable({ patients, onEdit, onDelete, loading }: Props) {
  if (loading) return <div className="flex justify-center py-16"><div className="w-8 h-8 border-3 border-medical-200 border-t-medical-600 rounded-full animate-spin"></div></div>
  if (!patients.length) return (
    <div className="text-center py-16 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
      <User className="w-12 h-12 text-slate-300 mx-auto mb-3" />
      <p className="text-slate-500">No patients registered yet.</p>
    </div>
  )

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-slate-600 text-sm font-medium border-b">
          <tr>
            <th className="px-6 py-4">Patient</th>
            <th className="px-6 py-4 hidden sm:table-cell">Contact</th>
            <th className="px-6 py-4 hidden md:table-cell">Age</th>
            <th className="px-6 py-4">Condition</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {patients.map(p => (
            <tr key={p.id} className="hover:bg-slate-50/50 transition">
              <td className="px-6 py-4">
                <div className="font-medium text-slate-900">{p.name}</div>
                <div className="text-xs text-slate-400">{new Date(p.createdAt).toLocaleDateString()}</div>
              </td>
              <td className="px-6 py-4 text-slate-500 text-sm hidden sm:table-cell">{p.email}<br/>{p.phone}</td>
              <td className="px-6 py-4 text-slate-600 hidden md:table-cell">{p.age} yrs</td>
              <td className="px-6 py-4"><span className="px-2.5 py-1 bg-medical-50 text-medical-700 rounded-full text-xs font-medium border border-medical-100">{p.condition}</span></td>
              <td className="px-6 py-4 text-right flex justify-end gap-2">
                <button onClick={() => onEdit(p)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition"><Edit3 className="w-4 h-4" /></button>
                <button onClick={() => onDelete(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
