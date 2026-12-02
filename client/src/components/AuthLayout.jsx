import { Outlet } from 'react-router'
import logo from '../assets/Logo.svg'
import './AuthLayout.css'

// Shell for /register and /login: a centered card, no marketing header/footer.
export default function AuthLayout() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="spine-stripe" />
        <div className="auth-card__body">
          <div className="auth-card__brand">
            <img src={logo} alt="" className="auth-card__logo" />
            <span className="wordmark">ReadEasy</span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
