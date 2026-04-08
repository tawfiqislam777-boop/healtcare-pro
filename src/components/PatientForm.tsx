// Add to Props interface:
interface Props {
  initial?: Patient | null
  onSubmit: (data: Patient) => void
  onClose: () => void
  disabled?: boolean  // ← Add this
}

// Then in the form:
export default function PatientForm({ initial, onSubmit, onClose, disabled = false }: Props) {
  // ...
  
  // Update submit button:
  <button 
    type="submit" 
    className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
    disabled={disabled}
  >
    {disabled ? 'Saving...' : 'Save Record'}
  </button>
}