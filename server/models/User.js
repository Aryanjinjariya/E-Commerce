// models/User.js
const mongoose = require('mongoose')

const CartItemSchema = new mongoose.Schema({
	product: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Product',
		required: true
	},
	quantity: { type: Number, default: 1, min: 1 }
})

const AddressSchema = new mongoose.Schema({
	street: String,
	city: String,
	state: String,
	zip: String,
	country: String
})

const UserSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		email: { type: String, required: true, unique: true, lowercase: true },
		password: { type: String, required: true },
		role: { type: String, enum: ['user', 'admin'], default: 'user' },
		address: AddressSchema,
		cart: [CartItemSchema],
		orders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }]
	},
	{ timestamps: true }
)

module.exports = mongoose.model('User', UserSchema)
