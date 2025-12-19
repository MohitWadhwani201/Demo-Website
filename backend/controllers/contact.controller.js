
import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
	try {
		const { fullName, email, mobile, city } = req.body;

		if (!fullName || !email || !mobile || !city) {
			return res.status(400).json({ msg: "All fields are required" });
		}

		const contact = await Contact.create({
			fullName,
			email,
			mobile,
			city,
		});

		res.status(201).json({
			msg: "Contact form submitted successfully",
			contact,
		});
	} catch (err) {
		res.status(500).json({ msg: err.message });
	}
};

export const getContacts = async (req, res) => {
	try {
		const contacts = await Contact.find().sort({ createdAt: -1 });
		res.json(contacts);
	} catch (err) {
		res.status(500).json({ msg: err.message });
	}
};
