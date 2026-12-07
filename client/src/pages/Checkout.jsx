import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../API/axios'
import './Checkout.css'

const Checkout = () => {
	const navigate = useNavigate()

	const [cart, setCart] = useState([])
	const [loading, setLoading] = useState(false)

	const [addresses, setAddresses] = useState([])
	const [selectedAddress, setSelectedAddress] = useState(null)

	const [coupon, setCoupon] = useState('')
	const [discount, setDiscount] = useState(0)

	const [paymentMethod, setPaymentMethod] = useState('cod')

	const [formData, setFormData] = useState({
		name: '',
		phone: '',
		address: '',
		city: '',
		state: '',
		zip: ''
	})

	// 🔥 Fetch cart + addresses
	useEffect(() => {
		const fetchCart = async () => {
			try {
				const res = await API.get('/cart')
				setCart(res.data)
			} catch (err) {
				console.error(err)
			}
		}
		fetchCart()

		const saved = JSON.parse(localStorage.getItem('addresses')) || []
		setAddresses(saved)
	}, [])

	// 💰 Price calculation
	const subtotal = cart.reduce(
		(acc, item) => acc + (item.product?.price || 0) * item.quantity,
		0
	)

	const gst = Math.round(subtotal * 0.18)
	const delivery = subtotal > 500 ? 0 : 50
	const total = subtotal + gst + delivery - discount

	// 🎟️ Coupon
	const applyCoupon = () => {
		if (coupon === 'SAVE10') {
			setDiscount(Math.round(subtotal * 0.1))
			alert('Coupon Applied 🎉')
		} else {
			alert('Invalid Coupon')
		}
	}

	// 📦 Save address
	const saveAddress = () => {
		const updated = [...addresses, formData]
		localStorage.setItem('addresses', JSON.stringify(updated))
		setAddresses(updated)
		setFormData({
			name: '',
			phone: '',
			address: '',
			city: '',
			state: '',
			zip: ''
		})
	}

	// 💳 Razorpay
	const handleRazorpay = async () => {
		try {
			const { data } = await API.post('/payment/create-order', {
				amount: total
			})

			const options = {
				key: 'YOUR_KEY_ID',
				amount: data.amount,
				currency: 'INR',
				name: 'My Store',
				description: 'Order Payment',
				order_id: data.id,

				handler: async function (response) {
					const verify = await API.post('/payment/verify-payment', response)

					if (verify.data.success) {
						await placeOrder('razorpay')
					}
				},

				prefill: {
					name: formData.name,
					contact: formData.phone
				},

				theme: { color: '#000' }
			}

			const rzp = new window.Razorpay(options)
			rzp.open()
		} catch (err) {
			console.error(err)
			alert('Payment Failed')
		}
	}

	// 🛒 Place Order
	const placeOrder = async method => {
		await API.post('/orders', {
			shippingAddress: selectedAddress || formData,
			paymentMethod: method
		})

		alert('Order Placed ✅')
		navigate('/orders')
	}

	const handleOrder = async () => {
		setLoading(true)
		try {
			await placeOrder('cod')
		} catch (err) {
			alert(err.response?.data?.msg)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className='checkout'>
			<h2>Checkout</h2>

			<div className='checkout-grid'>
				{/* LEFT */}
				<div className='left'>
					<h3>Select Address</h3>

					{addresses.map((addr, i) => (
						<div
							key={i}
							className={`address ${selectedAddress === addr ? 'active' : ''}`}
							onClick={() => setSelectedAddress(addr)}
						>
							<p>{addr.name}</p>
							<p>{addr.address}</p>
							<p>
								{addr.city}, {addr.state}
							</p>
						</div>
					))}

					<h3>Add Address</h3>

					<input
						placeholder='Name'
						onChange={e => setFormData({ ...formData, name: e.target.value })}
					/>
					<input
						placeholder='Phone'
						onChange={e => setFormData({ ...formData, phone: e.target.value })}
					/>
					<input
						placeholder='Address'
						onChange={e =>
							setFormData({ ...formData, address: e.target.value })
						}
					/>
					<input
						placeholder='City'
						onChange={e => setFormData({ ...formData, city: e.target.value })}
					/>
					<input
						placeholder='State'
						onChange={e => setFormData({ ...formData, state: e.target.value })}
					/>
					<input
						placeholder='ZIP'
						onChange={e => setFormData({ ...formData, zip: e.target.value })}
					/>

					<button onClick={saveAddress}>Save Address</button>
				</div>

				{/* RIGHT */}
				<div className='right'>
					<h3>Order Summary</h3>

					{cart.map(item => (
						<div key={item._id} className='item'>
							<p>{item.product?.name}</p>
							<p>
								₹{item.product?.price} × {item.quantity}
							</p>
						</div>
					))}

					<hr />

					<div className='price'>
						<span>Subtotal</span>
						<span>₹{subtotal}</span>
					</div>
					<div className='price'>
						<span>GST (18%)</span>
						<span>₹{gst}</span>
					</div>
					<div className='price'>
						<span>Delivery</span>
						<span>₹{delivery}</span>
					</div>
					<div className='price discount'>
						<span>Discount</span>
						<span>-₹{discount}</span>
					</div>

					{/* Coupon */}
					<div className='coupon'>
						<input
							value={coupon}
							onChange={e => setCoupon(e.target.value)}
							placeholder='Coupon Code'
						/>
						<button onClick={applyCoupon}>Apply</button>
					</div>

					<h2>Total: ₹{total}</h2>

					{/* PAYMENT */}
					<div className='payment'>
						<label>
							<input
								type='radio'
								checked={paymentMethod === 'cod'}
								onChange={() => setPaymentMethod('cod')}
							/>
							Cash on Delivery
						</label>

						<label>
							<input
								type='radio'
								checked={paymentMethod === 'razorpay'}
								onChange={() => setPaymentMethod('razorpay')}
							/>
							Online Payment (UPI/Card)
						</label>
					</div>

					<button
						className='place-btn'
						onClick={paymentMethod === 'cod' ? handleOrder : handleRazorpay}
						disabled={loading}
					>
						{loading ? 'Processing...' : 'Place Order'}
					</button>
				</div>
			</div>
		</div>
	)
}

export default Checkout
