const express = require('express')
const router = express.Router()
const { auth } = require('../middleware/auth')
const { check, validationResult } = require('express-validator')
const User = require('../models/User')

// GET profile
router.get('/', auth, async (req, res) => {
	try {
		const user = await User.findById(req.user.id).select('-password')
		res.json(user)
	} catch (err) {
		res.status(500).json({ msg: 'Server error' })
	}
})

// UPDATE profile
router.put(
	'/',
	[
		auth,
		[
			check('name', 'Name is required').optional().notEmpty(),
			check('email', 'Please include a valid email').optional().isEmail()
		]
	],
	async (req, res) => {
		const errors = validationResult(req)
		if (!errors.isEmpty())
			return res.status(400).json({ errors: errors.array() })
		const updates = {}
		const fields = ['name', 'email', 'address']
		fields.forEach(f => {
			if (req.body[f] !== undefined) updates[f] = req.body[f]
		})
		try {
			const user = await User.findByIdAndUpdate(req.user.id, updates, {
				new: true
			}).select('-password')
			res.json(user)
		} catch (err) {
			res.status(500).json({ msg: 'Server error' })
		}
	}
)

module.exports = router
