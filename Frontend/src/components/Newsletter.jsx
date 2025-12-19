/** @format */

import { useState } from 'react';
import { subscribeNewsletter } from '../services/api';

export default function Newsletter() {
	const [email, setEmail] = useState('');

	return (
		<div className='newsletter'>
			<h3>Subscribe Us</h3>
			<input
				placeholder='Enter Email Address'
				onChange={(e) => setEmail(e.target.value)}
			/>
			<button onClick={() => subscribeNewsletter(email)}>
				Subscribe
			</button>
		</div>
	);
}
