import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import './CategoryProducts.css'

// Convert slug to readable category
const slugToName = {
	electronics: 'Electronics',
	'home-kitchen': 'Home & Kitchen',
	beauty: 'Beauty',
	men: 'Men',
	women: 'Women',
	kids: 'Kids'
}

// 🔥 Map of CATEGORY → SUBTYPES
const CATEGORY_SUBTYPES = {
	Fashion: [
		'Treanding',
		'Bestseller',
		'New Arrival',
		'Discounted',
		'Casual',
		'Formal',
		'Sportswear',
		'Footwear',
		'Accessories',
		'Winter Wear',
		'Summer Wear',
		'Traditional',
		'Modern'
	],
	'Home & Kitchen': [
		'Furniture',
		'Decor',
		'Kitchen Tools',
		'Appliances',
		'Bedding',
		'Bath',
		'Storage',
		'Lighting',
		'Outdoor',
		'Cleaning',
		'Dining',
		'Cookware',
		'Utensils',
		'Tableware',
		'Home Improvement',
		'Smart Home',
		'Gardening'
	],
	Beauty: [
		'Skin Care',
		'Hair Care',
		'Makeup',
		'Fragrance',
		'Personal Care',
		'Wellness',
		'Spa',
		'Tools'
	],
	Electronics: [
		'Mobile',
		'Laptop',
		'TV',
		'Accessories',
		'Audio',
		'Wearables',
		'Cameras',
		'Gaming',
		'Smart Home',
		'Networking',
		'Storage',
		'Peripherals',
		'Drones',
		'Software',
		'Office Electronics',
		'Car Electronics',
		'Health Tech',
		'Robotics'
	]
}

const CategoryProducts = ({ products: propProducts = [] }) => {
	const { categoryName: slug } = useParams()
	const readableName = slugToName[slug] || slug || ''

	const [products, setProducts] = useState([])
	const [loading, setLoading] = useState(true)

	const [showFilterPanel, setShowFilterPanel] = useState(false)

	const [filters, setFilters] = useState({
		category: readableName || '',
		subtype: '',
		brand: '',
		minPrice: '',
		maxPrice: '',
		sort: ''
	})

	const [availableSubtypes, setAvailableSubtypes] = useState([])
	const [availableBrands, setAvailableBrands] = useState([])

	// 🔥 Update category when slug changes
	useEffect(() => {
		setFilters(prev => ({ ...prev, category: readableName }))

		// Auto-update subtype list based on category
		const subtypes = CATEGORY_SUBTYPES[readableName] || []
		setAvailableSubtypes(subtypes)

		// Reset subtype if not valid
		if (!subtypes.includes(filters.subtype)) {
			setFilters(prev => ({ ...prev, subtype: '' }))
		}
	}, [readableName])

	// Main effect for fetching/filtering
	useEffect(() => {
		if (propProducts.length > 0) {
			applyClientSideFilters()
		} else {
			fetchProducts()
		}
	}, [
		propProducts,
		filters.category,
		filters.subtype,
		filters.brand,
		filters.minPrice,
		filters.maxPrice,
		filters.sort
	])

	// 🔥 BACKEND FETCH
	const fetchProducts = async () => {
		setLoading(true)
		try {
			const params = {}

			if (filters.category) params.category = filters.category
			if (filters.subtype) params.subtype = filters.subtype
			if (filters.brand) params.brand = filters.brand
			if (filters.minPrice) params.minPrice = filters.minPrice
			if (filters.maxPrice) params.maxPrice = filters.maxPrice
			if (filters.sort) params.sort = filters.sort

			const res = await axios.get('http://localhost:5500/api/products', {
				params
			})

			const data = res.data || []
			setProducts(data)

			const brands = Array.from(new Set(data.map(d => d.brand).filter(Boolean)))
			setAvailableBrands(brands)
		} catch (err) {
			console.error('Error fetching products:', err)
			setProducts([])
			setAvailableBrands([])
		} finally {
			setLoading(false)
		}
	}

	// 🔥 CLIENT SIDE FILTERING
	const applyClientSideFilters = () => {
		setLoading(true)
		try {
			let data = [...propProducts]

			const categoryNorm = (filters.category || '').toLowerCase()
			const subtypeNorm = (filters.subtype || '').toLowerCase()
			const brandNorm = (filters.brand || '').toLowerCase()
			const min = Number(filters.minPrice) || 0
			const max = Number(filters.maxPrice) || Infinity

			if (categoryNorm) {
				data = data.filter(
					d => (d.category || '').toLowerCase() === categoryNorm
				)
			}
			if (subtypeNorm) {
				data = data.filter(d => (d.subtype || '').toLowerCase() === subtypeNorm)
			}
			if (brandNorm) {
				data = data.filter(d => (d.brand || '').toLowerCase() === brandNorm)
			}

			data = data.filter(d => {
				const price = Number(d.price) || 0
				return price >= min && price <= max
			})

			if (filters.sort === 'low-high') {
				data.sort((a, b) => Number(a.price) - Number(b.price))
			} else if (filters.sort === 'high-low') {
				data.sort((a, b) => Number(b.price) - Number(a.price))
			}

			setProducts(data)

			const brands = Array.from(
				new Set(propProducts.map(d => d.brand).filter(Boolean))
			)
			setAvailableBrands(brands)
		} catch (err) {
			console.error('Error filtering:', err)
			setProducts([])
			setAvailableBrands([])
		} finally {
			setLoading(false)
		}
	}

	const handleFilterChange = e => {
		const { name, value } = e.target
		setFilters(prev => ({ ...prev, [name]: value }))
	}

	const applyQuickReset = () => {
		setFilters(prev => ({
			...prev,
			subtype: '',
			brand: '',
			minPrice: '',
			maxPrice: '',
			sort: ''
		}))
	}

	return (
		<div className='category-page'>
			<div className='category-topbar'>
				<div className='left'>
					<h2 className='category-title'>{readableName} Collection</h2>
					<button
						className='filter-btn'
						onClick={() => setShowFilterPanel(true)}
					>
						Filter
					</button>
				</div>

				<div className='right'>
					<label className='sort-label'>
						Sort
						<select
							name='sort'
							value={filters.sort}
							onChange={handleFilterChange}
							className='sort-select'
						>
							<option value=''>Default</option>
							<option value='low-high'>Price: Low → High</option>
							<option value='high-low'>Price: High → Low</option>
							<option value='new'>Newest</option>
						</select>
					</label>
				</div>
			</div>

			{/* Product Grid */}
			<div className='products-grid'>
				{loading ? (
					<div className='loading'>Loading...</div>
				) : products.length === 0 ? (
					<div className='no-products'>
						No products found in {readableName}.
					</div>
				) : (
					products.map(p => <ProductCard key={p._id} product={p} />)
				)}
			</div>

			{/* FILTER PANEL */}
			{showFilterPanel && (
				<div className='filter-panel'>
					<div className='filter-panel-inner'>
						<div className='filter-panel-header'>
							<h3>Filters</h3>
							<button
								className='close-filter'
								onClick={() => setShowFilterPanel(false)}
							>
								Close
							</button>
						</div>

						{/* Subtype */}
						<div className='filter-group'>
							<label>Subtype</label>
							<select
								name='subtype'
								value={filters.subtype}
								onChange={handleFilterChange}
							>
								<option value=''>All</option>
								{availableSubtypes.map(s => (
									<option key={s} value={s}>
										{s}
									</option>
								))}
							</select>
						</div>

						{/* Brands */}
						<div className='filter-group'>
							<label>Brand</label>
							<select
								name='brand'
								value={filters.brand}
								onChange={handleFilterChange}
							>
								<option value=''>All Brands</option>
								{availableBrands.map(b => (
									<option key={b} value={b}>
										{b}
									</option>
								))}
							</select>
						</div>

						{/* Price */}
						<div className='filter-group'>
							<label>Price range</label>
							<div className='price-row'>
								<input
									name='minPrice'
									value={filters.minPrice}
									onChange={handleFilterChange}
									placeholder='Min'
									type='number'
								/>
								<input
									name='maxPrice'
									value={filters.maxPrice}
									onChange={handleFilterChange}
									placeholder='Max'
									type='number'
								/>
							</div>
						</div>

						{/* APPLY + RESET */}
						<div className='filter-actions'>
							<button
								className='apply-btn'
								onClick={() => {
									const subs = CATEGORY_SUBTYPES[filters.category] || []
									setAvailableSubtypes(subs)

									if (!subs.includes(filters.subtype)) {
										setFilters(prev => ({ ...prev, subtype: '' }))
									}

									setShowFilterPanel(false)

									if (!propProducts.length) fetchProducts()
									else applyClientSideFilters()
								}}
							>
								Apply
							</button>

							<button className='reset-btn' onClick={applyQuickReset}>
								Reset
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

export default CategoryProducts
