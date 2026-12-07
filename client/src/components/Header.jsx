import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

const Header = () => {
	const [openMenu, setOpenMenu] = useState(null)
	const [searchTerm, setSearchTerm] = useState('')
	const [products, setProducts] = useState([])
	const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token')) // check auth
	const navigate = useNavigate()

	useEffect(() => {
		axios
			.get('http://localhost:5500/api/products')
			.then(res => setProducts(res.data))
			.catch(err => console.log('Search Fetch Error:', err))
	}, [])

	const searchResult = searchTerm.trim()
		? products.filter(p =>
				p.name.toLowerCase().includes(searchTerm.toLowerCase())
		  )
		: []

	const openFirstProduct = () => {
		if (searchResult.length > 0) {
			navigate(`/product/${searchResult[0]._id}`)
			setSearchTerm('')
		}
	}

	const handleLogout = () => {
		localStorage.removeItem('token')
		setIsLoggedIn(false)
		navigate('/')
	}

	const navItems = [
		{
			label: 'Men',
			items: ['All Men', 'Shirts', 'T-Shirts', 'Shoes', 'Watches'],
			links: [
				'/men',
				'/category/Shirts',
				'/category/T-Shirts',
				'/category/Shoes',
				'/category/Watches'
			]
		},
		{
			label: 'Women',
			items: ['All Women', 'Kurtas', 'Sarees', 'Footwear', 'Beauty'],
			links: [
				'/women',
				'/category/Kurtas',
				'/category/Sarees',
				'/category/Footwear',
				'/category/Beauty'
			]
		},
		{
			label: 'Kids',
			items: ['All Kids', 'Boys', 'Girls', 'Toys'],
			links: ['/kids', '/category/Boys', '/category/Girls', '/category/Toys']
		},
		{
			label: 'Beauty',
			items: ['Makeup', 'Skincare', 'Perfume'],
			links: ['/category/Makeup', '/category/Skincare', '/category/Perfume']
		},
		{
			label: 'Home & Kitchen',
			items: ['Home Decor', 'Kitchen Tools', 'Furniture'],
			links: [
				'/category/Home Decor',
				'/category/Kitchen Tools',
				'/category/Furniture'
			]
		}
	]

	return (
		<header className='header'>
			<div className='header-container'>
				{/* Logo */}
				<div className='logo'>
					<Link to='/'>TrendStore</Link>
				</div>

				{/* Search */}
				<div className='search-box'>
					<input
						type='text'
						placeholder='Search for products...'
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
						onKeyDown={e => e.key === 'Enter' && openFirstProduct()}
					/>
					<button onClick={openFirstProduct}>🔍</button>
				</div>

				{/* Auth Links */}
				<div className='auth'>
					{!isLoggedIn ? (
						<>
							<Link to='/signup'>Sign Up</Link>
							<Link to='/signin'>Sign In</Link>
						</>
					) : (
						<button className='logout-btn' onClick={handleLogout}>
							Logout
						</button>
					)}
				</div>

				{/* Navigation */}
				<nav className='nav'>
					<ul className='nav-links'>
						{navItems.map((item, i) => (
							<li
								key={i}
								className='nav-item'
								onMouseEnter={() => setOpenMenu(item.label)}
								onMouseLeave={() => setOpenMenu(null)}
							>
								{item.label}
								{openMenu === item.label && (
									<div className='dropdown'>
										{item.items.map((text, j) => (
											<Link key={j} to={item.links[j]}>
												{text}
											</Link>
										))}
									</div>
								)}
							</li>
						))}
					</ul>

					{/* Icons */}
					<div className='icons'>
						<Link to='/favorites' className='favorites-icon'>
							❤️
						</Link>
						<Link to='/cart' className='cart-icon'>
							🛒
						</Link>
					</div>
				</nav>
			</div>
		</header>
	)
}

export default Header
