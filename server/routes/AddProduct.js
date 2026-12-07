const express = require('express')
const router = express.Router()
const multer = require('multer')
const Product = require('../models/AddProduct')

// Multer upload settings
const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, 'uploads/'),
	filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
})

const upload = multer({ storage })

// -----------------------------
// ADD NEW PRODUCT
// -----------------------------
router.post('/', upload.single('image'), async (req, res) => {
	try {
		const { name, category, section, description, price } = req.body

		const newProduct = new Product({
			name,
			category,
			section,
			description,
			price,
			image: req.file ? req.file.filename : null
		})

		await newProduct.save()
		res.json({ message: 'Product added', product: newProduct })
	} catch (err) {
		console.error('Error:', err.message)
		res.status(500).json({ error: 'Server Error' })
	}
})

// -----------------------------
// GET ALL PRODUCTS
// -----------------------------
router.get('/', async (req, res) => {
	try {
		const products = await Product.find()
		res.json(products)
	} catch (err) {
		res.status(500).json({ error: 'Server Error' })
	}
})

// -----------------------------
// GET SINGLE PRODUCT BY ID (🔥 REQUIRED)
// -----------------------------
router.get('/:id', async (req, res) => {
	try {
		const product = await Product.findById(req.params.id)

		if (!product) {
			return res.status(404).json({ error: 'Product not found' })
		}

		res.json(product)
	} catch (err) {
		console.error('Error fetching product:', err)
		res.status(500).json({ error: 'Server Error' })
	}
})

// -----------------------------
// GET PRODUCTS BY SECTION (men, women, kids, etc.)
// -----------------------------
router.get('/section/:name', async (req, res) => {
	try {
		const section = req.params.name.toLowerCase()

		const products = await Product.find({
			section: { $regex: section, $options: 'i' }
		})

		res.json(products)
	} catch (err) {
		console.error(err)
		res.status(500).send('Server Error')
	}
})

module.exports = router
