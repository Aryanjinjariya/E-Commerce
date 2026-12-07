const jwt = require('jsonwebtoken')
const config = require('config')

// USER AUTH MIDDLEWARE
const auth = function (req, res, next) {
	const token = req.header('x-auth-token')

	// No token
	if (!token) {
		return res.status(401).json({ msg: 'No token, authorization denied' })
	}

	try {
		// Decode token
		const decoded = jwt.verify(token, config.get('jwtToken'))

		// Attach decoded user info (id, role)
		req.user = decoded.user

		next()
	} catch (err) {
		console.error('Auth middleware error:', err.message)
		res.status(401).json({ msg: 'Token is not valid' })
	}
}

// ADMIN CHECK MIDDLEWARE
const adminAuth = function (req, res, next) {
	if (!req.user) {
		return res.status(401).json({ msg: 'Unauthorized: No user token' })
	}

	if (req.user.role !== 'admin') {
		return res.status(403).json({ msg: 'Admins only: Access denied' })
	}

	next()
}

// Export both middleware functions correctly
module.exports = {
	auth,
	adminAuth
}
