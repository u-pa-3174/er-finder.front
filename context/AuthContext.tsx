import React, { createContext, useContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { setLogoutHandler, fetchLoginUserApi, LoginUser } from '../lib/api'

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
      const userData = await fetchLoginUserApi(uid, client, accessToken)
      setCurrentUser(userData)
      setIsLoggedIn(true)
      setIsGeneralUser(userData.hospital_id === null)
      return userData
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