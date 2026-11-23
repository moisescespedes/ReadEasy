import { useState } from 'react'
import logo from '../assets/Logo.svg';
import './home.css'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
<header className="site-header">
  <div className="header-container">
    <div className="logo">
      <img src={logo} alt="ReadEasy logo" />
    </div>
    <nav className="nav-menu">
      <ul>
        <li><a href="#home" className='.header-text'>Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    <div class="header-cta">
      <a href="#signup" className="cta-button">Get Started</a>
    </div>
  </div>
</header>

    </>
  )
}

export default Home
