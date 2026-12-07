import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../API/axios'
import './Cart.css'

const Cart = () => {
	const [cart, setCart] = useState([])
	const navigate = useNavigate()

	// 🔥 Fetch cart from backend
	const fetchCart = async () => {
		try {
			const res = await API.get('/cart')
			setCart(res.data)
		} catch (err) {
			console.error('Cart Error:', err.response?.data || err.message)
		}
	}

	useEffect(() => {
		fetchCart()
	}, [])

	// ❌ Remove item
	const handleRemove = async productId => {
		try {
			await API.delete(`/cart/${productId}`)
			fetchCart()
		} catch (err) {
			console.error(err)
		}
	}

	// ➕ Increase quantity
	const increaseQty = async item => {
		await API.post('/cart', {
			productId: item.product._id,
			quantity: 1
		})
		fetchCart()
	}

	// ➖ Decrease quantity
	const decreaseQty = async item => {
		if (item.quantity <= 1) return

		await API.post('/cart', {
			productId: item.product._id,
			quantity: -1
		})
		fetchCart()
	}

	// 💰 Total
	const subtotal = cart.reduce(
		(acc, item) => acc + (item.product?.price || 0) * item.quantity,
		0
	)

	return (
		<div className='cart-page container'>
			<h1>Your Cart</h1>

			{cart.length === 0 ? (
				<h2 className='empty-cart'>No items in cart</h2>
			) : (
				<>
					<div className='cart-items'>
						{cart.map(item => (
							<div key={item._id} className='cart-item'>
								<img
									src={`http://localhost:5500/${item.product?.image}`}
									alt={item.product?.name}
								/>

								<div className='cart-item-details'>
									<h2>{item.product?.name}</h2>
									<p>₹{item.product?.price}</p>

									{/* 🔥 Quantity Buttons */}
									<div className='quantity-box'>
										<button onClick={() => decreaseQty(item)}>-</button>
										<span>{item.quantity}</span>
										<button onClick={() => increaseQty(item)}>+</button>
									</div>
								</div>

								<div className='cart-item-total'>
									₹{(item.product?.price || 0) * item.quantity}
								</div>

								<button
									className='remove-btn'
									onClick={() => handleRemove(item.product._id)}
								>
									Remove
								</button>
							</div>
						))}
					</div>

					<div className='cart-summary'>
						<h2>Cart Summary</h2>
						<p>Subtotal: ₹{subtotal}</p>

						<button
							className='checkout-btn'
							onClick={() => navigate('/checkout')}
						>
							Proceed to Checkout
						</button>
					</div>
				</>
			)}
		</div>
	)
}

export default Cart
