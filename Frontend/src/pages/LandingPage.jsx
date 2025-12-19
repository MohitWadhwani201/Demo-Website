/** @format */

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Clients from '../components/Clients';
import ContactForm from '../components/ContactForm';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function LandingPage() {
	return (
		<>
			<Navbar />
			<Hero />
			<Projects />
			<Clients />
			{/* <ContactForm /> */}
			{/* <Newsletter /> */}
			<Footer />
		</>
	);
}
