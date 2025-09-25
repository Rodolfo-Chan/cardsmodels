import { useParams, Link } from 'react-router-dom'
import { cars } from '../data/cars'

export default function CarDetails() {
  const { id } = useParams()
  const car = cars.find(c => c.id === parseInt(id || '0'))
  
  if (!car) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold">Auto no encontrado</h2>
        <Link to="/" className="text-car-primary hover:underline mt-4 inline-block">
          Volver al inicio
        </Link>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <img 
            src={car.image} 
            alt={car.model} 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
        
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {car.brand} {car.model}
          </h1>
          <p className="text-gray-600 mb-4">{car.year} | {car.mileage} km</p>
          
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-car-primary mb-2">Precio</h3>
            <p className="text-2xl font-bold">${car.price.toLocaleString()}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-car-primary mb-2">Características</h3>
            <ul className="grid grid-cols-2 gap-2">
              <li className="flex items-center">
                <span className="text-gray-700">Motor:</span>
                <span className="ml-2 font-medium">{car.engine}</span>
              </li>
              <li className="flex items-center">
                <span className="text-gray-700">Transmisión:</span>
                <span className="ml-2 font-medium">{car.transmission}</span>
              </li>
              <li className="flex items-center">
                <span className="text-gray-700">Combustible:</span>
                <span className="ml-2 font-medium">{car.fuelType}</span>
              </li>
              <li className="flex items-center">
                <span className="text-gray-700">Color:</span>
                <span className="ml-2 font-medium">{car.color}</span>
              </li>
            </ul>
          </div>
          
          <button className="bg-car-primary text-white px-6 py-3 rounded-lg hover:bg-car-secondary transition w-full">
            Contactar al Vendedor
          </button>
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Descripción</h2>
        <p className="text-gray-700">{car.description}</p>
      </div>
    </div>
  )
}