import { useEffect, useState } from 'react'
import CategorySection from '../components/CategorySection'
import FeaturedProducts from '../components/Featuredproduct'
import Footer from '../components/Footer'
import Header from '../components/Header'
import HeroBanner from '../components/HeroBanner'
import Loader from '../components/Loader'
import Newsletter from '../components/Newsletter'
import Testimonials from '../components/Testimonials'

const HomePage = () => {
	const [products, setProducts] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const res = await fetch('http://localhost:5500/api/products')
				const data = await res.json()
				setProducts(data)
			} catch (err) {
				console.error('Error fetching products:', err)
			} finally {
				setLoading(false)
			}
		}
		fetchProducts()
	}, [])

	if (loading) return <Loader />

	return (
		<div className='home-page'>
			<Header />
			<HeroBanner />
			<CategorySection />
			<FeaturedProducts products={products} />
			<Testimonials />
			<Newsletter />
			<Footer />
		</div>
	)
}

export default HomePage
