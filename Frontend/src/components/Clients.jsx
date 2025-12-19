/** @format */

import { useEffect, useState } from 'react';
import { fetchClients } from '../services/api';

export default function Clients() {
	const [clients, setClients] = useState([]);

	useEffect(() => {
		fetchClients().then(setClients);
	}, []);

	return (
		<section className='section light'>
			<h2>Happy Clients</h2>

			<div className='card-grid'>
				{clients.map((c) => (
					<div className='client-card' key={c._id}>
						<img src={`http://localhost:5000/${c.image}`} />
						<p>{c.description}</p>
						<h4>{c.name}</h4>
						<span>{c.designation}</span>
					</div>
				))}
			</div>
		</section>
	);
}
