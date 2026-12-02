import { Link, NavLink } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import Avatar from './Avatar'
import logo from '../assets/Logo.svg'
import './Header.css'

export default function Header() {
  const { user, logout } = useAuth()

  // RequireAuth sees the logged-out state and redirects to /login.
  const handleLogout = () => logout()

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src={logo} alt="" />
          <span className="wordmark">ReadEasy</span>
        </Link>
        <nav className="nav-menu">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/features">Features</NavLink></li>
            <li><NavLink to="/community">Community</NavLink></li>
            <li><NavLink to="/insights">Insights</NavLink></li>
          </ul>
        </nav>
        <div className="header-cta">
          {user ? (
            <div className="header-user">
              <button type="button" className="cta-button" onClick={handleLogout}>Log out</button>
              <Link to="/profile" className="header-user__avatar" title={`${user.name} · Profile`}>
                <Avatar user={user} size={42} />
              </Link>
            </div>
          ) : (
            <Link to="/register" className="cta-button">Get Started</Link>
          )}
        </div>
      </div>
      <div className="spine-stripe spine-stripe--thin" />
    </header>
  )
}
