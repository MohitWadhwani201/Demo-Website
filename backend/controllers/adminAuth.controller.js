/** @format */

import Admin from '../models/admin.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const adminLogin = async (req, res) => {
	try {
		const { email, password } = req.body;
		console.log(email, password);
		if (!email || !password) {
			return res
				.status(400)
				.json({ msg: 'Email and password are required' });
		}

		const admin = await Admin.findOne({ email });
		if (!admin) {

			console.log("wrong email")
			return res.status(401).json({ msg: 'Invalid credentials' });
		}

		const isMatch = await bcrypt.compare(password, admin.password);
		if (!isMatch) {
			console.log("wrong password")
			return res.status(401).json({ msg: 'Invalid credentials' });
		}

		const token = jwt.sign(
			{ id: admin._id, role: 'admin' },
			process.env.JWT_SECRET,
			{ expiresIn: '1d' }
		);

		res.json({
			msg: 'Login successful',
			token,
		});
	} catch (err) {
		console.log(err.message);
		res.status(500).json({ msg: err.message });
	}
};
