const BASE_URL = "http://localhost:5000/api";

/* ---------------- PUBLIC (LANDING PAGE) ---------------- */

export const fetchProjects = async () =>
  fetch(`${BASE_URL}/projects`).then(res => res.json());

export const fetchClients = async () =>
  fetch(`${BASE_URL}/clients`).then(res => res.json());

export const submitContact = async (data) =>
  fetch(`${BASE_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const subscribeNewsletter = async (email) =>
  fetch(`${BASE_URL}/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

/* ---------------- ADMIN AUTH ---------------- */

export const adminLogin = async (credentials) =>
  fetch(`${BASE_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  }).then(res => res.json());

/* ---------------- ADMIN (PROTECTED) ---------------- */

export const fetchContacts = async (token) =>
  fetch(`${BASE_URL}/contact`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(res => res.json());

export const fetchSubscribers = async (token) =>
  fetch(`${BASE_URL}/newsletter`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(res => res.json());

export const createProject = async (formData, token) =>
  fetch(`${BASE_URL}/projects`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  }).then(res => res.json());

export const createClient = async (formData, token) =>
  fetch(`${BASE_URL}/clients`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  }).then(res => res.json());
