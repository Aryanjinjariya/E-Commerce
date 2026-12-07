const mongoose = require('mongoose')

const OrderSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User',
			required: true
		},

		items: [
			{
				productId: {
					type: mongoose.Schema.Types.ObjectId,
					ref: 'AddProduct', // ✅ match your product model
					required: true
				},
				name: String, // snapshot (important)
				image: String, // snapshot
				quantity: {
					type: Number,
					required: true
				},
				priceAtPurchase: {
					type: Number,
					required: true
				}
			}
		],

		shippingAddress: {
			name: String,
			phone: String,
			address: String,
			city: String,
			state: String,
			zip: String
		},

		payment: {
			method: {
				type: String,
				enum: ['cod', 'online'],
				default: 'cod'
			},
			status: {
				type: String,
				default: 'Pending'
			},
			paymentId: String
		},

		status: {
			type: String,
			enum: [
				'Pending',
				'Confirmed',
				'Packed',
				'Shipped',
				'Out For Delivery',
				'Delivered',
				'Cancelled',
				'Returned'
			],
			default: 'Pending'
		},

		courier: {
			name: String,
			trackingNumber: String,
			assignedTo: {
				type: mongoose.Schema.Types.ObjectId,
				ref: 'DeliveryUser'
			}
		},

		deliveryOtp: String,
		deliveredAt: Date,
		cancelledAt: Date,

		// 💰 pricing breakdown
		subtotal: Number,
		gst: Number,
		deliveryCharge: Number,
		discount: Number,

		totalAmount: {
			type: Number,
			required: true
		}
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Order', OrderSchema)
