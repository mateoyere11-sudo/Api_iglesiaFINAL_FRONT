import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(null)

export default function AuthProvider({ children }) {
    const [isSession, setisSession] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const loadSession = async () => {
            try {
                const token = await AsyncStorage.getItem('@session')
                if (token) setisSession(token)
            } catch (error) {
                console.error(error)
            } finally {
                setIsLoading(false)
            }
        }
        loadSession()
    }, [])

    return (
        <AuthContext.Provider value={{ isSession, setisSession, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)