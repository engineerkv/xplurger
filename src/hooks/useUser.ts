import { useAppSelector } from '../store/hooks'

/**
 * Custom hook for user feature
 */
export const useUser = () => {
  const { currentUser, loading, error } = useAppSelector(state => state.user)

  return {
    user: currentUser,
    loading,
    error,
  }
}

