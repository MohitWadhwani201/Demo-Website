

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

	/* ---------- FETCH ALL DATA ---------- */
	const loadAll = async () => {
		setContacts(await fetchContacts(token));
		setSubscribers(await fetchSubscribers(token));
		setProjects(await fetchProjects());
		setClients(await fetchClients());
	};

	useEffect(() => {
		loadAll();
	}, []);

	/* ---------- SUBMIT PROJECT ---------- */
	const submitProject = async () => {
		const formData = new FormData();
		formData.append('name', projectData.name);
		formData.append('description', projectData.description);
		formData.append('image', projectData.image);

		await createProject(formData, token);
		alert('Project added');
		loadAll();
	};

	/* ---------- SUBMIT CLIENT ---------- */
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

			{/* ================= ADD PROJECT ================= */}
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

			{/* ================= ADD CLIENT ================= */}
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

			{/* ================= PROJECT LIST ================= */}
			<div className='admin-section'>
				<h2>Projects</h2>
				<div className='admin-grid'>
					{projects.map((p) => (
						<div key={p._id} className='admin-card'>
							<img src={`http://localhost:5000/${p.image}`} />
							<strong>{p.name}</strong>
						</div>
					))}
				</div>
			</div>

			{/* ================= CLIENT LIST ================= */}
			<div className='admin-section'>
				<h2>Clients</h2>
				<div className='admin-grid'>
					{clients.map((c) => (
						<div key={c._id} className='admin-card'>
							<img src={`http://localhost:5000/${c.image}`} />
							<strong>{c.name}</strong>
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

			{/* ================= SUBSCRIBERS ================= */}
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
