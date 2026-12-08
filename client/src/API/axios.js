import axios from 'axios'

const API = axios.create({
	baseURL: 'https://e-commerce-1-6wz6.onrender.com/api'
})
API.interceptors.request.use(req => {
	const token = localStorage.getItem('token')

	console.log('TOKEN:', token) // 👈 DEBUG

	if (token) {
		req.headers['x-auth-token'] = token
	}

	return req
})

export default API
