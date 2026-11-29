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
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div className="header-cta">
          <a href="#signup" className="cta-button">Get Started</a>
        </div>
      </div>
    </header>
  )
}
