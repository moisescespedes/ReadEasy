import { Link, NavLink } from 'react-router'
import { useAuth } from '../auth/AuthContext'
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
          <img src={logo} alt="ReadEasy logo" />
        </Link>
        <nav className="nav-menu">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#community">Community</a></li>
            <li><a href="#insights">Insights</a></li>
          </ul>
        </nav>
        <div className="header-cta">
          {user ? (
            <div className="header-user">
              <span className="header-user__email" title={user.email}>{user.email}</span>
              <button type="button" className="cta-button" onClick={handleLogout}>Log out</button>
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
