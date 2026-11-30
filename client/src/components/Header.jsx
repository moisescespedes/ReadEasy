import { Link, NavLink } from 'react-router'
import logo from '../assets/Logo.svg'
import './Header.css'

export default function Header() {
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
          <a href="#get-started" className="cta-button">Get Started</a>
        </div>
      </div>
      <div className="spine-stripe spine-stripe--thin" />
    </header>
  )
}
