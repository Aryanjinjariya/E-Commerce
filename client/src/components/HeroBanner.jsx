import Slider from 'react-slick'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import './HeroBanner.css'

import banner1 from '../assets/1.jpg'
import banner2 from '../assets/2.jpg'
import banner3 from '../assets/3.jpg'

const HeroBanner = () => {
	const banners = [banner1, banner2, banner3]

	const settings = {
		dots: true,
		infinite: true,
		speed: 900,
		fade: true,
		autoplay: true,
		autoplaySpeed: 3500,
		arrows: true,
		pauseOnHover: false
	}

	return (
		<div className='hero-banner'>
			<Slider {...settings}>
				{banners.map((img, i) => (
					<div key={i} className='banner-slide'>
						<img src={img} alt={`banner-${i + 1}`} className='banner-img' />

						{/* 🔥 GLASSMORPHIC CONTENT BOX */}
						<div className='banner-content'>
							<h1>Big Fashion Sale</h1>
							<p>Trendy Collections • Best Discounts • Premium Brands</p>

							<div className='banner-categories'>
								<button>Men</button>
								<button>Women</button>
								<button>Kids</button>
								<button>Footwear</button>
								<button>Beauty</button>
							</div>
						</div>
					</div>
				))}
			</Slider>
		</div>
	)
}

export default HeroBanner
