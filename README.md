# Demo Website – Full Stack MERN Application

A full-stack MERN (MongoDB, Express, React, Node.js) web application featuring a public landing page and an admin dashboard to manage projects, clients, contacts, and newsletter subscribers.

The project is deployed on Render with separate frontend and backend services.

---

## 🚀 Live Demo

Frontend: https://demo-website-1-l2ok.onrender.com  
Backend API: https://demo-website-mcvf.onrender.com  

---

## 📌 Features

### 🌐 Public Website
- Responsive landing page
- Projects showcase
- Happy clients section
- Contact form
- Newsletter subscription
- Optimized image rendering

### 🔐 Admin Dashboard
- Admin authentication (JWT based)
- Add / view projects
- Add / view clients
- View contact form submissions
- View newsletter subscribers
- Image upload using Multer (local storage)

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- CSS (custom design system)
- Fetch API
- Environment-based API configuration

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Multer (file uploads)
- JWT Authentication
- CORS configured for production

### Deployment
- Render (Frontend + Backend)
- MongoDB Atlas

---

## 📂 Project Structure

Demo-Website/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── vite.config.js
│
├── backend/
│   ├── uploads/
│   │   ├── projects/
│   │   └── clients/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── config/
│   └── server.js
│
└── README.md

---

## 🔑 Environment Variables

### Backend (.env)
PORT=5000  
MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  

### Frontend (.env)
VITE_API_URL=https://demo-website-mcvf.onrender.com  

---

## ⚙️ Local Development Setup

### 1. Clone the repository
git clone https://github.com/MohitWadhwani201/Demo-Website.git  
cd Demo-Website  

### 2. Backend setup
cd backend  
npm install  
npm run dev  

Backend runs on: http://localhost:5000

### 3. Frontend setup
cd frontend  
npm install  
npm run dev  

Frontend runs on: http://localhost:5173

---

## 🌍 API Endpoints

GET    /api/projects      → Fetch all projects  
POST   /api/projects      → Add new project (admin)  
GET    /api/clients       → Fetch all clients  
POST   /api/clients       → Add new client (admin)  
POST   /api/contact       → Submit contact form  
GET    /api/newsletter    → Fetch subscribers  
POST   /api/admin/login   → Admin login  

---

## 🖼 Image Handling

- Images are uploaded using Multer
- Stored in backend uploads directory
- Served statically via:
  /uploads/projects/*
  /uploads/clients/*

Frontend usage:
<img src={`${import.meta.env.VITE_API_URL}/${imagePath}`} />

---

## 🔐 CORS Configuration

Backend allows requests from:
- http://localhost:5173
- https://demo-website-1-l2ok.onrender.com

Preflight (OPTIONS) requests are handled for production.

---

## 📦 Deployment (Render)

### Backend (Web Service)
- Root directory: backend
- Build command: npm install
- Start command: node server.js

### Frontend (Static Site)
- Root directory: frontend
- Build command: npm run build
- Publish directory: dist

---

## ✅ Status

- Production deployed
- CORS configured
- HTTPS compatible
- Responsive UI
- Admin panel functional

---

## 👤 Author

Mohit Wadhwani  
GitHub: https://github.com/MohitWadhwani201

---

## 👤 Admin

Email: admin@testing.com
Password : admin@123

---

## 📄 License

This project is for educational and demonstration purposes.
