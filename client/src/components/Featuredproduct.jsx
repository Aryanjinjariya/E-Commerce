import { useState } from 'react'
import './Featuredproduct.css'
import ProductCard from './ProductCard'

const FeaturedProducts = ({ products }) => {
	if (!Array.isArray(products) || products.length === 0) return null

	const [showAll, setShowAll] = useState(false)

	// show first 4, then toggle all
	const visibleProducts = showAll ? products : products.slice(0, 4)

	return (
		<div className='featured-container'>
			<h2 className='featured-title'>🛍️ Featured Products</h2>

			<div className='products-grid'>
				{visibleProducts.map(product => (
					<ProductCard key={product._id} product={product} />
				))}
			</div>

			{/* Show More / Less Button */}
			{products.length > 4 && (
				<div className='btn-wrapper'>
					<button
						className='show-more-btn'
						onClick={() => setShowAll(prev => !prev)}
					>
						{showAll ? 'Show Less' : 'Show More'}
					</button>
				</div>
			)}
		</div>
	)
}

export default FeaturedProducts
