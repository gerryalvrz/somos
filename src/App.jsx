import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PrivyProvider } from '@privy-io/react-auth'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import LoginScreen from './components/LoginScreen'
import Inicio from './pages/Inicio'
import Conoce from './pages/Conoce'
import Afiliate from './pages/Afiliate'

function AppContent() {
  const { authenticated } = useAuth()

  if (!authenticated) {
    return <LoginScreen />
  }

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/conoce" element={<Conoce />} />
            <Route path="/afiliate" element={<Afiliate />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

function App() {
  return (
    <PrivyProvider
      appId={import.meta.env.VITE_PRIVY_APP_ID}
      config={{
        appearance: {
          theme: 'light',
          accentColor: '#006847',
          logo: '/somoscom.svg',
        },
        embeddedWallets: {
          createOnLogin: 'users-without-wallets',
        },
        loginMethods: ['email'],
      }}
    >
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </PrivyProvider>
  )
}

export default App
