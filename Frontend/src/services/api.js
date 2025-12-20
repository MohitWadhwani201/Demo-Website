
const BASE_URL = `${import.meta.env.VITE_API_URL}/api`;
const handleResponse = async (res) => {
	const contentType = res.headers.get('content-type');

	// If backend sent HTML or empty response
	if (!contentType || !contentType.includes('application/json')) {
		const text = await res.text();
		throw new Error(`Non-JSON response: ${text.slice(0, 200)}`);
	}

	const data = await res.json();

	if (!res.ok) {
		throw new Error(data.message || 'Request failed');
	}

	return data;
};

export const fetchProjects = async () =>
	fetch(`${BASE_URL}/projects`).then(handleResponse);

export const fetchClients = async () =>
	fetch(`${BASE_URL}/clients`).then(handleResponse);

export const submitContact = async (data) =>
	fetch(`${BASE_URL}/contact`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	}).then(handleResponse);

export const subscribeNewsletter = async (email) =>
	fetch(`${BASE_URL}/newsletter`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email }),
	}).then(handleResponse);

export const adminLogin = async (credentials) =>
	fetch(`${BASE_URL}/admin/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(credentials),
	}).then(handleResponse);

export const fetchContacts = async (token) =>
	fetch(`${BASE_URL}/contact`, {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	}).then(handleResponse);

export const fetchSubscribers = async (token) =>
	fetch(`${BASE_URL}/newsletter`, {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	}).then(handleResponse);

export const createProject = async (formData, token) =>
	fetch(`${BASE_URL}/projects`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
		},
		body: formData,
	}).then(handleResponse);

export const createClient = async (formData, token) =>
	fetch(`${BASE_URL}/clients`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
		},
		body: formData,
	}).then(handleResponse);
