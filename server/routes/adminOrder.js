const express = require('express')
const router = express.Router()
const { adminAuth } = require('../middleware/auth')
const Order = require('../models/Order')
const Product = require('../models/AddProduct')

// GET ALL ORDERS (Admin)
router.get('/', adminAuth, async (req, res) => {
	try {
		const orders = await Order.find()
			.populate('user', 'name email phone')
			.populate('items.productId', 'name price image') // FIXED
			.populate('courier.assignedTo', 'name phone')

		res.json(orders)
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

// UPDATE ORDER STATUS
router.patch('/:orderId/status', adminAuth, async (req, res) => {
	try {
		const { status } = req.body
		const order = await Order.findById(req.params.orderId)

		if (!order) return res.status(404).json({ msg: 'Order not found' })

		order.status = status
		if (status === 'Delivered') {
			order.deliveredAt = new Date()
		}

		await order.save()

		res.json({ msg: 'Order status updated', order })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

// ASSIGN COURIER + GENERATE OTP
router.patch('/:orderId/assign', adminAuth, async (req, res) => {
	try {
		const { courierName, trackingNumber, deliveryUserId } = req.body

		const order = await Order.findById(req.params.orderId)
		if (!order) return res.status(404).json({ msg: 'Order not found' })

		order.courier = {
			name: courierName,
			trackingNumber,
			assignedTo: deliveryUserId
		}

		// OTP
		order.deliveryOtp = Math.floor(100000 + Math.random() * 900000).toString()

		await order.save()

		// TODO: sendEmail or SMS here (optional)

		res.json({
			msg: 'Courier assigned & OTP generated',
			deliveryOtp: order.deliveryOtp
		})
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

// VERIFY OTP DELIVERY + STOCK REDUCE
router.post('/:orderId/verify-delivery', adminAuth, async (req, res) => {
	try {
		const { otp } = req.body
		const order = await Order.findById(req.params.orderId)

		if (!order) return res.status(404).json({ msg: 'Order not found' })

		if (order.deliveryOtp !== otp) {
			return res.status(400).json({ msg: 'Invalid OTP' })
		}

		// mark delivered
		order.status = 'Delivered'
		order.deliveredAt = new Date()
		order.deliveryOtp = undefined

		await order.save()

		// Update stock
		for (const item of order.items) {
			await Product.updateOne(
				{ 'variants.sku': item.variantSku },
				{
					$inc: { 'variants.$.stock': -item.qty }
				}
			)
		}

		res.json({ msg: 'Order delivered and stock updated' })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

module.exports = router
