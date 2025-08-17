import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaPaw, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Logo and About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <FaPaw className="text-primary text-3xl mr-2" />
              <span className="text-2xl font-bold text-gray-900">Pawfect Homes</span>
            </div>
            <p className="text-gray-600 mb-4">
              Connecting loving families with pets in need since 2023. Our mission is to make pet adoption accessible, safe, and rewarding.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="text-gray-500 hover:text-primary transition-colors"
              >
                <FaFacebook className="text-xl" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="text-gray-500 hover:text-primary transition-colors"
              >
                <FaTwitter className="text-xl" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -3 }}
                href="#" 
                className="text-gray-500 hover:text-primary transition-colors"
              >
                <FaInstagram className="text-xl" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Quick Links</h3>
            <ul className="space-y-3">
              <motion.li whileHover={{ x: 5 }}>
                <Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <Link to="/pets" className="text-gray-600 hover:text-primary transition-colors">Pet Listings</Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <a href="#" className="text-gray-600 hover:text-primary transition-colors">Adoption Process</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <a href="#" className="text-gray-600 hover:text-primary transition-colors">Success Stories</a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }}>
                <Link to="/alldonationcampaign" className="text-gray-600 hover:text-primary transition-colors">Donate</Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Contact Us</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-primary" />
                <span>123 Pet Avenue, San Francisco, CA 94110</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-primary" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-primary" />
                <span>contact@pawfecthomes.org</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">Newsletter</h3>
            <p className="text-gray-600 mb-4">
              Subscribe to get updates on new pets, adoption tips, and special events.
            </p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white font-medium py-2 px-4 rounded transition-colors"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Pawfect Homes. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">FAQ</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;