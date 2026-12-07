const express = require('express')
const router = express.Router()
const { adminAuth } = require('../middleware/auth')
const Order = require('../models/Order')
const Product = require('../models/AddProduct')
const User = require('../models/User')

router.get('/', adminAuth, async (req, res) => {
	try {
		const usersCount = await User.countDocuments()
		const productsCount = await Product.countDocuments()

		const ordersCount = await Order.countDocuments()
		const revenueAgg = await Order.aggregate([
			{ $match: { status: { $in: ['Delivered', 'Completed'] } } },
			{ $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } }
		])

		// daily sales for last 7 days
		const last7 = new Date()
		last7.setDate(last7.getDate() - 6)
		const dailySales = await Order.aggregate([
			{
				$match: {
					createdAt: { $gte: last7 },
					status: { $in: ['Delivered', 'Completed'] }
				}
			},
			{
				$group: {
					_id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
					total: { $sum: '$totalPrice' },
					count: { $sum: 1 }
				}
			},
			{ $sort: { _id: 1 } }
		])

		// top 5 products
		const topProducts = await Order.aggregate([
			{ $unwind: '$items' },
			{ $group: { _id: '$items.productId', qty: { $sum: '$items.qty' } } },
			{ $sort: { qty: -1 } },
			{ $limit: 5 },
			{
				$lookup: {
					from: 'products',
					localField: '_id',
					foreignField: '_id',
					as: 'product'
				}
			},
			{ $unwind: '$product' },
			{
				$project: { qty: 1, title: '$product.title', images: '$product.images' }
			}
		])

		res.json({
			usersCount,
			productsCount,
			ordersCount,
			revenue: revenueAgg[0]?.totalRevenue || 0,
			dailySales,
			topProducts
		})
	} catch (err) {
		res.status(500).json({ msg: 'Server error' })
	}
})

module.exports = router
