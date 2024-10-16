import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:8080/',
})

axiosInstance.defaults.headers.common['Content-Type'] = 'application/json'

export const setAuthToken = (token: string | null) => {
    if (token) {
        console.log('Auth token set to ', token)
        axiosInstance.defaults.headers.common['Authorization'] =
            `Bearer ${token}`
    } else {
        delete axiosInstance.defaults.headers.common['Authorization']
    }
}

export default axiosInstance
