export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AutoMarket</h3>
            <p className="text-gray-400">
              La mejor selección de autos nuevos y usados en un solo lugar.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Inicio</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Marcas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Promociones</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <address className="text-gray-400 not-italic">
              <p>Av. Principal 123</p>
              <p>Ciudad, País</p>
              <p>Tel: +123 456 7890</p>
              <p>Email: info@automarket.com</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} AutoMarket. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}