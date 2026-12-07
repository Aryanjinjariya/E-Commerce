import axios from 'axios'
import { useEffect, useState } from 'react'
import { Provider as Provide } from 'react-redux'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import About from './pages/About'
import Addproduct from './pages/Addproduct'
import Beauty from './pages/Beauty'
import Cart from './pages/Cart'
import CategoryPage from './pages/CategoryProducts'
import Checkout from './pages/Checkout'
import Contact from './pages/Conatct'
import HomeKitchen from './pages/Home-kitchen'
import Homepage from './pages/Homepage'
import Kid from './pages/Kid'
import Men from './pages/Men'
import Orders from './pages/Orders'
import PrivacyPolicy from './pages/PrivacyPolicy'
import ProductDetail from './pages/ProductDetails'
import ProductList from './pages/ProductLists'
import Login from './pages/SignIn'
import SignUp from './pages/SignUp'
import Women from './pages/Women'
import store from './store'

function App() {
	const [products, setProducts] = useState([])

	useEffect(() => {
		let mounted = true
		axios
			.get('http://localhost:5500/api/products')
			.then(res => {
				if (mounted && res?.data) setProducts(res.data)
			})
			.catch(err => console.error('Error loading products:', err))
		return () => {
			mounted = false
		}
	}, [])

	return (
		<Provide store={store}>
			<Router>
				<Routes>
					<Route path='/' element={<Homepage />} />
					<Route
						path='/product-list'
						element={<ProductList products={products} />}
					/>
					<Route path='/add-product' element={<Addproduct />} />

					{/* Product Detail */}
					<Route path='/product/:id' element={<ProductDetail />} />

					{/* Category-wise products (uses slug like /category/electronics) */}
					<Route
						path='/category/:categoryName'
						element={<CategoryPage products={products} />}
					/>

					{/* Other pages */}
					<Route path='/about' element={<About />} />
					<Route path='/contact' element={<Contact />} />
					<Route path='/privacy-policy' element={<PrivacyPolicy />} />

					{/* Collections - pass products to these pages so they can filter client-side */}
					<Route path='/women' element={<Women products={products} />} />
					<Route path='/men' element={<Men products={products} />} />
					<Route path='/kids' element={<Kid products={products} />} />
					<Route path='/beauty' element={<Beauty products={products} />} />
					<Route
						path='/home&kitchen'
						element={<HomeKitchen products={products} />}
					/>
					<Route path='/checkout' element={<Checkout />} />
					<Route path='/orders' element={<Orders />} />
					<Route path='/cart' element={<Cart />} />
					<Route path='/signup' element={<SignUp />} />
					<Route path='/signin' element={<Login />} />
				</Routes>
			</Router>
		</Provide>
	)
}

export default App
