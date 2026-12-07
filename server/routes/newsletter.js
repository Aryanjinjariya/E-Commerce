const express = require('express')
const Newsletter = require('../models/Newsletter')

const router = express.Router()

// Subscribe to newsletter
router.post('/', async (req, res) => {
	const { email } = req.body

	try {
		// Case-insensitive check for existing email
		const exists = await Newsletter.findOne({
			email: { $regex: `^${email}$`, $options: 'i' }
		})
		if (exists) {
			return res.status(400).json({ msg: 'Email already subscribed' })
		}

		const subscription = new Newsletter({ email })
		await subscription.save()

		res.json({ msg: 'Subscribed successfully' })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

module.exports = router
