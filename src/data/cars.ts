export interface Car {
  id: number
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  engine: string
  transmission: string
  fuelType: string
  color: string
  image: string
  description: string
}

export const cars: Car[] = [
  {
    id: 1,
    brand: 'Toyota',
    model: 'Corolla',
    year: 2022,
    price: 25000,
    mileage: 15000,
    engine: '2.0L 4-cylinder',
    transmission: 'Automática',
    fuelType: 'Gasolina',
    color: 'Blanco',
    image: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg',
    description: 'El Toyota Corolla 2022 ofrece un excelente equilibrio entre rendimiento y eficiencia de combustible.'
  },
  {
    id: 2,
    brand: 'Ford',
    model: 'Mustang',
    year: 2021,
    price: 45000,
    mileage: 8000,
    engine: '5.0L V8',
    transmission: 'Manual',
    fuelType: 'Gasolina',
    color: 'Rojo',
    image: 'https://fotos.perfil.com/2019/06/28/el-nuevo-ford-mustang-shelby-gt500-ofrecera-760-caballos-de-potencia-747118.jpg',
    description: 'El icónico Ford Mustang combina potencia y estilo.'
  },
  {
    id: 3,
    brand: 'BMW',
    model: 'X5',
    year: 2023,
    price: 65000,
    mileage: 5000,
    engine: '3.0L Turbo 6-cylinder',
    transmission: 'Automática',
    fuelType: 'Híbrido',
    color: 'Azul',
    image: 'https://images.pexels.com/photos/10467815/pexels-photo-10467815.jpeg',
    description: 'El BMW X5 combina lujo, tecnología y rendimiento.'
  },
  {
    id: 4,
    brand: 'Mercedes',
    model: 'Clase C',
    year: 2022,
    price: 48000,
    mileage: 12000,
    engine: '2.0L Turbo',
    transmission: 'Automática',
    fuelType: 'Gasolina',
    color: 'Blanco',
    image: 'https://images.pexels.com/photos/18318569/pexels-photo-18318569.jpeg',
    description: 'Elegancia y tecnología en el Mercedes Clase C.'
  },
  {
    id: 5,
    brand: 'Audi',
    model: 'A4',
    year: 2023,
    price: 42000,
    mileage: 5000,
    engine: '2.0L Turbo',
    transmission: 'Automática',
    fuelType: 'Gasolina',
    color: 'Negro',
    image: 'https://images.pexels.com/photos/19799319/pexels-photo-19799319.jpeg',
    description: 'Tecnología alemana en el Audi A4.'
  },
  {
    id: 6,
    brand: 'Honda',
    model: 'Civic',
    year: 2023,
    price: 28000,
    mileage: 3000,
    engine: '1.5L Turbo',
    transmission: 'Automática',
    fuelType: 'Gasolina',
    color: 'Plata',
    image: 'https://hondaimagen.mx/Assets/ModelosNuevos/Img/Modelos//CIVIC-HYBRID/25/Apariencia/web/apariencia-1.jpg',
    description: 'El Honda Civic ofrece confiabilidad y estilo.'
  }
]
