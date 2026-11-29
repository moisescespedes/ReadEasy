import { Outlet } from 'react-router'
import Header from './Header'

// Shared shell for every page: header on top, the matched route below.
export default function Layout() {
  return (
    <>
      <Header />
      <main className="site-body">
        <Outlet />
      </main>
    </>
  )
}
