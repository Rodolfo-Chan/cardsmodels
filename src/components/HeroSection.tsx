import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section className="relative h-96 flex items-center justify-center bg-gray-900 text-white overflow-hidden">
      {/* Capa de video de fondo */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://cdn.pixabay.com/video/2025/06/02/283310_large.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Capa oscura encima del video */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Contenido */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Encuentra el auto de tus sueños
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Las mejores marcas y modelos al mejor precio del mercado
        </p>
        <button className="bg-car-primary hover:bg-car-secondary text-white font-bold py-3 px-8 rounded-full transition">
          Explorar Autos
        </button>
      </motion.div>
    </section>
  )
}
