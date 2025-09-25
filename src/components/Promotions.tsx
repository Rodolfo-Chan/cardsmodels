import { motion } from 'framer-motion'

const promotions = [
  {
    id: 1,
    title: 'Financiamiento 0%',
    description: 'Aprovecha nuestro financiamiento sin intereses en modelos seleccionados',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    id: 2,
    title: 'Servicio Gratis',
    description: '1 año de servicio gratuito con la compra de cualquier vehículo nuevo',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    id: 3,
    title: 'Garantía Extendida',
    description: 'Garantía extendida a 5 años en todos nuestros vehículos',
    image: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
]

export default function Promotions() {
  return (
    <div className="py-8 bg-gray-100">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Promociones Especiales</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {promotions.map((promo, index) => (
          <motion.div
            key={promo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg overflow-hidden shadow-lg"
          >
            <img 
              src={promo.image} 
              alt={promo.title} 
              className="w-full h-48 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x400?text='+promo.title
              }}
            />
            <div className="p-4">
              <h3 className="text-xl font-bold text-car-primary mb-2">{promo.title}</h3>
              <p className="text-gray-600">{promo.description}</p>
              <button className="mt-4 bg-car-primary text-white px-4 py-2 rounded hover:bg-car-secondary transition">
                Más Información
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}