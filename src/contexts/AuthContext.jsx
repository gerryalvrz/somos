import { createContext, useContext } from 'react'
import { usePrivy } from '@privy-io/react-auth'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const {
    ready,
    authenticated,
    user,
    login,
    logout,
    linkEmail,
    linkWallet
  } = usePrivy()

  const value = {
    authenticated,
    user,
    isLoading: !ready,
    login,
    logout,
    linkEmail,
    linkWallet
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
