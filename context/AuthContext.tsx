import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'
import { setLogoutHandler } from '../pages/lib/api'

interface LoginUser {
  id: number
  email: string
  hospital_id: number | null
}

interface AuthContextType {
  isLoggedIn: boolean
  isGeneralUser: boolean
  currentUser: LoginUser | null
  login: (uid: string, client: string, accessToken: string) => Promise<LoginUser | null>
  logout: () => void
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isGeneralUser, setIsGeneralUser] = useState(false)
  const [currentUser, setCurrentUser] = useState<LoginUser | null>(null)

  const fetchUser = async (uid: string, client: string, accessToken: string): Promise<LoginUser | null> => {
    try {
      const res = await axios.get<LoginUser>(`${process.env.NEXT_PUBLIC_API_URL}/login_user`, {
        headers: { uid, client, 'access-token': accessToken }
      })
      setCurrentUser(res.data)
      setIsLoggedIn(true)
      setIsGeneralUser(res.data.hospital_id === null)
      return res.data
    } catch (error) {
      Cookies.remove('uid')
      Cookies.remove('client')
      Cookies.remove('access-token')
      setIsLoggedIn(false)
      setIsGeneralUser(false)
      setCurrentUser(null)
      return null
    }
  }

  const logout = () => {
    Cookies.remove('uid')
    Cookies.remove('client')
    Cookies.remove('access-token')
    setIsLoggedIn(false)
    setIsGeneralUser(false)
    setCurrentUser(null)
  }

  useEffect(() => {
    const uid = Cookies.get('uid')
    const client = Cookies.get('client')
    const accessToken = Cookies.get('access-token')
    if (uid && client && accessToken) {
      fetchUser(uid, client, accessToken)
    }
  }, [])

  useEffect(() => {
    setLogoutHandler(logout)
  }, [])

  const login = async (uid: string, client: string, accessToken: string): Promise<LoginUser | null> => {
    return await fetchUser(uid, client, accessToken)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, isGeneralUser, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)