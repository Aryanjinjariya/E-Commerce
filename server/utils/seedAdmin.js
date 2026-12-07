// utils/seedAdmin.js
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('../models/User')
require('dotenv').config()
;(async () => {
	await mongoose.connect(process.env.MONGO_URI)
	const existing = await User.findOne({ email: 'admin@yourdomain.com' })
	if (existing) {
		console.log('Admin exists')
		process.exit(0)
	}

	const hashed = await bcrypt.hash('Admin@12345', 10) // change password
	await User.create({
		name: 'Admin',
		email: 'admin@yourdomain.com',
		password: hashed,
		role: 'admin'
	})

	console.log('Admin created. Change password before production.')
	process.exit(0)
})()
