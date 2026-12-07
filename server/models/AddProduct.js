const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },

		description: { type: String },

		price: { type: Number },

		image: { type: String },

		// MAIN CATEGORY (Fashion, Home & Kitchen, Beauty, Electronics)
		category: { type: String },

		// SUB CATEGORY (Shirt, Saree, Makeup, Mobile, etc.)
		subCategory: { type: String },

		// SECTION (Men, Women, Kids, Unisex)
		section: { type: String },

		brand: { type: String },

		stock: { type: Number, default: 10 }
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Product', ProductSchema)
