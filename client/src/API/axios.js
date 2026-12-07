import axios from 'axios'

const API = axios.create({
	baseURL: 'http://localhost:5500/api'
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
