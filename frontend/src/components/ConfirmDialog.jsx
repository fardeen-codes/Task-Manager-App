import { AlertTriangle } from 'lucide-react'

export default function ConfirmDialog({ open, message, onConfirm, onCancel, loading }) {
  if (!open) return null

  const handleOverlay = (e) => {
    if (e.target === e.currentTarget && !loading) onCancel()
  }

  return (
    <div className="modal-overlay" onClick={handleOverlay}>
      <div className="modal" style={{ maxWidth: '380px' }}>
        <div className="modal-body" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: 'var(--accent-light)', border: '2px solid var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.25rem'
          }}>
            <AlertTriangle size={24} color="var(--accent)" />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            Delete Task?
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {message || 'This action cannot be undone.'}
          </p>
        </div>
        <div className="modal-footer" style={{ justifyContent: 'center', gap: '0.75rem' }}>
          <button className="btn btn-ghost" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
