import { createContext } from 'react'

/**
 * Holds the current demo auth state ({ user, signup, login, logout }).
 * The provider (AuthProvider.jsx) is the only place that reads/writes storage.
 * Swap this file's provider implementation for a real backend later without
 * touching any component that consumes useAuth().
 */
export const AuthContext = createContext(null)
