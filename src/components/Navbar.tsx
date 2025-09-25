import { Link } from 'react-router-dom'

interface NavbarProps {
  isAuthenticated: boolean
  onLogout: () => void
}

export default function Navbar({ isAuthenticated, onLogout }: NavbarProps) {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold text-car-primary">AutoMarket</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-700 hover:text-car-primary transition">
              Inicio
            </Link>
            
            {isAuthenticated ? (
              <button
                onClick={onLogout}
                className="text-gray-700 hover:text-car-primary transition"
              >
                Cerrar Sesión
              </button>
            ) : (
              <Link to="/auth" className="text-gray-700 hover:text-car-primary transition">
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}