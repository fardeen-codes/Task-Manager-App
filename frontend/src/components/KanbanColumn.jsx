import { Plus } from 'lucide-react'
import TaskCard from './TaskCard'

const COLUMN_META = {
  todo: { label: 'Todo', colorClass: 'todo', emptyIcon: '📋', emptyText: 'No tasks yet' },
  inprogress: { label: 'In Progress', colorClass: 'inprogress', emptyIcon: '⚡', emptyText: 'Nothing in progress' },
  done: { label: 'Done', colorClass: 'done', emptyIcon: '✅', emptyText: 'No completed tasks' },
}

export default function KanbanColumn({ stage, tasks, onAdd, onEdit, onDelete, onStageChange, deletingId }) {
  const meta = COLUMN_META[stage]

  return (
    <div className="kanban-column">
      <div className={`column-header ${meta.colorClass}`}>
        <div className="column-title-wrap">
          <span className="column-dot" />
          <span className="column-title">{meta.label}</span>
          <span className="column-count">{tasks.length}</span>
        </div>
        <button
          className="btn btn-ghost btn-icon btn-sm"
          onClick={() => onAdd(stage)}
          title={`Add to ${meta.label}`}
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="column-empty">
            <div className="column-empty-icon">{meta.emptyIcon}</div>
            <p>{meta.emptyText}</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStageChange={onStageChange}
              deleting={deletingId === task._id}
            />
          ))
        )}
      </div>
    </div>
  )
}
