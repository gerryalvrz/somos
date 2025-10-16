import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { CheckCircle, Shield, User, Phone, Mail } from 'lucide-react'
import { storeAffiliation } from '../lib/canister'
import { mintInsignia } from '../lib/celo'
import InsigniaCard from '../components/InsigniaCard'
import Squares from '../components/Squares'
import GradualBlur from '../components/GradualBlur'

const Afiliate = () => {
  const { authenticated, user } = useAuth()
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [insigniaData, setInsigniaData] = useState(null)

  // Auto-populate email from Privy
  useEffect(() => {
    if (user?.email?.address) {
      setFormData(prev => ({
        ...prev,
        email: user.email.address
      }))
    }
  }, [user])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // TODO: Call canister to store form data
      const affiliationResult = await storeAffiliation(
        formData.email,
        formData.nombre,
        formData.telefono
      )

      if (affiliationResult.success) {
        // TODO: Call CELO contract to mint insignia
        const mintResult = await mintInsignia(user?.wallet?.address || 'mock-address')
        
        if (mintResult.success) {
          setInsigniaData({
            id: mintResult.tokenId,
            name: 'Insignia SOMOS',
            date: new Date().toLocaleDateString('es-MX')
          })
          setShowSuccess(true)
        }
      }
    } catch (error) {
      console.error('Error during affiliation:', error)
      alert('Hubo un error al procesar tu afiliación. Por favor, intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!authenticated) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-jura font-bold text-slate-800 mb-4">
            Inicia sesión para continuar
          </h1>
          <p className="text-slate-600">
            Necesitas estar autenticado para completar tu afiliación.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen relative">
      {/* Squares Background */}
      <div style={{ 
        width: '100%', 
        height: '100vh', 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        zIndex: 1,
        backgroundColor: '#ffffff',
        pointerEvents: 'auto'
      }}>
        <Squares 
          speed={0.5} 
          squareSize={40}
          direction='diagonal'
          borderColor='rgba(34, 197, 94, 0.3)'
          hoverFillColor='rgba(22, 163, 74, 0.6)'
        />
      </div>

      {/* Hero Section */}
      <section className="py-20 relative z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-jura font-bold text-slate-800 mb-6">
              Afíliate a <span className="text-gradient">SOMOS</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Registra tu participación y recibe tu medalla digital como constancia.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10 pointer-events-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card glass-card-hover rounded-3xl p-8"
          >
            <h2 className="text-2xl font-jura font-bold text-slate-800 mb-6">
              Formulario
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email (auto-populated) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Mail className="inline h-4 w-4 mr-2" />
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg text-slate-600"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Este campo se llena automáticamente con tu cuenta de Privy
                </p>
              </div>

              {/* Nombre (opcional) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <User className="inline h-4 w-4 mr-2" />
                  Nombre Completo (Opcional)
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Tu nombre completo"
                  className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-mexican-green/50 focus:border-mexican-green"
                />
              </div>

              {/* Teléfono (opcional) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Phone className="inline h-4 w-4 mr-2" />
                  Teléfono (Opcional)
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  placeholder="Tu número de teléfono"
                  className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-mexican-green/50 focus:border-mexican-green"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full bg-mexican-green text-white py-4 px-6 rounded-lg font-medium hover:bg-mexican-green/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? 'Procesando...' : 'Firmar afiliación'}
              </motion.button>
            </form>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <h3 className="text-xl font-jura font-semibold text-slate-800 mb-4 flex items-center">
                <Shield className="h-6 w-6 text-mexican-green mr-3" />
                ¿Qué es una Insignia?
              </h3>
              <p className="text-slate-600 mb-4">
                Tu insignia digital es un certificado único que te identifica como miembro oficial de SOMOS. 
                Es tu credencial de participación en el movimiento.
              </p>
              <ul className="text-sm text-slate-600 space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-mexican-green mr-2 mt-0.5 flex-shrink-0" />
                  <span>Identificación única como miembro</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-mexican-green mr-2 mt-0.5 flex-shrink-0" />
                  <span>Acceso a votaciones y decisiones</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-mexican-green mr-2 mt-0.5 flex-shrink-0" />
                  <span>Historial de participación</span>
                </li>
              </ul>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <h3 className="text-xl font-jura font-semibold text-slate-800 mb-4">
                Beneficios de Afiliarte
              </h3>
              <ul className="text-slate-600 space-y-3">
                <li className="flex items-start">
                  <span className="text-mexican-green mr-3">•</span>
                  <span>Participación directa en decisiones del movimiento</span>
                </li>
                <li className="flex items-start">
                  <span className="text-mexican-green mr-3">•</span>
                  <span>Acceso a información exclusiva y actualizaciones</span>
                </li>
                <li className="flex items-start">
                  <span className="text-mexican-green mr-3">•</span>
                  <span>Oportunidades de liderazgo y representación</span>
                </li>
                <li className="flex items-start">
                  <span className="text-mexican-green mr-3">•</span>
                  <span>Conectarte con otros miembros de la comunidad</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Success Modal */}
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 pointer-events-auto"
            onClick={() => setShowSuccess(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card glass-card-hover rounded-3xl p-8 max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-jura font-bold text-slate-800 mb-4">
                ¡Gracias por unirte!
              </h3>
              <p className="text-slate-600 mb-6">
                Tu insignia ha sido registrada.
              </p>
              {insigniaData && <InsigniaCard insignia={insigniaData} />}
              <div className="text-left mb-6">
                <p className="text-slate-600 mb-4">Tu participación te permite:</p>
                <ul className="text-slate-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-mexican-green mr-2">•</span>
                    <span>Proponer soluciones</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-mexican-green mr-2">•</span>
                    <span>Participar en nodos ciudadanos</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-mexican-green mr-2">•</span>
                    <span>Votar propuestas</span>
                  </li>
                </ul>
              </div>
              <motion.button
                onClick={() => setShowSuccess(false)}
                className="mt-6 bg-mexican-green text-white px-6 py-3 rounded-lg font-medium hover:bg-mexican-green/90 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continuar
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
      
      {/* GradualBlur at bottom */}
      <GradualBlur
        target="parent"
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

export default Afiliate
