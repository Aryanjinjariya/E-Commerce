import './Contact.css'

const Contact = () => {
	return (
		<div className='page-container'>
			<h1>Contact Us</h1>
			<p>Have questions or feedback? We’d love to hear from you!</p>

			<form className='contact-form'>
				<input type='text' placeholder='Your Name' required />
				<input type='email' placeholder='Your Email' required />
				<textarea placeholder='Your Message' rows='5' required></textarea>
				<button type='submit'>Send Message</button>
			</form>

			<div className='contact-info'>
				<p>📧 support@productcatalog.com</p>
				<p>📞 +91 98765 43210</p>
				<p>🏢 Gandhinagar, Gujarat, India</p>
			</div>
		</div>
	)
}

export default Contact
