import React from "react";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaHandsHelping,
  FaShieldAlt,
  FaHome,
  FaPaw,
  FaUsers,
} from "react-icons/fa";
import { isDark } from "../hooks/isDark";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const AboutUs = () => {
  const [activeTab, setActiveTab] = React.useState("mission");
  const { isDarkMode } = isDark();

  return (
    <section
      className={`py-16 transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className={`text-3xl md:text-4xl font-bold mb-4 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Our <span className="text-primary">Pawfect</span> Mission
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-20 h-1 bg-primary mx-auto mb-6"
          ></motion.div>
          <motion.p
            variants={itemVariants}
            className={`text-lg max-w-3xl mx-auto ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Revolutionizing pet adoption through technology, compassion, and
            community
          </motion.p>
        </motion.div>

        {/* Interactive Tabs */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeIn}
          className="flex justify-center mb-12"
        >
          <div
            className={`inline-flex rounded-full p-1 shadow-md ${
              isDarkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            {["mission", "process", "impact"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeTab === tab
                    ? "bg-primary text-white"
                    : isDarkMode
                    ? "text-gray-300 hover:text-primary"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {tab === "mission"
                  ? "Our Mission"
                  : tab === "process"
                  ? "How It Works"
                  : "Our Impact"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="mb-16">
          {activeTab === "mission" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`p-8 rounded-xl shadow-lg transition-colors duration-300 ${
                    isDarkMode ? "bg-gray-800" : "bg-white"
                  }`}
                >
                  <div className="flex items-center mb-6">
                    <div className="bg-primary/10 p-3 rounded-full mr-4">
                      <FaPaw className="text-primary text-xl" />
                    </div>
                    <h3
                      className={`text-2xl font-bold mb-0 ${
                        isDarkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Why We Exist
                    </h3>
                  </div>
                  <p
                    className={`mb-6 ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Founded in 2023, Pawfect Homes was created to solve the
                    disconnect between loving families and shelter pets. We saw
                    that despite millions of adoptable pets, the adoption
                    process was often confusing and fragmented.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center px-5 py-2 border border-primary text-base font-medium rounded-full text-primary hover:bg-primary hover:text-white transition-all"
                  >
                    Read Our Story
                  </motion.button>
                </motion.div>
              </div>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="relative h-80 rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb"
                  alt="Happy family with adopted dog"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white text-lg">
                    "We've helped over 10,000 pets find homes since our launch"
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Other tabs (process & impact) follow the same dark/light pattern */}
        </div>

        {/* Team CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className={`rounded-xl shadow-xl p-8 md:p-12 max-w-5xl mx-auto text-center transition-colors duration-300 ${
            isDarkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"
          }`}
        >
          <h3 className="text-2xl font-bold mb-6">
            Meet the Passionate Team Behind Pawfect Homes
          </h3>
          <p className="mb-8 max-w-3xl mx-auto">
            Our team of animal lovers, tech experts, and adoption specialists
            work tirelessly to connect pets with their perfect families.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary-dark transition-all"
          >
            See Our Team
            <FaUsers className="ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
