import { useEffect, useState } from 'react'
import API from '../API/axios'
import './Order.css'

const Orders = () => {
	const [orders, setOrders] = useState([])

	const fetchOrders = async () => {
		const res = await API.get('/orders')
		setOrders(res.data)
	}

	useEffect(() => {
		fetchOrders()
	}, [])

	// ❌ Cancel Order
	const cancelOrder = async id => {
		if (!window.confirm('Cancel this order?')) return

		try {
			await API.put(`/orders/${id}/cancel`)
			alert('Order Cancelled')
			fetchOrders()
		} catch (err) {
			alert(err.response?.data?.msg)
		}
	}

	// 📦 Timeline UI
	const getSteps = status => {
		const steps = ['Pending', 'Confirmed', 'Shipped', 'Delivered']

		return steps.map(step => ({
			name: step,
			done: steps.indexOf(step) <= steps.indexOf(status)
		}))
	}

	return (
		<div className='orders-page'>
			<h1>Your Orders</h1>

			{orders.length === 0 ? (
				<h2>No orders yet</h2>
			) : (
				orders.map(order => (
					<div key={order._id} className='order-card'>
						{/* HEADER */}
						<div className='order-header'>
							<div>
								<p>
									<b>Order ID:</b> {order._id}
								</p>
								<p>{new Date(order.createdAt).toLocaleDateString()}</p>
							</div>

							<span className={`status ${order.status.toLowerCase()}`}>
								{order.status}
							</span>
						</div>

						{/* ITEMS */}
						<div className='order-items'>
							{order.items.map((item, i) => (
								<div key={i} className='item'>
									<img
										src={`http://localhost:5500/${item.productId?.image}`}
										alt=''
									/>

									<div>
										<h4>{item.productId?.name}</h4>
										<p>Qty: {item.quantity}</p>
									</div>

									<p>₹{item.priceAtPurchase}</p>
								</div>
							))}
						</div>

						{/* TIMELINE */}
						<div className='timeline'>
							{getSteps(order.status).map((step, i) => (
								<div key={i} className={`step ${step.done ? 'done' : ''}`}>
									<div className='circle'></div>
									<p>{step.name}</p>
								</div>
							))}
						</div>

						{/* FOOTER */}
						<div className='order-footer'>
							<h3>Total: ₹{order.totalAmount}</h3>

							{order.status === 'Pending' && (
								<button
									className='cancel-btn'
									onClick={() => cancelOrder(order._id)}
								>
									Cancel Order
								</button>
							)}
						</div>
					</div>
				))
			)}
		</div>
	)
}

export default Orders
