const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const config = require('config')

const User = require('../models/User')

// ---------------------------------------------
// ADMIN REGISTER
// ---------------------------------------------
router.post('/register', async (req, res) => {
	try {
		const { name, email, password } = req.body

		let user = await User.findOne({ email })
		if (user) {
			return res.status(400).json({ msg: 'Admin already exists' })
		}

		// Create new admin user
		user = new User({
			name,
			email,
			password,
			role: 'admin' // IMPORTANT
		})

		// Hash password
		const salt = await bcrypt.genSalt(10)
		user.password = await bcrypt.hash(password, salt)

		await user.save()

		// Create token
		const payload = {
			user: {
				id: user.id,
				role: user.role // must include role
			}
		}

		const token = jwt.sign(payload, config.get('jwtToken'), {
			expiresIn: '7d'
		})

		res.json({ token })
	} catch (err) {
		console.error(err.message)
		res.status(500).send('Server Error')
	}
})

// ---------------------------------------------
// ADMIN LOGIN
// ---------------------------------------------
router.post('/login', async (req, res) => {
	try {
		const { email, password } = req.body

		let user = await User.findOne({ email })
		if (!user) {
			return res.status(400).json({ msg: 'Invalid Credentials' })
		}

		// Check if admin
		if (user.role !== 'admin') {
			return res.status(403).json({ msg: 'Not an admin' })
		}

		const isMatch = await bcrypt.compare(password, user.password)
		if (!isMatch) {
			return res.status(400).json({ msg: 'Invalid Credentials' })
		}

		// Create token
		const payload = {
			user: {
				id: user.id,
				role: user.role
			}
		}

		const token = jwt.sign(payload, config.get('jwtToken'), {
			expiresIn: '7d'
		})

		res.json({ token })
	} catch (err) {
		console.error(err.message)
		res.status(500).send('Server Error')
	}
})

module.exports = router
