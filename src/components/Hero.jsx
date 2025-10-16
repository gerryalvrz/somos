import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { Shield, Users, Heart } from 'lucide-react'
import GradualBlur from './GradualBlur'

const Hero = () => {
  const { login, authenticated, user, isLoading } = useAuth()

  // No auto-login needed since we have a login screen

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Subtle Circular Gradient Background */}
      <motion.div 
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse at top left, rgba(0, 104, 71, 0.3) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(206, 17, 38, 0.3) 0%, transparent 50%), linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            'radial-gradient(ellipse at top left, rgba(0, 104, 71, 0.4) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(206, 17, 38, 0.25) 0%, transparent 40%), linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            'radial-gradient(ellipse at top left, rgba(0, 104, 71, 0.25) 0%, transparent 40%), radial-gradient(ellipse at bottom right, rgba(206, 17, 38, 0.4) 0%, transparent 60%), linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            'radial-gradient(ellipse at top left, rgba(0, 104, 71, 0.3) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(206, 17, 38, 0.3) 0%, transparent 50%), linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
          ]
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      {/* Animated overlay */}
      <motion.div 
        className="absolute inset-0 bg-white/10"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card glass-card-hover rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
        >
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img 
              src="/somoscom.svg" 
              alt="SOMOS Logo" 
              className="h-32 md:h-48 w-auto mx-auto"
            />
          </motion.div>
          
          <motion.p 
            className="text-xl md:text-2xl text-slate-600 mb-8 font-inter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            SOMOS una red ciudadana que se organiza desde abajo, con tecnología y transparencia.
          </motion.p>

          {/* Feature Icons */}
          <motion.div 
            className="flex justify-center space-x-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="flex flex-col items-center">
              <Shield className="h-8 w-8 text-mexican-green mb-2" />
              <span className="text-sm text-slate-600">Seguridad</span>
            </div>
            <div className="flex flex-col items-center">
              <Users className="h-8 w-8 text-mexican-green mb-2" />
              <span className="text-sm text-slate-600">Comunidad</span>
            </div>
            <div className="flex flex-col items-center">
              <Heart className="h-8 w-8 text-mexican-green mb-2" />
              <span className="text-sm text-slate-600">Compromiso</span>
            </div>
          </motion.div>

          {/* Login Status */}
          {authenticated ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="text-green-600 font-medium">
                ¡Bienvenido, {user?.email?.address || 'usuario'}!
              </div>
              <motion.a
                href="/afiliate"
                className="inline-block bg-mexican-green text-white px-8 py-3 rounded-full font-medium hover:bg-mexican-green/90 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Gracias por entrar. Completa tu afiliación.
              </motion.a>
            </motion.div>
          ) : isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="text-slate-600"
            >
              Iniciando sesión...
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="text-slate-600"
            >
              Preparando tu experiencia...
            </motion.div>
          )}
        </motion.div>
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
    </section>
  )
}

export default Hero
