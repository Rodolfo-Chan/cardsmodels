import { Link } from 'react-router-dom'

const brands = [
  { 
    id: 1, 
    name: 'Toyota', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Toyota_carlogo.svg/1200px-Toyota_carlogo.svg.png',
    fallbackColor: '#EB0A1E'
  },
  { 
    id: 2, 
    name: 'Ford', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ford_logo_flat.svg/1200px-Ford_logo_flat.svg.png',
    fallbackColor: '#00274C'
  },
  { 
    id: 3, 
    name: 'BMW', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/1200px-BMW.svg.png',
    fallbackColor: '#0066B1'
  },
  { 
    id: 4, 
    name: 'Mercedes', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/1200px-Mercedes-Logo.svg.png',
    fallbackColor: '#000000'
  },
  { 
    id: 5, 
    name: 'Audi', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/1200px-Audi-Logo_2016.svg.png',
    fallbackColor: '#BB0A30'
  },
  { 
    id: 6, 
    name: 'Honda', 
    logo: 'https://www.freeiconspng.com/uploads/honda-motorcycles-logo-11.png',
    fallbackColor: '#E40521'
  }
]

export default function BrandGrid() {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>, brandName: string, fallbackColor: string) => {
    const target = e.target as HTMLImageElement
    // Crear un fallback SVG en lugar de depender de un servicio externo
    target.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'><rect width='100' height='50' fill='${encodeURIComponent(fallbackColor)}'/><text x='50' y='30' font-family='Arial' font-size='14' fill='white' text-anchor='middle'>${encodeURIComponent(brandName)}</text></svg>`
  }

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Nuestras Marcas</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 px-4">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            to={`/cars/${brand.id}`}
            className="flex flex-col items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition"
          >
            <div className="h-24 w-24 flex items-center justify-center mb-3">
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="max-h-full max-w-full object-contain"
                onError={(e) => handleImageError(e, brand.name, brand.fallbackColor)}
              />
            </div>
            <span className="text-lg font-medium text-gray-700">{brand.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}