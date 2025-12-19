/** @format */

import { useNavigate } from 'react-router-dom';

export default function Navbar() {
	const navigate = useNavigate();

	return (
		<div className='navbar'>
			<div className='logo'>Real Trust</div>
			<div className='nav-links'>
				<span>Home</span>
				<span>Services</span>
				<span>Projects</span>
				<span>Testimonials</span>
				<span>Contact</span>
				<button onClick={() => navigate('/admin/login')}>
					Admin Login
				</button>
			</div>
		</div>
	);
}
