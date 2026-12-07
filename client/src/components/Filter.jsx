import { useState } from 'react'
import './Filter.css'

const Filter = ({ onChange }) => {
	const [open, setOpen] = useState({
		category: true,
		gender: true,
		brand: true,
		price: true,
		discount: true,
		color: true
	})

	const toggle = key => {
		setOpen({ ...open, [key]: !open[key] })
	}

	const categories = ['T-Shirts', 'Shirts', 'Jeans', 'Shoes', 'Saree', 'Kurti']
	const genders = ['Men', 'Women', 'Kids']
	const brands = [
		'Nike',
		'Puma',
		'Adidas',
		'Levis',
		'Zara',
		'H&M',
		'Roadster',
		'HRX'
	]

	const discounts = [
		'10% and above',
		'20% and above',
		'30% and above',
		'40% and above',
		'50% and above',
		'60% and above'
	]

	const colors = [
		'#000000',
		'#ffffff',
		'#ff0000',
		'#0000ff',
		'#008000',
		'#ffa500'
	]

	return (
		<div className='ajio-filter-box'>
			{/* FILTER HEADER */}
			<h3 className='filter-title'>FILTERS</h3>

			{/* CATEGORY */}
			<div className='filter-section'>
				<div className='filter-header' onClick={() => toggle('category')}>
					<span>Category</span>
					<span>{open.category ? '−' : '+'}</span>
				</div>
				{open.category && (
					<div className='filter-options'>
						{categories.map(c => (
							<label key={c}>
								<input type='checkbox' onChange={() => onChange()} />
								{c}
							</label>
						))}
					</div>
				)}
			</div>

			{/* GENDER */}
			<div className='filter-section'>
				<div className='filter-header' onClick={() => toggle('gender')}>
					<span>Gender</span>
					<span>{open.gender ? '−' : '+'}</span>
				</div>
				{open.gender && (
					<div className='filter-options'>
						{genders.map(g => (
							<label key={g}>
								<input type='checkbox' onChange={() => onChange()} />
								{g}
							</label>
						))}
					</div>
				)}
			</div>

			{/* BRAND */}
			<div className='filter-section'>
				<div className='filter-header' onClick={() => toggle('brand')}>
					<span>Brand</span>
					<span>{open.brand ? '−' : '+'}</span>
				</div>
				{open.brand && (
					<div className='filter-options scroll-box'>
						{brands.map(b => (
							<label key={b}>
								<input type='checkbox' onChange={() => onChange()} />
								{b}
							</label>
						))}
					</div>
				)}
			</div>

			{/* PRICE RANGE */}
			<div className='filter-section'>
				<div className='filter-header' onClick={() => toggle('price')}>
					<span>Price</span>
					<span>{open.price ? '−' : '+'}</span>
				</div>

				{open.price && (
					<div className='price-slider'>
						<input type='range' min='0' max='5000' />
						<div className='price-values'>
							<span>₹0</span>
							<span>₹5000</span>
						</div>
					</div>
				)}
			</div>

			{/* DISCOUNT */}
			<div className='filter-section'>
				<div className='filter-header' onClick={() => toggle('discount')}>
					<span>Discount</span>
					<span>{open.discount ? '−' : '+'}</span>
				</div>

				{open.discount && (
					<div className='filter-options'>
						{discounts.map(d => (
							<label key={d}>
								<input type='checkbox' onChange={() => onChange()} />
								{d}
							</label>
						))}
					</div>
				)}
			</div>

			{/* COLORS */}
			<div className='filter-section'>
				<div className='filter-header' onClick={() => toggle('color')}>
					<span>Colors</span>
					<span>{open.color ? '−' : '+'}</span>
				</div>

				{open.color && (
					<div className='color-container'>
						{colors.map(clr => (
							<div
								key={clr}
								className='color-circle'
								style={{ backgroundColor: clr }}
							></div>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default Filter
