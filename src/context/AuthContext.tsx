import React, { createContext, useContext, useState } from 'react'

interface AuthContextType {
  isLoggedIn: boolean
  username: string | null
  token: string | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

const FAKE_CREDENTIALS = { username: 'admin', password: 'password123' }
const FAKE_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake-token-cinevault'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('auth_token')
  )
  const [username, setUsername] = useState<string | null>(() =>
    localStorage.getItem('auth_username')
  )

  const isLoggedIn = !!token

  const login = (user: string, password: string): boolean => {
    if (user === FAKE_CREDENTIALS.username && password === FAKE_CREDENTIALS.password) {
      localStorage.setItem('auth_token', FAKE_TOKEN)
      localStorage.setItem('auth_username', user)
      setToken(FAKE_TOKEN)
      setUsername(user)
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_username')
    setToken(null)
    setUsername(null)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
