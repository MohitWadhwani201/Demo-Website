/** @format */

import { useState } from 'react';
import { adminLogin } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const navigate = useNavigate();

	const login = async () => {
		const res = await adminLogin({ email, password });
		if (res.token) {
			localStorage.setItem('token', res.token);
			navigate('/admin/dashboard');
		} else {
			alert('Invalid credentials');
		}
	};

	return (
		<div className='admin-login'>
			<h2>Admin Login</h2>
			<input
				placeholder='Email'
				onChange={(e) => setEmail(e.target.value)}
			/>
			<input
				type='password'
				placeholder='Password'
				onChange={(e) => setPassword(e.target.value)}
			/>
			<button onClick={login}>Login</button>
		</div>
	);
}
