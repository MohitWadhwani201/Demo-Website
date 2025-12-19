/** @format */

import Client from '../models/Client.js';
import { cropImage } from '../utils/imageCropper.js';

export const createClient = async (req, res) => {
	try {
		const { name, designation, description } = req.body;

		if (!req.file) return res.status(400).json({ msg: 'Image required' });

		const croppedImagePath = await cropImage(req.file.path);

		const client = await Client.create({
			name,
			designation,
			description,
			image: croppedImagePath,
		});

		res.status(201).json(client);
	} catch (err) {
		res.status(500).json({ msg: err.message });
	}
};

export const getClients = async (req, res) => {
	res.json(await Client.find());
};
