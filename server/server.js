const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
const path = require('path')
require('dotenv').config()

const ProductRoute = require('./routes/AddProduct')
const EditProductRoute = require('./routes/EditProduct')
const multer = require('multer')
const upload = multer()
const UserRoute = require('./routes/User')
const authRoute = require('./routes/auth')
const cartRoute = require('./routes/cart')
const orderRoute = require('./routes/Order')

const app = express()

// ✅ Connect to MongoDB
connectDB()

// ✅ Middleware
app.use(cors())
app.use(express.json()) // <-- IMPORTANT
app.use(express.urlencoded({ extended: true })) //

// ✅ Serve uploads folder (so images are accessible)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// ✅ Test route
app.get('/', (req, res) => res.send('API is running'))

// ✅ Define routes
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

// ✅ Start Server
const PORT = process.env.PORT || 5500
app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
