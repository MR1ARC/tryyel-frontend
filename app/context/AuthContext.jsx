'use client'

import {createContext, useContext, useState} from 'react'

const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [isSentOtp, setIsSentOtp] = useState(false)
    const [timer , setTimer] = useState(30)


    const login = () => {
        setIsAuthenticated(true)
    }


    const logout = () => {
        setIsAuthenticated(false)
    }

    const sendOtp = () => {
        setIsSentOtp((prev) => !prev)
    }

    

    return (
        <AuthContext.Provider value={{isAuthenticated, login, logout, isSentOtp, sendOtp, timer, setTimer}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)