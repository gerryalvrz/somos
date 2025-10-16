import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { getUserInsignias } from '../lib/celo'

/**
 * Custom hook for managing user insignias
 * Handles fetching and managing insignia data
 */
export const useInsignia = () => {
  const { authenticated, user } = useAuth()
  const [insignias, setInsignias] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch user's insignias when authenticated
  useEffect(() => {
    const fetchInsignias = async () => {
      if (!authenticated || !user?.wallet?.address) {
        setInsignias([])
        return
      }

      setLoading(true)
      setError(null)

      try {
        // TODO: Replace with actual contract call
        const result = await getUserInsignias(user.wallet.address)
        
        if (result.success) {
          setInsignias(result.insignias || [])
        } else {
          setError(result.error || 'Failed to fetch insignias')
        }
      } catch (err) {
        console.error('Error fetching insignias:', err)
        setError(err.message || 'Failed to fetch insignias')
      } finally {
        setLoading(false)
      }
    }

    fetchInsignias()
  }, [authenticated, user?.wallet?.address])

  // Refresh insignias
  const refreshInsignias = async () => {
    if (!authenticated || !user?.wallet?.address) return

    setLoading(true)
    setError(null)

    try {
      const result = await getUserInsignias(user.wallet.address)
      
      if (result.success) {
        setInsignias(result.insignias || [])
      } else {
        setError(result.error || 'Failed to refresh insignias')
      }
    } catch (err) {
      console.error('Error refreshing insignias:', err)
      setError(err.message || 'Failed to refresh insignias')
    } finally {
      setLoading(false)
    }
  }

  // Get insignia by ID
  const getInsigniaById = (id) => {
    return insignias.find(insignia => insignia.id === id || insignia.tokenId === id)
  }

  // Check if user has any insignias
  const hasInsignias = insignias.length > 0

  return {
    insignias,
    loading,
    error,
    hasInsignias,
    refreshInsignias,
    getInsigniaById
  }
}
