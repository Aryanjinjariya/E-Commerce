const express = require('express')
const router = express.Router()
const { auth, adminAuth } = require('../middleware/auth')
const Product = require('../models/AddProduct')

// CREATE
router.post('/products', auth, adminAuth, async (req, res) => {
	const p = new Product(req.body)
	await p.save()
	res.json(p)
})

// READ ALL
router.get('/products', auth, adminAuth, async (req, res) => {
	const list = await Product.find().sort({ createdAt: -1 })
	res.json(list)
})

// UPDATE
router.put('/products/:id', auth, adminAuth, async (req, res) => {
	const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
		new: true
	})
	res.json(updated)
})

// DELETE
router.delete('/products/:id', auth, adminAuth, async (req, res) => {
	await Product.findByIdAndDelete(req.params.id)
	res.json({ msg: 'Deleted' })
})

module.exports = router
