import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { LogOut, Menu, X } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

const Navbar = () => {
  const location = useLocation()
  const { user, logout } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Panel + first link refs for focus management (mobile only)
  const panelRef = useRef(null)
  const firstLinkRef = useRef(null)

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/conoce', label: 'Conoce Más' },
    { path: '/afiliate', label: 'Afíliate' }
  ]

  const toggleMobileMenu = () => {
    console.log('Mobile menu toggled:', !isMobileMenuOpen)
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open')
    } else {
      document.body.classList.remove('mobile-menu-open')
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('mobile-menu-open')
    }
  }, [isMobileMenuOpen])

  // Focus first link when open + close on Esc (mobile only)
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') closeMobileMenu()
    }
    if (isMobileMenuOpen) {
      firstLinkRef.current?.focus()
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
  }, [isMobileMenuOpen])

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.25 }}
              className="flex items-center"
            >
              <img 
                src="/SOMOSL.svg" 
                alt="SOMOS Logo" 
                className="h-12 w-auto"
              />
            </motion.div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-mexican-green'
                    : 'text-slate-600 hover:text-mexican-green'
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-mexican-green"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop User info and logout */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-slate-600">
              {user?.email?.address}
            </div>
            <motion.button
              onClick={logout}
              className="flex items-center space-x-2 text-slate-600 hover:text-mexican-green transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <LogOut className="h-4 w-4" />
              <span>Salir</span>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={toggleMobileMenu}
              className="p-2 text-slate-600 hover:text-mexican-green transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay + Drawer (Tailwind-only) */}
      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[100] md:hidden"
          onClick={closeMobileMenu}
          aria-hidden
        />
      )}

      {/* Drawer */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        className={`fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white z-[101] md:hidden shadow-xl transform transition-transform duration-200 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b h-14 px-4">
          <div className="text-sm font-semibold">Menú</div>
          <button
            aria-label="Cerrar menú"
            className="rounded-lg p-2 hover:bg-gray-100"
            onClick={closeMobileMenu}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-2 p-4">
          {navItems.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              ref={i === 0 ? firstLinkRef : undefined}
              onClick={closeMobileMenu}
              className={`rounded-lg px-3 py-2 text-base ${location.pathname === item.path ? 'bg-gray-100 text-mexican-green' : 'text-slate-700 hover:bg-gray-100'}`}
            >
              {item.label}
            </Link>
          ))}

          <div className="border-t pt-4 mt-2">
            <div className="text-xs text-slate-500 mb-2 font-semibold">Usuario</div>
            <div className="text-sm text-slate-800 bg-gray-100 rounded px-2 py-1 mb-3">
              {user?.email?.address}
            </div>
            <button
              onClick={() => {
                logout()
                closeMobileMenu()
              }}
              className="inline-flex items-center justify-center gap-2 w-full rounded-lg px-4 py-2 text-sm font-semibold bg-red-500 text-white hover:bg-red-600"
            >
              <LogOut className="h-5 w-5" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </nav>
      </div>
    </motion.nav>
  )
}

export default Navbar
