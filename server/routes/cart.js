const express = require('express')
const router = express.Router()
const { auth } = require('../middleware/auth') // make sure this is default export
const User = require('../models/User')
const Product = require('../models/AddProduct')

// @route   GET /api/cart
// @desc    Get logged-in user's cart
// @access  Private
router.get('/', auth, async (req, res) => {
	try {
		const user = await User.findById(req.user.id).populate('cart.product')

		if (!user) {
			return res.status(404).json({ msg: 'User not found' })
		}

		res.json(user.cart)
	} catch (e) {
		console.error(e)
		res.status(500).json({ msg: 'Server error' })
	}
})

// @route   POST /api/cart
// @desc    Add product to cart
// @access  Private
router.post('/', auth, async (req, res) => {
	try {
		const { productId, quantity } = req.body
		const user = await User.findById(req.user.id)

		// Check if product exists
		const product = await Product.findById(productId)
		if (!product) return res.status(404).json({ msg: 'Product not found' })

		// Check if product already in cart
		const itemIndex = user.cart.findIndex(
			item => item.product.toString() === productId
		)

		if (itemIndex > -1) {
			// If exists, update quantity
			user.cart[itemIndex].quantity += quantity
		} else {
			// If not, add new item
			user.cart.push({ product: productId, quantity })
		}

		await user.save()
		res.json(user.cart)
	} catch (e) {
		console.error(e)
		res.status(500).json({ msg: 'Server error' })
	}
})

// @route   DELETE /api/cart/:productId
// @desc    Remove product from cart
// @access  Private
router.delete('/:productId', auth, async (req, res) => {
	try {
		const user = await User.findById(req.user.id)
		const { productId } = req.params

		// Filter out the product to remove it
		user.cart = user.cart.filter(item => item.product.toString() !== productId)

		await user.save()
		res.json(user.cart)
	} catch (e) {
		console.error(e)
		res.status(500).json({ msg: 'Server error' })
	}
})

module.exports = router
