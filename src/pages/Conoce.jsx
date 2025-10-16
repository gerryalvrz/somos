import { motion } from 'framer-motion'
import { Heart, Eye, Users, Lightbulb, Target, Globe, Network, Gavel, Settings } from 'lucide-react'
import MagnetLines from '../components/MagnetLines'
import GradualBlur from '../components/GradualBlur'
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack'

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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content - Left Side */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Conoce Más sobre <span className="text-gradient">SOMOS</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
                Somos un movimiento político innovador que combina la participación ciudadana tradicional con las tecnologías más avanzadas para crear un sistema democrático más transparente, eficiente y justo.
              </p>
            </motion.div>
            
            {/* MagnetLines Component - Right Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex justify-center lg:justify-end"
            >
              <MagnetLines
                rows={9}
                columns={9}
                containerSize="50vmin"
                lineColor="#006847"
                lineWidth="0.8vmin"
                lineHeight="5vmin"
                baseAngle={0}
                style={{ margin: "2rem auto" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ScrollStack Section */}
      <section className="pt-16 pb-10 md:pt-20 md:pb-12 bg-gradient-to-b from-slate-50/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <ScrollStack
            useWindowScroll={true}
            itemDistance={100}
            itemScale={0.03}
            itemStackDistance={30}
            stackPosition="25%"
            scaleEndPosition="10%"
            baseScale={0.85}
            rotationAmount={0}
            blurAmount={0.5}
          >
            <ScrollStackItem>
              <div className="flex items-center mb-4">
                <Network className="h-8 w-8 text-mexican-green mr-4" />
                <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  ¿Qué es SOMOS?
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Una red ciudadana, sin partidos ni jerarquías, que se organiza para proponer y construir desde lo local.
              </p>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="flex items-center mb-4">
                <Gavel className="h-8 w-8 text-mexican-green mr-4" />
                <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  ¿Qué hacemos?
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Escuchamos a la comunidad, deliberamos con evidencia, y proponemos soluciones con indicadores y metas.
              </p>
            </ScrollStackItem>

            <ScrollStackItem>
              <div className="flex items-center mb-4">
                <Settings className="h-8 w-8 text-mexican-green mr-4" />
                <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  ¿Cómo funcionamos?
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Con nodos locales y digitales, reglas claras, transparencia radical y herramientas digitales accesibles.
              </p>
            </ScrollStackItem>
          </ScrollStack>
        </div>
      </section>

      {/* Values Section */}
      <section className="pt-10 pb-20 md:pt-16">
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

export default Conoce
