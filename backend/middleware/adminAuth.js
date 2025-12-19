/** @format */

import jwt from 'jsonwebtoken';

const adminAuth = (req, res, next) => {
	const authHeader = req.headers.authorization;

	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return res.status(401).json({ msg: 'Unauthorized' });
	}

	try {
		const token = authHeader.split(' ')[1];
		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		if (decoded.role !== 'admin') {
			return res.status(403).json({ msg: 'Access denied' });
		}

		req.admin = decoded;
		next();
	} catch (err) {
		res.status(401).json({ msg: 'Invalid or expired token' });
	}
};

export default adminAuth;
