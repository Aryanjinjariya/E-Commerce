const express = require('express')
const router = express.Router()
const adminAuth = require('../middleware/adminAuth')
const Order = require('../models/Order')
const Product = require('../models/Product')
const crypto = require('crypto')

// get orders
router.get('/', adminAuth, async (req, res) => {
	const orders = await Order.find().populate('user').sort({ createdAt: -1 })
	res.json(orders)
})

// update status
router.patch('/:orderId/status', adminAuth, async (req, res) => {
	const { status } = req.body
	const order = await Order.findById(req.params.orderId)
	if (!order) return res.status(404).json({ msg: 'Order not found' })

	order.status = status
	if (status === 'Delivered') order.deliveredAt = new Date()
	await order.save()

	res.json({ msg: 'Order status updated', order })
})

// assign courier / set tracking
router.patch('/:orderId/assign', adminAuth, async (req, res) => {
	const { courierName, trackingNumber, deliveryUserId } = req.body
	const order = await Order.findById(req.params.orderId)
	order.courier = {
		name: courierName,
		trackingNumber,
		assignedTo: deliveryUserId
	}
	// generate delivery OTP
	order.deliveryOtp = Math.floor(100000 + Math.random() * 900000).toString()
	await order.save()

	// send OTP to user via SMS/email (use your sendEmail util or SMS provider)
	// sendEmail(order.user.email, 'Delivery OTP', `<p>Your OTP: ${order.deliveryOtp}</p>`)
	res.json({
		msg: 'Courier assigned and OTP generated',
		deliveryOtp: order.deliveryOtp
	})
})

// verify delivery (delivery person provides OTP via app)
router.post('/:orderId/verify-delivery', adminAuth, async (req, res) => {
	const { otp } = req.body
	const order = await Order.findById(req.params.orderId)
	if (!order) return res.status(404).json({ msg: 'Order not found' })

	if (order.deliveryOtp !== otp)
		return res.status(400).json({ msg: 'Invalid OTP' })
	order.status = 'Delivered'
	order.deliveredAt = new Date()
	order.deliveryOtp = undefined
	await order.save()

	// reduce stock (important)
	for (const it of order.items) {
		await Product.updateOne(
			{ 'variants.sku': it.variantSku },
			{ $inc: { 'variants.$.stock': -it.qty } }
		)
	}

	res.json({ msg: 'Order delivered and stock updated' })
})

// cancel/refund logic omitted for brevity - implement as needed
module.exports = router
