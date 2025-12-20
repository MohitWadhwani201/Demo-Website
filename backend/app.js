/** @format */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';

import projectRoutes from './routes/project.routes.js';
import clientRoutes from './routes/client.routes.js';
import contactRoutes from './routes/contact.routes.js';
import newsletterRoutes from './routes/newsletter.routes.js';
import adminRoutes from './routes/adminAuth.routes.js';

dotenv.config();

const app = express();

// ---------- BASIC MIDDLEWARE ----------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- API ROUTES ----------
app.use('/api/projects', projectRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/admin', adminRoutes);

// ---------- 404 HANDLER (JSON ONLY) ----------
app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: 'Route not found',
	});
});

// ---------- MULTER + GLOBAL ERROR HANDLER ----------
app.use((err, req, res, next) => {
	console.error('🔥 ERROR:', err);

	// Multer errors (file size, etc.)
	if (err instanceof multer.MulterError) {
		return res.status(400).json({
			success: false,
			message: err.message,
		});
	}

	// Custom file filter errors
	if (err.message === 'Only image files are allowed') {
		return res.status(400).json({
			success: false,
			message: err.message,
		});
	}

	res.status(err.statusCode || 500).json({
		success: false,
		message: err.message || 'Internal Server Error',
	});
});

export default app;
