/** @format */

import { useEffect, useState } from 'react';
import {
	fetchContacts,
	fetchSubscribers,
	fetchProjects,
	fetchClients,
	createProject,
	createClient,
} from '../services/api';

import '../index.css';

export default function AdminDashboard() {
	const token = localStorage.getItem('token');

	/* ---------- DATA STATES ---------- */
	const [contacts, setContacts] = useState([]);
	const [subscribers, setSubscribers] = useState([]);
	const [projects, setProjects] = useState([]);
	const [clients, setClients] = useState([]);

	/* ---------- FORM STATES ---------- */
	const [projectData, setProjectData] = useState({
		name: '',
		description: '',
		image: null,
	});

	const [clientData, setClientData] = useState({
		name: '',
		designation: '',
		description: '',
		image: null,
	});

	const loadAll = async () => {
		setContacts(await fetchContacts(token));
		setSubscribers(await fetchSubscribers(token));
		setProjects(await fetchProjects());
		setClients(await fetchClients());
	};

	useEffect(() => {
		loadAll();
	}, []);

	const submitProject = async () => {
		const formData = new FormData();
		formData.append('name', projectData.name);
		formData.append('description', projectData.description);
		formData.append('image', projectData.image);

		await createProject(formData, token);
		alert('Project added');
		loadAll();
	};

	const submitClient = async () => {
		const formData = new FormData();
		formData.append('name', clientData.name);
		formData.append('designation', clientData.designation);
		formData.append('description', clientData.description);
		formData.append('image', clientData.image);

		await createClient(formData, token);
		alert('Client added');
		loadAll();
	};

	return (
		<div className='admin-dashboard'>
			<h1>Admin Dashboard</h1>

			<div className='admin-section'>
				<h2>Add Project</h2>
				<div className='admin-form'>
					<input
						placeholder='Project Name'
						onChange={(e) =>
							setProjectData({
								...projectData,
								name: e.target.value,
							})
						}
					/>
					<textarea
						placeholder='Project Description'
						onChange={(e) =>
							setProjectData({
								...projectData,
								description: e.target.value,
							})
						}
					/>
					<input
						type='file'
						onChange={(e) =>
							setProjectData({
								...projectData,
								image: e.target.files[0],
							})
						}
					/>
					<button onClick={submitProject}>Add Project</button>
				</div>
			</div>

			<div className='admin-section'>
				<h2>Add Client</h2>
				<div className='admin-form'>
					<input
						placeholder='Client Name'
						onChange={(e) =>
							setClientData({
								...clientData,
								name: e.target.value,
							})
						}
					/>
					<input
						placeholder='Designation'
						onChange={(e) =>
							setClientData({
								...clientData,
								designation: e.target.value,
							})
						}
					/>
					<textarea
						placeholder='Client Description'
						onChange={(e) =>
							setClientData({
								...clientData,
								description: e.target.value,
							})
						}
					/>
					<input
						type='file'
						onChange={(e) =>
							setClientData({
								...clientData,
								image: e.target.files[0],
							})
						}
					/>
					<button onClick={submitClient}>Add Client</button>
				</div>
			</div>

			<div className='admin-section'>
				<h2>Projects</h2>
				<div className='admin-grid'>
					{projects.map((p) => (
						<div key={p._id} className='admin-card'>
							<img
								src={`${
									import.meta.env.VITE_API_URL
								}/${p.image.replace(/^\/+/, '')}`}
								alt={p.name}
							/>

							<strong>{p.name}</strong>

							<p className='admin-card-desc'>{p.description}</p>

							<p className='admin-card-meta'>ID: {p._id}</p>
						</div>
					))}
				</div>
			</div>

			<div className='admin-section'>
				<h2>Clients</h2>
				<div className='admin-grid'>
					{clients.map((c) => (
						<div
							key={c._id}
							className='admin-card client-card-admin'>
							<img
								src={`${
									import.meta.env.VITE_API_URL
								}/${c.image.replace(/^\/+/, '')}`}
								alt={c.name}
							/>

							<strong>{c.name}</strong>

							<p className='admin-client-role'>{c.designation}</p>

							<p className='admin-client-desc'>{c.description}</p>

							<p className='admin-card-meta'>ID: {c._id}</p>
						</div>
					))}
				</div>
			</div>

			{/* ================= CONTACTS ================= */}
			<div className='admin-section'>
				<h2>Contact Forms</h2>
				{contacts.map((c) => (
					<div key={c._id} className='admin-row'>
						{c.fullName} | {c.email} | {c.mobile} | {c.city}
					</div>
				))}
			</div>

			<div className='admin-section'>
				<h2>Newsletter Subscribers</h2>
				{subscribers.map((s) => (
					<div key={s._id} className='admin-row'>
						{s.email}
					</div>
				))}
			</div>
		</div>
	);
}
