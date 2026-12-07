import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Addproduct.css'

const AddProduct = () => {
	const [product, setProduct] = useState({
		name: '',
		category: '',
		subCategory: '',
		section: '',
		description: '',
		brand: '',
		stock: 10,
		price: ''
	})

	const [image, setImage] = useState(null)
	const [preview, setPreview] = useState(null)
	const navigate = useNavigate()

	const categories = ['Electronics', 'Fashion', 'Beauty', 'Home & Kitchen']

	// Sub Categories — you can change as needed
	const subCategories = {
		Electronics: ['Mobile', 'Laptop', 'Headphone', 'Camera'],
		Fashion: ['Shirt', 'T-Shirt', 'Saree', 'Jeans'],
		Beauty: ['Makeup', 'Skincare', 'Haircare'],
		'Home & Kitchen': ['Furniture', 'Cookware', 'Decor']
	}

	const sections = ['Men', 'Women', 'Kids', 'Unisex']

	const handleChange = e => {
		setProduct({ ...product, [e.target.name]: e.target.value })
	}

	const handleImageChange = e => {
		setImage(e.target.files[0])
		setPreview(URL.createObjectURL(e.target.files[0]))
	}

	const handleSubmit = async e => {
		e.preventDefault()

		const formData = new FormData()
		Object.entries(product).forEach(([key, value]) =>
			formData.append(key, value)
		)

		if (image) formData.append('image', image)

		try {
			await axios.post('http://localhost:5500/api/products', formData, {
				headers: { 'Content-Type': 'multipart/form-data' }
			})

			alert('Product added successfully!')
			navigate('/')
		} catch (err) {
			console.error(err)
			alert('Error adding product')
		}
	}

	return (
		<div className='add-product'>
			<button className='back-btn' onClick={() => navigate(-1)}>
				← Back
			</button>

			<h2>New Add Product</h2>

			<form onSubmit={handleSubmit}>
				<input
					name='name'
					placeholder='Product Name'
					required
					onChange={handleChange}
				/>

				{/* SECTION */}
				<select
					name='section'
					required
					value={product.section}
					onChange={handleChange}
				>
					<option value=''>Select Section</option>
					{sections.map(sec => (
						<option key={sec} value={sec}>
							{sec}
						</option>
					))}
				</select>

				{/* CATEGORY */}
				<select
					name='category'
					required
					value={product.category}
					onChange={handleChange}
				>
					<option value=''>Select Category</option>
					{categories.map(cat => (
						<option key={cat} value={cat}>
							{cat}
						</option>
					))}
				</select>

				{/* SUB CATEGORY */}
				{product.category && (
					<select
						name='subCategory'
						required
						value={product.subCategory}
						onChange={handleChange}
					>
						<option value=''>Select Sub Category</option>
						{subCategories[product.category]?.map(sub => (
							<option key={sub} value={sub}>
								{sub}
							</option>
						))}
					</select>
				)}

				<input name='brand' placeholder='Brand Name' onChange={handleChange} />

				<input
					name='stock'
					type='number'
					placeholder='Stock'
					value={product.stock}
					onChange={handleChange}
				/>

				<textarea
					name='description'
					placeholder='Product Description'
					onChange={handleChange}
				/>

				<input
					name='price'
					type='number'
					placeholder='Price'
					required
					onChange={handleChange}
				/>

				<input type='file' accept='image/*' onChange={handleImageChange} />

				{preview && <img src={preview} width='150' alt='' />}

				<button type='submit'>Add Product</button>
			</form>
		</div>
	)
}

export default AddProduct
