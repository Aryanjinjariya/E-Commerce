const express = require('express')
const router = express.Router()
const Product = require('../models/AddProduct')

// @route   PUT api/products/:id
// @desc    Edit an existing product
// @access  Public (no token)
router.put('/:id', async (req, res) => {
	const { name, section, category, description, price } = req.body
	const productId = req.params.id

	try {
		// ✅ Correct method call (no line break)
		let product = await Product.findById(productId)

		if (!product) {
			return res.status(404).json({ msg: 'Product not found' })
		}

		// ✅ Update product fields
		product.name = name || product.name
		product.section = section || product.section
		product.category = category || product.category
		product.description = description || product.description
		product.price = price || product.price

		// ✅ Save the updated product
		await product.save()

		// ✅ Send only one response
		return res.json({ message: 'Product updated successfully', product })
	} catch (err) {
		console.error(err.message)
		return res.status(500).send('Server Error')
	}
})

module.exports = router
