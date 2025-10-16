import { motion } from 'framer-motion'
import { Heart, Eye, Users, Lightbulb, Target, Globe } from 'lucide-react'

const Conoce = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compromiso Social',
      description: 'Creemos en un México donde todos tengan las mismas oportunidades de prosperar.'
    },
    {
      icon: Eye,
      title: 'Transparencia Total',
      description: 'Todas nuestras acciones y decisiones son públicas y auditables.'
    },
    {
      icon: Users,
      title: 'Participación Ciudadana',
      description: 'Tu voz importa. Cada decisión se toma con la participación de la comunidad.'
    },
    {
      icon: Lightbulb,
      title: 'Innovación Tecnológica',
      description: 'Utilizamos las mejores tecnologías para hacer más eficiente la democracia.'
    },
    {
      icon: Target,
      title: 'Resultados Medibles',
      description: 'Cada proyecto tiene objetivos claros y métricas de éxito definidas.'
    },
    {
      icon: Globe,
      title: 'Impacto Global',
      description: 'Nuestro modelo puede ser replicado en otros países para mejorar la democracia mundial.'
    }
  ]

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-jura font-bold text-slate-800 mb-6">
              Conoce Más sobre <span className="text-gradient">SOMOS</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto">
              Somos un movimiento político innovador que combina la participación ciudadana tradicional con las tecnologías más avanzadas para crear un sistema democrático más transparente, eficiente y justo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Three Blocks Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Bloque 1 - ¿Qué es SOMOS? */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card glass-card-hover rounded-3xl p-8"
            >
              <h2 className="text-2xl font-jura font-bold text-slate-800 mb-4">
                ¿Qué es SOMOS?
              </h2>
              <p className="text-slate-600">
                Una red ciudadana, sin partidos ni jerarquías, que se organiza para proponer y construir desde lo local.
              </p>
            </motion.div>

            {/* Bloque 2 - ¿Qué hacemos? */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-card glass-card-hover rounded-3xl p-8"
            >
              <h2 className="text-2xl font-jura font-bold text-slate-800 mb-4">
                ¿Qué hacemos?
              </h2>
              <p className="text-slate-600">
                Escuchamos a la comunidad, deliberamos con evidencia, y proponemos soluciones con indicadores y metas.
              </p>
            </motion.div>

            {/* Bloque 3 - ¿Cómo funcionamos? */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="glass-card glass-card-hover rounded-3xl p-8"
            >
              <h2 className="text-2xl font-jura font-bold text-slate-800 mb-4">
                ¿Cómo funcionamos?
              </h2>
              <p className="text-slate-600">
                Con nodos locales y digitales, reglas claras, transparencia radical y herramientas digitales accesibles.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-jura font-bold text-slate-800 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Los principios que guían cada una de nuestras acciones y decisiones.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <value.icon className="h-12 w-12 text-mexican-green mb-4" />
                <h3 className="text-xl font-jura font-semibold text-slate-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-slate-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card glass-card-hover rounded-3xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-jura font-bold text-slate-800 mb-6">
              ¿Te identificas con nuestros valores?
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Únete a nosotros y forma parte del cambio que México necesita.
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
    </div>
  )
}

export default Conoce
