/** @format */

import '../index.css';
import { useState } from 'react';
import { subscribeNewsletter } from '../services/api';

export default function Footer() {
	const [email, setEmail] = useState('');

	const handleSubscribe = async () => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!email.trim()) {
			alert('Please enter an email address');
			return;
		}

		if (!emailRegex.test(email)) {
			alert('Please enter a valid email address');
			return;
		}

		try {
			const res = await subscribeNewsletter(email);
			const data = await res.json();

			if (res.ok) {
				alert(data.msg || 'Subscribed successfully');
				setEmail('');
			} else {
				alert(data.msg || 'Subscription failed');
			}
		} catch {
			alert('Something went wrong. Please try again.');
		}
	};

	return (
		<footer className='footer'>
			{/* ===== CTA STRIP ===== */}
			<div className='footer-cta'>
				<p>
					Learn more about our listing process, as well as our
					additional staging and design work.
				</p>
				<button className='btn btn-outline'>Learn More</button>
			</div>

			{/* ===== NAV + NEWSLETTER STRIP ===== */}
			<div className='footer-mid'>
				<div className='footer-links'>
					<span>Home</span>
					<span>Services</span>
					<span>Projects</span>
					<span>Testimonials</span>
					<span>Contact</span>
				</div>

				<div className='footer-newsletter'>
					<span>Subscribe Us</span>
					<input
						placeholder='Enter Email Address'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<button onClick={handleSubscribe}>Subscribe</button>
				</div>
			</div>

			{/* ===== BOTTOM BAR ===== */}
			<div className='footer-bottom'>
				<div className='footer-brand'>
					<strong>🏠 Real Trust</strong>
					<span>© 2025 Real Trust. All rights reserved.</span>
				</div>

				<div className='footer-social'>
					<span>🌐</span>
					<span>🐦</span>
					<span>📘</span>
					<span>📸</span>
				</div>
			</div>
		</footer>
	);
}
