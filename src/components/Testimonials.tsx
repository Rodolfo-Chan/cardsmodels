const testimonials = [
  {
    id: 1,
    name: 'Juan Pérez',
    role: 'Cliente satisfecho',
    content: 'Excelente servicio y atención. Encontré el auto perfecto para mi familia.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 2,
    name: 'María Gómez',
    role: 'Compradora frecuente',
    content: 'La mejor experiencia de compra de auto que he tenido. Totalmente recomendado.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 3,
    name: 'Carlos Rodríguez',
    role: 'Primera compra',
    content: 'Asesoramiento profesional y precios competitivos. Volveré para mi próximo auto.',
    avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
  }
]

export default function Testimonials() {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">Lo que dicen nuestros clientes</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text='+testimonial.name.charAt(0)
                  }}
                />
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}