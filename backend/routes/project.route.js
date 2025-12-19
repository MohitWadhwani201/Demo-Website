
import express from 'express';
import upload from '../middleware/multer.js';
import {
	createProject,
	getProjects,
} from '../controllers/project.controller.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

router.post('/', adminAuth, upload.single('image'), createProject);
router.get('/', getProjects);

export default router;
