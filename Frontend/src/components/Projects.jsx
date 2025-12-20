/** @format */

import { useEffect, useState } from 'react';
import { fetchProjects } from '../services/api';

export default function Projects() {
	const [projects, setProjects] = useState([]);

	useEffect(() => {
		fetchProjects().then(setProjects);
	}, []);

	return (
		<section className='section'>
			<h2>Our Projects</h2>
			<p>We know what buyers are looking for</p>

			<div className='card-grid'>
				{projects.map((p) => (
					<div className='project-card' key={p._id}>
						<img
							src={`${
								import.meta.env.VITE_API_URL
							}/${p.image.replace(/^\/+/, '')}`}
							alt={p.name}
						/>

						<h4>{p.name}</h4>
						<p>{p.description}</p>
						<button className='read-btn'>Read More</button>
					</div>
				))}
			</div>
		</section>
	);
}
