import axios from 'axios'
import { useEffect, useState } from 'react'

const ProductList = () => {
	const [products, setProducts] = useState([])
	const [filtered, setFiltered] = useState([])
	const [search, setSearch] = useState('')
	const [category, setCategory] = useState('')

	// Fetch products
	useEffect(() => {
		axios
			.get('http://localhost:5500/api/products')
			.then(res => {
				setProducts(res.data)
				setFiltered(res.data)
			})
			.catch(err => console.log(err))
	}, [])

	// Search + Category Filter
	useEffect(() => {
		let updated = [...products]

		// Apply search
		if (search.trim() !== '') {
			updated = updated.filter(p =>
				p.name.toLowerCase().includes(search.toLowerCase())
			)
		}

		// Apply category filter
		if (category !== '') {
			updated = updated.filter(p => p.category === category)
		}

		setFiltered(updated)
	}, [search, category, products])

	return (
		<div className='product-page'>
			{/* Search Bar */}
			<input
				type='text'
				placeholder='Search products...'
				className='search-input'
				value={search}
				onChange={e => setSearch(e.target.value)}
			/>

			{/* Category Filter */}
			<div className='filter-buttons'>
				<button onClick={() => setCategory('')}>All</button>
				<button onClick={() => setCategory('Fashion')}>Fashion</button>
				<button onClick={() => setCategory('Home & Kitchen')}>
					Home & Kitchen
				</button>
				<button onClick={() => setCategory('Beauty')}>Beauty</button>
				<button onClick={() => setCategory('Electronics')}>Electronics</button>
			</div>

			{/* Product Grid */}
			<div className='products-grid'>
				{filtered.length === 0 ? (
					<p>No products found.</p>
				) : (
					filtered.map(product => (
						<div
							key={product._id}
							className='product-card'
							onClick={() => (window.location.href = `/product/${product._id}`)}
						>
							<img src={product.image} alt={product.name} />
							<h3>{product.name}</h3>
							<p>₹{product.price}</p>
						</div>
					))
				)}
			</div>
		</div>
	)
}

export default ProductList
