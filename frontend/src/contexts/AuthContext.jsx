import {createContext, useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {loginUser, createUser, fetchUserInfo} from '../api'

const AuthContext = createContext({})

const AuthProvider = ({children}) => {

    const navigate = useNavigate()

    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('token'))

    useEffect(() => {
        if (token) {
            const getUser = async () => {
                const user = fetchUserInfo(token)
                setUser(user)
            }
            getUser();
        }
    }, [token])

    const login = async (username, password) => {
        const response = await loginUser(username, password)
        if (response?.access_token) {
            setToken(response.access_token)
            localStorage.setItem('token', response.access_token)
            const userProfile = fetchUserInfo(response.access_token)
            setUser(userProfile)
            navigate('/')
        }
    }

    const registerUser = async (username, email, hash_password) => {
        await createUser(username, email, hash_password)
        navigate('/login')
    }

    const logout = async () => {
        setToken(null)
        setUser(null)
        localStorage.removeItem('token')
    }

  return (
    <AuthContext.Provider value={{user, token, login, registerUser, logout}}>
        {children}
    </AuthContext.Provider>
  )
}

export {AuthProvider, AuthContext}