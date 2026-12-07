import './Newsletter.css'

const NewsletterSection = () => {
	return (
		<div className='newsletter-section'>
			<div className='newsletter-icon'>📨</div>

			<h2 className='newsletter-title'>Stay Updated!</h2>

			<p className='newsletter-subtitle'>
				Subscribe to receive exclusive offers, new arrivals & fashion trends.
			</p>

			<div className='newsletter-input-box'>
				<input
					type='email'
					placeholder='Enter your email'
					className='newsletter-input'
				/>
				<button className='subscribe-btn'>Subscribe</button>
			</div>

			<p className='newsletter-note'>No spam. Unsubscribe anytime.</p>
		</div>
	)
}

export default NewsletterSection
