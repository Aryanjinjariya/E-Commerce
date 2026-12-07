const express = require('express')
const router = express.Router()
const { auth, adminAuth } = require('../middleware/auth')
const User = require('../models/User')

// GET ALL USERS
router.get('/users', auth, adminAuth, async (req, res) => {
	const users = await User.find().select('-password')
	res.json(users)
})

// DELETE USER
router.delete('/users/:id', auth, adminAuth, async (req, res) => {
	await User.findByIdAndDelete(req.params.id)
	res.json({ msg: 'User deleted' })
})

module.exports = router
