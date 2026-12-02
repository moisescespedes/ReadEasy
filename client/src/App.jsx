import { BrowserRouter, Routes, Route } from 'react-router'
import AuthProvider from './auth/AuthProvider'
import { RequireAuth, RedirectIfAuthed } from './auth/guards'
import AuthLayout from './components/AuthLayout'
import Layout from './components/Layout'
import Home from './pages/home'
import FeaturesPage from './pages/features'
import CommunityPage from './pages/community'
import InsightsPage from './pages/insights'
import Profile from './pages/profile'
import Login from './pages/login'
import Register from './pages/register'
import CompleteProfile from './pages/completeProfile'
import NotFound from './pages/notFound'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Signed-out only: signed-in users are redirected to / */}
          <Route element={<RedirectIfAuthed />}>
            <Route element={<AuthLayout />}>
              <Route path="register" element={<Register />} />
              <Route path="login" element={<Login />} />
              <Route path="complete-profile" element={<CompleteProfile />} />
            </Route>
          </Route>

          {/* Signed-in only: everyone else is redirected to /register */}
          <Route element={<RequireAuth />}>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="features" element={<FeaturesPage />} />
              <Route path="community" element={<CommunityPage />} />
              <Route path="insights" element={<InsightsPage />} />
              <Route path="profile" element={<Profile />} />
              {/* Add new signed-in pages here, e.g. <Route path="books" element={<Books />} /> */}
            </Route>
          </Route>

          <Route element={<Layout />}>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
