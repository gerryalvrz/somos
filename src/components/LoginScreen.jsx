import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { Shield, Users, Heart, Mail } from 'lucide-react'

const LoginScreen = () => {
  const { login, isLoading } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative">
      {/* Animated Background */}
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
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-card glass-card-hover rounded-3xl p-8 md:p-12 max-w-2xl mx-auto"
        >
          {/* Logo */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img 
              src="/somoscom.svg" 
              alt="SOMOS Logo" 
              className="h-24 md:h-32 w-auto mx-auto"
            />
          </motion.div>
          
          {/* Title */}
          <motion.h1 
            className="text-3xl md:text-4xl font-jura font-bold text-slate-800 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Bienvenido a SOMOS
          </motion.h1>
          
          <motion.p 
            className="text-lg text-slate-600 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Una red ciudadana que se organiza desde abajo, con tecnología y transparencia.
          </motion.p>

          {/* Login Button */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              onClick={() => login()}
              disabled={isLoading}
              className="w-full bg-mexican-green text-white py-4 px-6 rounded-lg font-medium hover:bg-mexican-green/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="h-5 w-5" />
              <span>{isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión con Email'}</span>
            </motion.button>
          </motion.div>

          {/* Feature Icons */}
          <motion.div 
            className="flex justify-center space-x-8 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="flex flex-col items-center">
              <Shield className="h-6 w-6 text-mexican-green mb-2" />
              <span className="text-sm text-slate-600">Seguridad</span>
            </div>
            <div className="flex flex-col items-center">
              <Users className="h-6 w-6 text-mexican-green mb-2" />
              <span className="text-sm text-slate-600">Comunidad</span>
            </div>
            <div className="flex flex-col items-center">
              <Heart className="h-6 w-6 text-mexican-green mb-2" />
              <span className="text-sm text-slate-600">Compromiso</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default LoginScreen
