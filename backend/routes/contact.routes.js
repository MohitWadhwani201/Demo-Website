/** @format */

import express from 'express';
import {
	createContact,
	getContacts,
} from '../controllers/contact.controller.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

// Contact form submit (Landing Page)
router.post('/', createContact);

// View all contact responses (Admin Panel)
router.get('/', adminAuth, getContacts);

export default router;
