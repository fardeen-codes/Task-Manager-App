import { useState } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTasks } from '../hooks/useTasks'
import Navbar from '../components/Navbar'
import KanbanColumn from '../components/KanbanColumn'
import TaskModal from '../components/TaskModal'
import ConfirmDialog from '../components/ConfirmDialog'

export default function DashboardPage() {
  const { user } = useAuth()
  const { tasks, tasksByStage, loading, error, fetchTasks, createTask, updateTask, deleteTask } = useTasks()

  const [modal, setModal] = useState({ open: false, task: null, defaultStage: 'todo' })
  const [confirm, setConfirm] = useState({ open: false, id: null })
  const [deletingId, setDeletingId] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [globalError, setGlobalError] = useState('')

  const openCreate = (stage = 'todo') => setModal({ open: true, task: null, defaultStage: stage })
  const openEdit = (task) => setModal({ open: true, task, defaultStage: task.stage })
  const closeModal = () => setModal(m => ({ ...m, open: false }))

  const handleSave = async (formData) => {
    setGlobalError('')
    if (modal.task) {
      await updateTask(modal.task._id, formData)
    } else {
      await createTask({ ...formData, stage: formData.stage || modal.defaultStage })
    }
  }

  const handleDeleteRequest = (id) => setConfirm({ open: true, id })
  const cancelDelete = () => setConfirm({ open: false, id: null })

  const confirmDelete = async () => {
    setDeleteLoading(true)
    setDeletingId(confirm.id)
    try {
      await deleteTask(confirm.id)
      setConfirm({ open: false, id: null })
    } catch {
      setGlobalError('Failed to delete task. Please try again.')
    } finally {
      setDeleteLoading(false)
      setDeletingId(null)
    }
  }

  const handleStageChange = async (id, stage) => {
    setGlobalError('')
    try {
      await updateTask(id, { stage })
    } catch {
      setGlobalError('Failed to update task stage.')
    }
  }

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main className="dashboard">
        <div className="dashboard-header">
          <div>
            <div className="dashboard-title">
              {greeting()}, {user?.name?.split(' ')[0]} 👋
            </div>
            <div className="dashboard-subtitle">
              {tasks.length === 0
                ? 'Your board is empty — create your first task!'
                : `${tasksByStage.done.length} of ${tasks.length} tasks completed`}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button className="btn btn-ghost btn-sm" onClick={fetchTasks} title="Refresh">
              <RefreshCw size={15} />
              Refresh
            </button>
            <button className="btn btn-primary" onClick={() => openCreate()}>
              <Plus size={16} />
              New Task
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          {[
            { label: 'Total', count: tasks.length, color: 'var(--text)' },
            { label: 'Todo', count: tasksByStage.todo.length, color: 'var(--todo)' },
            { label: 'In Progress', count: tasksByStage.inprogress.length, color: 'var(--inprogress)' },
            { label: 'Done', count: tasksByStage.done.length, color: 'var(--done)' },
          ].map(s => (
            <div className="stat-item" key={s.label}>
              <div className="stat-num" style={{ color: s.color }}>{s.count}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Error banner */}
        {(error || globalError) && (
          <div className="error-banner">
            ⚠ {error || globalError}
            <button
              style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent)', fontWeight: 600 }}
              onClick={() => { setGlobalError(''); fetchTasks() }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Board */}
        {loading ? (
          <div className="kanban-board">
            {['todo', 'inprogress', 'done'].map(s => (
              <div key={s} className="kanban-column">
                <div className="column-header" style={{ borderRadius: '2px 2px 0 0' }}>
                  <div className="skeleton" style={{ width: 120, height: 18 }} />
                </div>
                <div className="column-body">
                  <div className="loading-tasks">
                    {[90, 70, 110].map((h, i) => (
                      <div key={i} className="skeleton skeleton-card" style={{ height: h }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="kanban-board">
            {['todo', 'inprogress', 'done'].map(stage => (
              <KanbanColumn
                key={stage}
                stage={stage}
                tasks={tasksByStage[stage]}
                onAdd={openCreate}
                onEdit={openEdit}
                onDelete={handleDeleteRequest}
                onStageChange={handleStageChange}
                deletingId={deletingId}
              />
            ))}
          </div>
        )}
      </main>

      <TaskModal
        open={modal.open}
        task={modal.task}
        onClose={closeModal}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={confirm.open}
        message="This task will be permanently removed from your board."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        loading={deleteLoading}
      />
    </div>
  )
}
