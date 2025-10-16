import { motion } from 'framer-motion'
import { Shield, Calendar, Award } from 'lucide-react'

const InsigniaCard = ({ insignia }) => {
  if (!insignia) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover rounded-2xl p-6 border-2 border-mexican-green/20"
    >
      <div className="text-center">
        {/* Insignia Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200 }}
          className="relative mb-4"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-mexican-green to-mexican-green/80 rounded-full flex items-center justify-center shadow-lg">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-mexican-green/30 rounded-full"
          />
        </motion.div>

        {/* Insignia Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-xl font-jura font-bold text-slate-800 mb-2">
            {insignia.name}
          </h3>
          <p className="text-mexican-green font-medium mb-4">
            Insignia #{insignia.id}
          </p>
          
          {/* Details */}
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center justify-center">
              <Calendar className="h-4 w-4 mr-2" />
              <span>Emitida: {insignia.date}</span>
            </div>
            <div className="flex items-center justify-center">
              <Award className="h-4 w-4 mr-2" />
              <span>Miembro Fundador</span>
            </div>
          </div>
        </motion.div>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-4"
        >
          <span className="inline-block bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full">
            ✓ Verificada
          </span>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default InsigniaCard
