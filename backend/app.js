/** @format */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';

import projectRoutes from './routes/project.route.js';
import clientRoutes from './routes/client.routes.js';
import contactRoutes from './routes/contact.routes.js';
import newsletterRoutes from './routes/newsletter.routes.js';
import adminAuthRoutes from './routes/adminAuth.routes.js';

dotenv.config();

const app = express();

/* -------------------- Middleware -------------------- */
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://demo-website-1-l2ok.onrender.com',
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  })
);

app.use(express.json());

app.use(express.json());

// serve uploaded images
app.use('/uploads', express.static('uploads'));

/* -------------------- Routes -------------------- */
app.use('/api/projects', projectRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/admin', adminAuthRoutes);

/* -------------------- Database -------------------- */
connectDB();

/* -------------------- Server -------------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(`🚀 Backend running on port ${PORT}`);
});
