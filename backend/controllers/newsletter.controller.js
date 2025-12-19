/** @format */

import Subscriber from "../models/Subscriber.js";

export const subscribeEmail = async (req, res) => {
	try {
		const { email } = req.body;

		if (!email) {
			return res.status(400).json({ msg: "Email is required" });
		}

		const existing = await Subscriber.findOne({ email });
		if (existing) {
			return res.status(409).json({ msg: "Email already subscribed" });
		}

		const subscriber = await Subscriber.create({ email });

		res.status(201).json({
			msg: "Subscribed successfully",
			subscriber,
		});
	} catch (err) {
		res.status(500).json({ msg: err.message });
	}
};

export const getSubscribers = async (req, res) => {
	try {
		const subscribers = await Subscriber.find().sort({ createdAt: -1 });
		res.json(subscribers);
	} catch (err) {
		res.status(500).json({ msg: err.message });
	}
};
