/** @format */

import Contact from '../models/Contact.js';

export const createContact = async (req, res, next) => {
	try {
		const { fullName, email, mobile, city } = req.body;

		if (!fullName || !email || !mobile || !city) {
			const err = new Error('All fields are required');
			err.statusCode = 400;
			throw err;
		}

		const contact = await Contact.create({
			fullName,
			email,
			mobile,
			city,
		});

		res.status(201).json({
			msg: 'Contact form submitted successfully',
			contact,
		});
	} catch (err) {
		next(err);
	}
};

export const getContacts = async (req, res, next) => {
	try {
		const contacts = await Contact.find().sort({ createdAt: -1 });
		res.json(contacts);
	} catch (err) {
		next(err);
	}
};
