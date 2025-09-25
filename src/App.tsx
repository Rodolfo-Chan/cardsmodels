import { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingSpinner from './components/LoadingSpinner'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Verificar autenticación al cargar
    const user = localStorage.getItem('user')
    setIsAuthenticated(!!user)
    
    if (!user && window.location.pathname !== '/auth') {
      navigate('/auth')
    }
  }, [navigate])

  const handleLogin = (email: string) => {
    localStorage.setItem('user', email)
    setIsAuthenticated(true)
    navigate('/')
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    setIsAuthenticated(false)
    navigate('/auth')
  }

  if (isAuthenticated === null) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <main className="flex-grow">
        <Outlet context={{ isAuthenticated, onLogin: handleLogin }} />
      </main>
      <Footer />
    </div>
  )
}