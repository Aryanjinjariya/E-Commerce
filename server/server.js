const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
const path = require('path')
require('dotenv').config()

const ProductRoute = require('./routes/AddProduct')
const EditProductRoute = require('./routes/EditProduct')
const UserRoute = require('./routes/User')
const authRoute = require('./routes/auth')
const cartRoute = require('./routes/cart')
const orderRoute = require('./routes/Order')

const app = express()

// Connect MongoDB
connectDB()

// Allowed frontend origins
const allowedOrigins = [
	'http://localhost:5173',
	'https://e-commerce-qnx9pwtn0-aryan-jinjariya-projects.vercel.app'
]

// CORS configuration
app.use(
	cors({
		origin: (origin, callback) => {
			if (!origin || allowedOrigins.includes(origin)) {
				return callback(null, true)
			}

			return callback(new Error(`CORS blocked origin: ${origin}`))
		},
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization', 'x-auth-token']
	})
)

// Body parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve uploaded product images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// API health check
app.get('/', (req, res) => {
	res.status(200).json({
		success: true,
		message: 'E-Commerce API is running'
	})
})

// API routes
app.use('/api/products', ProductRoute)
app.use('/api/editproduct', EditProductRoute)
app.use('/api/users', UserRoute)
app.use('/api/auth', authRoute)
app.use('/api/newsletter', require('./routes/newsletter'))
app.use('/api/cart', cartRoute)
app.use('/api/orders', orderRoute)
app.use('/api/profile', require('./routes/Profile'))
app.use('/api/adminauth', require('./routes/adminAuth'))
app.use('/api/adminuser', require('./routes/adminUser'))
app.use('/api/adminorder', require('./routes/adminOrder'))
app.use('/api/adminproducts', require('./routes/adminProduct'))
app.use('/api/adminstate', require('./routes/AdminState'))

// Handle unknown API routes
app.use('/api', (req, res) => {
	res.status(404).json({
		success: false,
		message: 'API route not found'
	})
})

// Global error handler
app.use((err, req, res, next) => {
	console.error('Server Error:', err.message)

	if (err.message.startsWith('CORS blocked origin:')) {
		return res.status(403).json({
			success: false,
			message: 'Origin not allowed by CORS'
		})
	}

	res.status(500).json({
		success: false,
		message: 'Internal server error'
	})
})

// Start server
const PORT = process.env.PORT || 5500

app.listen(PORT, () => {
	console.log(`E-Commerce server running on port ${PORT}`)
})
