import { FaQuoteLeft } from 'react-icons/fa'
import './Testimonials.css'

const testimonials = [
	{ name: 'Aarav', review: 'Amazing quality and super fast delivery!' },
	{ name: 'Sneha', review: 'Loved the packaging and customer support!' },
	{ name: 'Ravi', review: 'Best online shopping experience ever!' }
]

const Testimonials = () => (
	<div className='testimonials'>
		<h2>💬 What Our Customers Say</h2>

		<div className='testimonial-list'>
			{testimonials.map((t, i) => (
				<div key={i} className='testimonial-card'>
					<FaQuoteLeft className='quote-icon' />

					<p className='review-text'>"{t.review}"</p>
					<span className='user-name'>- {t.name}</span>
				</div>
			))}
		</div>
	</div>
)

export default Testimonials
