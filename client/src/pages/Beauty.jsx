import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Filter from '../components/Filter'
import ProductCard from '../components/ProductCard'
import '../pages/Men.css'

const Beauty = () => {
	const [products, setProducts] = useState([])
	const [filtered, setFiltered] = useState([])
	const [sort, setSort] = useState('')

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const res = await fetch('http://localhost:5500/api/products')
				const data = await res.json()

				const menProducts = data.filter(
					p => (p.section || '').toLowerCase() === 'men'
				)

				setProducts(menProducts)
				setFiltered(menProducts)
			} catch (err) {
				console.error('Fetch Error:', err)
			}
		}

		fetchProducts()
	}, [])

	// ------------ SORT PRODUCTS ------------
	const sortProducts = (value, list) => {
		let sorted = [...list]

		if (value === 'low-high') {
			sorted.sort((a, b) => a.price - b.price)
		} else if (value === 'high-low') {
			sorted.sort((a, b) => b.price - a.price)
		} else if (value === 'az') {
			sorted.sort((a, b) => a.name.localeCompare(b.name))
		} else if (value === 'za') {
			sorted.sort((a, b) => b.name.localeCompare(a.name))
		}

		return sorted
	}

	// ------------ RECEIVE FILTERS ------------
	const handleFilterChange = activeFilters => {
		let updated = [...products]

		// Filter by categories
		if (activeFilters.categories.length > 0) {
			updated = updated.filter(p =>
				activeFilters.categories.includes(p.category)
			)
		}

		// Filter by brands
		if (activeFilters.brands.length > 0) {
			updated = updated.filter(p => activeFilters.brands.includes(p.brand))
		}

		// Price filter
		updated = updated.filter(
			p =>
				p.price >= activeFilters.minPrice && p.price <= activeFilters.maxPrice
		)

		// Sorting after filtering
		updated = sortProducts(sort, updated)

		setFiltered(updated)
	}

	return (
		<div className='men-page'>
			{/* BACK BUTTON */}
			<Link to='/' className='back-btn'>
				← Back
			</Link>

			<h2 className='tittle'>👕 Men's Collection</h2>

			<div className='main-container'>
				{/* LEFT SIDEBAR FILTERS */}
				<div className='sidebar'>
					<Filter onChange={handleFilterChange} />
				</div>

				{/* RIGHT PRODUCT AREA */}
				<div className='right-section'>
					{/* PRODUCT GRID */}
					{filtered.length === 0 ? (
						<p className='no-products'>No Men's products found</p>
					) : (
						<div className='grid-container'>
							{filtered.map(p => (
								<ProductCard key={p._id} product={p} />
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default Beauty
