import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'

const STAGES = [
  { key: 'todo', label: 'Todo' },
  { key: 'inprogress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
]

const priorityLabel = { low: 'Low', medium: 'Med', high: 'High' }

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function TaskCard({ task, onEdit, onDelete, onStageChange, deleting }) {
  const [changingStage, setChangingStage] = useState(false)

  const handleStage = async (stage) => {
    if (stage === task.stage) return
    setChangingStage(true)
    try {
      await onStageChange(task._id, stage)
    } finally {
      setChangingStage(false)
    }
  }

  const otherStages = STAGES.filter(s => s.key !== task.stage)

  return (
    <div className={`task-card${deleting ? ' deleting' : ''}`} style={{ opacity: deleting ? 0.5 : 1 }}>
      <div className="task-card-top">
        <div className="task-title">{task.title}</div>
        <div className="task-actions">
          <button
            className="btn btn-ghost btn-icon btn-sm"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            <Pencil size={14} />
          </button>
          <button
            className="btn btn-icon btn-sm"
            style={{ border: '2px solid var(--accent)', color: 'var(--accent)', background: 'transparent' }}
            onClick={() => onDelete(task._id)}
            title="Delete task"
            disabled={deleting}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {task.description && (
        <div className="task-desc">{task.description}</div>
      )}

      <div className="task-footer">
        <span className={`priority-badge priority-${task.priority}`}>
          {priorityLabel[task.priority]}
        </span>
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>

      {otherStages.length > 0 && (
        <div className="stage-move" style={{ marginTop: '0.625rem' }}>
          {otherStages.map(s => (
            <button
              key={s.key}
              className="stage-btn"
              onClick={() => handleStage(s.key)}
              disabled={changingStage}
            >
              → {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
