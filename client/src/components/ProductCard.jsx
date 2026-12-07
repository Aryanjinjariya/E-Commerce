import { Link } from 'react-router-dom'
import './ProuductCard.css'

const ProductCard = ({ product }) => {
	if (!product) return null

	return (
		<div className='product-card'>
			<Link to={`/product/${product._id}`} className='product-link'>
				<div className='image-wrapper'>
					<img
						src={`http://localhost:5500/${product.image}`}
						alt={product.name}
						className='product-img'
					/>
				</div>

				<div className='product-info'>
					<h3 className='product-title'>{product.name}</h3>
					<p className='product-price'>₹{product.price}</p>
				</div>
			</Link>
		</div>
	)
}

export default ProductCard
