const express = require('express')
const router = express.Router()
const { auth } = require('../middleware/auth')
const User = require('../models/User')
const Order = require('../models/Order')

// ============================
// PLACE ORDER
// ============================
router.post('/', auth, async (req, res) => {
	const { shippingAddress, paymentMethod } = req.body

	try {
		if (!shippingAddress || !paymentMethod) {
			return res.status(400).json({
				msg: 'Shipping address & payment method required'
			})
		}

		// ✅ FIX: use correct field name
		const user = await User.findById(req.user.id).populate('cart.product')

		if (!user) return res.status(404).json({ msg: 'User not found' })

		if (!user.cart || user.cart.length === 0) {
			return res.status(400).json({ msg: 'Cart is empty' })
		}

		// ✅ FIX: map correct structure
		const items = user.cart.map(ci => ({
			productId: ci.product?._id,
			quantity: ci.quantity,
			priceAtPurchase: ci.product?.price
		}))

		// ❌ prevent broken data
		if (items.some(i => !i.productId)) {
			return res.status(400).json({
				msg: 'Product missing in cart. Fix cart data.'
			})
		}

		// 💰 total
		const totalAmount = items.reduce(
			(acc, item) => acc + item.priceAtPurchase * item.quantity,
			0
		)

		const order = new Order({
			user: user._id,
			items,
			totalAmount,
			shippingAddress,
			paymentMethod,
			status: 'Pending'
		})

		await order.save()

		// 🧹 clear cart
		user.cart = []
		await user.save()

		res.json(order)
	} catch (err) {
		console.error('ORDER ERROR:', err)
		res.status(500).json({
			msg: 'Server error',
			error: err.message
		})
	}
})

// ============================
// GET USER ORDERS
// ============================
router.get('/', auth, async (req, res) => {
	try {
		const orders = await Order.find({ user: req.user.id }).sort({
			createdAt: -1
		}) // ❌ REMOVE populate

		res.json(orders)
	} catch (err) {
		console.error('GET ORDER ERROR:', err) // 🔥 IMPORTANT
		res.status(500).json({
			msg: 'Server error',
			error: err.message
		})
	}
})

// ============================
// CANCEL ORDER
// ============================
router.put('/:id/cancel', auth, async (req, res) => {
	try {
		const order = await Order.findById(req.params.id)

		if (!order) {
			return res.status(404).json({ msg: 'Order not found' })
		}

		if (order.status !== 'Pending') {
			return res.status(400).json({
				msg: 'Only pending orders can be cancelled'
			})
		}

		order.status = 'Cancelled'
		order.cancelledAt = new Date()

		await order.save()

		res.json(order)
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

module.exports = router
