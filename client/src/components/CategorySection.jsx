import { FaHome, FaLaptop, FaSpa } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import '../components/CategorySection.css'

const categories = [
	{
		name: 'Electronics',
		slug: 'electronics',
		image: '/images/cat-electronics.webp',
		icon: <FaLaptop />
	},
	{
		name: 'Fashion',
		slug: 'fashion',
		icon: <FaSpa />
	},
	{
		name: 'Home & Kitchen',
		slug: 'home-kitchen',
		icon: <FaHome />
	},
	{
		name: 'Beauty',
		slug: 'beauty',
		icon: <FaSpa />
	}
]

const CategorySection = () => {
	return (
		<div className='category-section'>
			<h2 className='cat-title'>🛍️ Shop by Category</h2>

			<div className='category-grid'>
				{categories.map(cat => (
					<Link
						to={`/category/${cat.slug}`}
						className='category-card'
						key={cat.slug}
					>
						<div className='category-icon-box'>
							<div className='category-icon'>{cat.icon}</div>
						</div>
						<h4>{cat.name}</h4>
					</Link>
				))}
			</div>
		</div>
	)
}

export default CategorySection
