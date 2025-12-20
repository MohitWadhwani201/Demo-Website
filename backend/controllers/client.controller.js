/** @format */

import Client from '../models/Client.js';
import { cropImage } from '../utils/imageCropper.js';

export const createClient = async (req, res, next) => {
	try {
		const { name, designation, description } = req.body;

		if (!req.file) {
			const err = new Error('Image required');
			err.statusCode = 400;
			throw err;
		}

		const croppedImagePath = await cropImage(req.file.path);

		const client = await Client.create({
			name,
			designation,
			description,
			image: croppedImagePath,
		});

		res.status(201).json(client);
	} catch (err) {
		next(err);
	}
};

export const getClients = async (req, res, next) => {
	try {
		const clients = await Client.find();
		res.json(clients);
	} catch (err) {
		next(err);
	}
};
