/** @format */

import { useState } from 'react';
import { submitContact } from '../services/api';

export default function Hero() {
	const [form, setForm] = useState({
		fullName: '',
		email: '',
		mobile: '',
		city: '',
	});

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async () => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const mobileRegex = /^[6-9]\d{9}$/;

		if (!form.fullName || !form.email || !form.mobile || !form.city) {
			alert('Please fill all fields');
			return;
		}

		if (!emailRegex.test(form.email)) {
			alert('Please enter a valid email address');
			return;
		}

		if (!mobileRegex.test(form.mobile)) {
			alert('Please enter a valid 10-digit mobile number');
			return;
		}

		try {
			const res = await submitContact(form);
			const data = await res.json();

			if (res.ok) {
				alert(data.msg || 'Submitted successfully');
				setForm({
					fullName: '',
					email: '',
					mobile: '',
					city: '',
				});
			} else {
				alert(data.msg || 'Submission failed');
			}
		} catch {
			alert('Something went wrong. Please try again.');
		}
	};

	return (
		<div className='hero'>
			{/* ===== LEFT CONTENT ===== */}
			<div className='hero-left'>
				<h1>Consultation, Design & Marketing</h1>
				<p>
					We help you grow your business with strategic design and
					marketing.
				</p>
			</div>

			{/* ===== CONTACT FORM (SINGLE SOURCE) ===== */}
			<div className='hero-form'>
				<h3>Get a Free Consultation</h3>

				<input
					name='fullName'
					placeholder='Full Name'
					value={form.fullName}
					onChange={handleChange}
				/>

				<input
					name='email'
					placeholder='Enter Email Address'
					value={form.email}
					onChange={handleChange}
				/>

				<input
					name='mobile'
					placeholder='Mobile Number'
					value={form.mobile}
					onChange={handleChange}
				/>

				<input
					name='city'
					placeholder='Area, City'
					value={form.city}
					onChange={handleChange}
				/>

				<button className='orange-btn' onClick={handleSubmit}>
					Get Quick Quote
				</button>
			</div>
		</div>
	);
}
