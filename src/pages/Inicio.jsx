import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import { Target, Users, Zap, Shield } from 'lucide-react'
import GradualBlur from '../components/GradualBlur'

const Inicio = () => {
  const features = [
    {
      icon: Target,
      title: 'Objetivos Claros',
      description: 'Trabajamos por un México más justo, transparente y participativo.'
    },
    {
      icon: Users,
      title: 'Comunidad Activa',
      description: 'Miles de ciudadanos comprometidos con el cambio social.'
    },
    {
      icon: Zap,
      title: 'Tecnología Avanzada',
      description: 'Utilizamos blockchain y tecnologías descentralizadas para mayor transparencia.'
    },
    {
      icon: Shield,
      title: 'Seguridad Garantizada',
      description: 'Tus datos están protegidos con la más alta seguridad criptográfica.'
    }
  ]

  return (
    <div className="pt-16">
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ¿Por qué elegir SOMOS?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Somos el primer movimiento político mexicano que combina la participación ciudadana tradicional con las tecnologías más avanzadas del siglo XXI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover rounded-2xl p-6 text-center"
              >
                <feature.icon className="h-12 w-12 text-mexican-green mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-800 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card glass-card-hover rounded-3xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ¿Listo para ser parte del cambio?
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Únete a miles de mexicanos que ya están construyendo el futuro de nuestro país.
            </p>
            <motion.a
              href="/afiliate"
              className="inline-block bg-mexican-green text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-mexican-green/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Afíliate Ahora
            </motion.a>
          </motion.div>
        </div>
      </section>
      
      {/* GradualBlur at bottom of page */}
      <GradualBlur
        target="page"
        position="bottom"
        height="6rem"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential={true}
        opacity={1}
      />
    </div>
  )
}

export default Inicio
