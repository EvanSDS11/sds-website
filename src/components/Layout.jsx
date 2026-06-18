import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const isSignup = pathname.includes('/signup')
  return (
    <div style={{ display:'flex', flexDirection:'column', width:'100%', minHeight:'100vh' }}>
      {!isSignup && <Navbar />}
      <main style={{ flex:1, width:'100%', paddingTop: isSignup ? 0 : 'var(--nav-h)' }}>
        <Outlet />
      </main>
      {!isSignup && <Footer />}
    </div>
  )
}
