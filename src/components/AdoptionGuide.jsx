import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaw, FaFileAlt, FaHome, FaHeart, FaCheck } from 'react-icons/fa';
import { isDark } from '../hooks/isDark';

const AdoptionGuide = () => {
  const [activeStep, setActiveStep] = useState(0);
  const {isDarkMode} = isDark()

  const steps = [
    {
      title: "Create Profile",
      icon: <FaFileAlt className="text-2xl" />,
      content: "Tell us about your lifestyle, home environment, and pet preferences to help us make perfect matches.",
      duration: "2 minutes"
    },
    {
      title: "Browse Pets",
      icon: <FaPaw className="text-2xl" />,
      content: "View verified pets from our partner shelters with detailed profiles, photos, and videos.",
      duration: "Flexible"
    },
    {
      title: "Virtual Meet",
      icon: <FaHome className="text-2xl" />,
      content: "Schedule video calls with shelters to meet pets remotely before visiting in person.",
      duration: "30-60 minutes"
    },
    {
      title: "Finalize Adoption",
      icon: <FaHeart className="text-2xl" />,
      content: "Complete digital paperwork and receive post-adoption resources and support.",
      duration: "1-2 days"
    }
  ];

  return (
 <section
      className={`py-16 transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className={`text-3xl md:text-4xl font-bold mb-4 ${
              isDarkMode ? "text-gray-100" : "text-gray-900"
            }`}
          >
            Simple{" "}
            <span className={isDarkMode ? "text-blue-400" : "text-primary"}>
              Adoption
            </span>{" "}
            Process
          </h2>
          <div
            className={`w-20 h-1 mx-auto mb-6 ${
              isDarkMode ? "bg-blue-400" : "bg-primary"
            }`}
          ></div>
          <p
            className={`text-lg max-w-2xl mx-auto ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Our streamlined process makes finding and adopting your perfect pet
            easier than ever
          </p>
        </motion.div>

        {/* Step Navigation */}
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between mb-8 relative">
            <div
              className={`absolute top-1/2 left-0 right-0 h-1 -z-10 ${
                isDarkMode ? "bg-gray-700" : "bg-gray-200"
              }`}
            ></div>
            {steps.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`flex flex-col items-center ${
                  index <= activeStep
                    ? isDarkMode
                      ? "text-blue-400"
                      : "text-primary"
                    : isDarkMode
                    ? "text-gray-500"
                    : "text-gray-400"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    index <= activeStep
                      ? isDarkMode
                        ? "bg-blue-500/20"
                        : "bg-primary/10"
                      : isDarkMode
                      ? "bg-gray-800"
                      : "bg-gray-100"
                  }`}
                >
                  {index < activeStep ? (
                    <FaCheck
                      className={isDarkMode ? "text-blue-400" : "text-primary"}
                    />
                  ) : (
                    <div
                      className={index === activeStep ? "text-primary" : ""}
                    >
                      {step.icon}
                    </div>
                  )}
                </motion.div>
                <span className="text-sm font-medium">{step.title}</span>
              </button>
            ))}
          </div>

          {/* Step Content */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`rounded-xl p-8 shadow-inner transition-colors duration-300 ${
              isDarkMode ? "bg-gray-800" : "bg-gray-50"
            }`}
          >
            <div className="flex flex-col md:flex-row items-start">
              <div className="md:w-1/3 mb-6 md:mb-0">
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    isDarkMode ? "text-gray-100" : "text-gray-900"
                  }`}
                >
                  {steps[activeStep].title}
                </h3>
                <div
                  className={`flex items-center text-sm ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Approx. time: {steps[activeStep].duration}
                </div>
              </div>
              <div className="md:w-2/3">
                <p
                  className={`mb-6 ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {steps[activeStep].content}
                </p>
                {activeStep === steps.length - 1 ? (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`font-medium py-2 px-6 rounded-full transition ${
                      isDarkMode
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "bg-primary hover:bg-primary-dark text-white"
                    }`}
                  >
                    Start Adoption Process
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveStep(activeStep + 1)}
                    className={`font-medium py-2 px-6 rounded-full transition ${
                      isDarkMode
                        ? "bg-gray-700 text-blue-400 border border-blue-400 hover:bg-gray-600"
                        : "bg-white text-primary border border-primary"
                    }`}
                  >
                    Next Step
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AdoptionGuide;