import axios from 'axios'

const API_URL = 'http://0.0.0.0:8000'

const loginUser = async (credentials) => {
    try {
        const params = new URLSearchParams();
        for ( const key in credentials ) {
            params.append(key, credentials[key])
        }

        const response = await axios.post(`${API_URL}/api/users/token`, params, {
            headers: {'Content-Type': 'application/x-www-form-urlencoded'}
        }); return response.data;
    } catch (error) {
        console.error('login error: ', error);
        throw error
    }
}

const createUser = async (data) => {
    try{
        const response = await axios.post(`${API_URL}/api/users`, data)
        return response.data
    } catch (error) {
        console.error('user creation Failed:', error);
        throw error
    }
}

const fetchUserInfo = async (token) => {
    try {
        const response = axios.get(`${API_URL}/api/users/me`, {
            headers: {Authorization: `Bearer ${token}`}
        }); return response.data
    } catch (error) {
        console.error("Failed at geting user info:", error);
        throw error
    }
}

export {loginUser, createUser, fetchUserInfo}