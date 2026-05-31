import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <a href="/" className="nav-logo">
        Task<span>Flow</span>
      </a>
      <div className="nav-right">
        {user && (
          <>
            <span className="nav-user">Hi, {user.name.split(' ')[0]}</span>
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
              <LogOut size={15} />
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}
