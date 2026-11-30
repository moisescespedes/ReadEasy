import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

// Shared shell for every page: header, the matched route, footer.
export default function Layout() {
  return (
    <>
      <Header />
      <main className="site-body">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
