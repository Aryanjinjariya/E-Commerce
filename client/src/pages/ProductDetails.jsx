import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import API from '../API/axios'
import './ProductDetails.css'

const ProductDetails = () => {
	const { id } = useParams()
	const [product, setProduct] = useState(null)
	const [quantity, setQuantity] = useState(1)
	const [loading, setLoading] = useState(true)
	const navigate = useNavigate()

	useEffect(() => {
		const fetchProduct = async () => {
			try {
				const res = await fetch(`http://localhost:5500/api/products/${id}`)
				const data = await res.json()
				setProduct(data)
				setLoading(false)
			} catch (error) {
				console.log('Error:', error)
				setLoading(false)
			}
		}
		fetchProduct()
	}, [id])

	if (loading) return <div className='loading'>Loading product...</div>
	if (!product) return <div className='loading'>Product not found.</div>

	const handleAddToCart = async productId => {
		try {
			await API.post('/cart', {
				productId,
				quantity: 1
			})

			alert('✅ Added to cart')
		} catch (err) {
			console.error(err.response?.data || err.message)
			alert('Please login first')
		}
	}
	const handleBuyNow = () => {
		addToCart({ ...product, quantity })
		// Redirect to cart page
		navigate('/cart')
	}

	return (
		<div className='product-details container'>
			<Link to='/' className='back-link'>
				← Back to Products
			</Link>

			<div className='product-container'>
				{/* Product Image */}
				<div className='product-image'>
					<img
						src={`http://localhost:5500/${product.image}`}
						alt={product.name}
					/>
				</div>

				{/* Product Info */}
				<div className='product-info'>
					<h1>{product.name}</h1>

					{/* Price */}
					<p className='price'>₹{product.price}</p>

					{/* Stock */}
					<p
						className={`stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}
					>
						{product.stock > 0 ? 'In Stock' : 'Out of Stock'}
					</p>

					{/* Ratings (placeholder) */}
					<div className='rating'>
						<span>⭐⭐⭐⭐☆</span> (24 reviews)
					</div>

					{/* Description */}
					<p className='description'>{product.description}</p>

					{/* Quantity Selector */}
					<div className='quantity'>
						<label>Quantity:</label>
						<input
							type='number'
							min={1}
							max={product.stock}
							value={quantity}
							onChange={e =>
								setQuantity(
									Math.min(product.stock, Math.max(1, e.target.value))
								)
							}
						/>
					</div>

					{/* Action Buttons */}
					<div className='actions'>
						<button onClick={() => handleAddToCart(product._id)}>
							Add to Cart
						</button>
						<button
							className='btn-cart'
							onClick={handleBuyNow}
							disabled={product.stock === 0}
						>
							Buy Now
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default ProductDetails
