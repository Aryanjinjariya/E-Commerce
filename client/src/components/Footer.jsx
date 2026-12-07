import {
	FaFacebook,
	FaInstagram,
	FaShoppingBag,
	FaTwitter
} from 'react-icons/fa'
import './Footer.css'

function Footer() {
	return (
		<footer className='footer'>
			{/* TOP SECTION */}
			<div className='footer-top'>
				{/* Brand Section */}
				<div className='footer-brand'>
					<FaShoppingBag className='brand-icon' />
					<h2>MyShop</h2>
					<p>Your trusted online shopping destination.</p>
				</div>

				{/* Quick Links */}
				<div className='footer-links'>
					<h4>Quick Links</h4>
					<a href='/about'>About Us</a>
					<a href='/contact'>Contact</a>
					<a href='/privacy-policy'>Privacy Policy</a>
					<a href='/terms'>Terms & Conditions</a>
				</div>

				{/* Social Links */}
				<div className='footer-social'>
					<h4>Follow Us</h4>
					<div className='social-icons'>
						<FaFacebook />
						<FaInstagram />
						<FaTwitter />
					</div>
				</div>
			</div>

			<hr />

			{/* Bottom Section */}
			<div className='footer-bottom'>
				<p>© {new Date().getFullYear()} MyShop. All rights reserved.</p>
			</div>
		</footer>
	)
}

export default Footer
