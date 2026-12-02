import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api/client'
import logo from '../assets/Logo.svg'
import './Footer.css'

export default function Footer() {
  // 'checking' | 'ok' | 'down' — small dev indicator that Flask is reachable.
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    api.get('/health')
      .then(() => setApiStatus('ok'))
      .catch(() => setApiStatus('down'))
  }, [])

  return (
    <footer className="site-footer">
      <div className="spine-stripe" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/"><img src={logo} alt="ReadEasy logo" /></Link>
          <p>A cleaner home for your bookshelf, and your friends&apos; too.</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/community">Community</Link>
          <Link to="/insights">Insights</Link>
        </nav>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} ReadEasy</span>
        <span className={`api-status api-status--${apiStatus}`}>API {apiStatus}</span>
      </div>
    </footer>
  )
}
