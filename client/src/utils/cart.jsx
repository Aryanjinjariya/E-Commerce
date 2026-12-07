// Get cart from localStorage
export const getCart = () => {
	let cart = localStorage.getItem('cart')
	return cart ? JSON.parse(cart) : []
}

// Save cart to localStorage
const saveCart = cart => {
	localStorage.setItem('cart', JSON.stringify(cart))
}

// Add product
export const addToCart = product => {
	let cart = getCart()

	// check if already in cart
	const exist = cart.find(item => item._id === product._id)

	if (exist) {
		exist.qty += 1
	} else {
		cart.push({ ...product, qty: 1 })
	}

	saveCart(cart)
}

// Remove product
export const removeFromCart = id => {
	let cart = getCart().filter(item => item._id !== id)
	localStorage.setItem('cart', JSON.stringify(cart))
}

// Clear cart
export const clearCart = () => {
	localStorage.removeItem('cart')
}
// Update quantity
export const updateCartQuantity = (id, qty) => {
	let cart = getCart()

	cart = cart.map(item => (item._id === id ? { ...item, qty } : item))

	localStorage.setItem('cart', JSON.stringify(cart))
}
