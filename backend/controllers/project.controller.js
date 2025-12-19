/** @format */

import Project from '../models/Project.js';
import { cropImage } from '../utils/imageCropper.js';

export const createProject = async (req, res) => {
	try {
		const { name, description } = req.body;

		if (!req.file) return res.status(400).json({ msg: 'Image required' });

		const croppedImagePath = await cropImage(req.file.path);

		const project = await Project.create({
			name,
			description,
			image: croppedImagePath,
		});

		res.status(201).json(project);
	} catch (err) {
		res.status(500).json({ msg: err.message });
	}
};

export const getProjects = async (req, res) => {
	const projects = await Project.find().sort({ createdAt: -1 });
	res.json(projects);
};
