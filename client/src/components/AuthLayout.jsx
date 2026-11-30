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
          <img src={logo} alt="ReadEasy" className="auth-card__logo" />
          <Outlet />
        </div>
      </div>
    </div>
  )
}
