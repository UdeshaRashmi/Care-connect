import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-50 to-teal-50 border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Logo and Description */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
            CareConnect
          </h2>
          <p className="text-gray-600 mt-2 text-sm">
            Empowering NGOs and Volunteers to connect, collaborate, and create meaningful change together.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li><Link to="/" className="hover:text-blue-500 transition">Home</Link></li>
            <li><Link to="/events" className="hover:text-blue-500 transition">Events</Link></li>
            <li><Link to="/ngo-dashboard" className="hover:text-blue-500 transition">NGO Dashboard</Link></li>
            <li><Link to="/volunteer-dashboard" className="hover:text-blue-500 transition">Volunteer Dashboard</Link></li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Contact</h3>
          <p className="text-gray-600 text-sm">📧 info@careconnect.org</p>
          <p className="text-gray-600 text-sm">📞 +94 77 123 4567</p>
          <p className="text-gray-600 text-sm mt-2">🌍 Colombo, Sri Lanka</p>
        </motion.div>
      </div>

      <div className="border-t border-gray-200 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} CareConnect. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
