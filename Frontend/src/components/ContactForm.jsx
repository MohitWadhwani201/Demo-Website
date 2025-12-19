/** @format */

import { useState } from 'react';
import { submitContact } from '../services/api';

export default function ContactForm() {
	const [form, setForm] = useState({
		fullName: '',
		email: '',
		mobile: '',
		city: '',
	});

	const submit = async () => {
		await submitContact(form);
		alert('Form submitted');
	};

	return (
		<section className='contact-section'>
			<h2>Contact Us</h2>

			<div className='contact-box'>
				<input
					placeholder='Full Name'
					onChange={(e) =>
						setForm({ ...form, fullName: e.target.value })
					}
				/>
				<input
					placeholder='Email Address'
					onChange={(e) =>
						setForm({ ...form, email: e.target.value })
					}
				/>
				<input
					placeholder='Mobile Number'
					onChange={(e) =>
						setForm({ ...form, mobile: e.target.value })
					}
				/>
				<input
					placeholder='City'
					onChange={(e) => setForm({ ...form, city: e.target.value })}
				/>
				<button className='orange-btn' onClick={submit}>
					Submit
				</button>
			</div>
		</section>
	);
}
