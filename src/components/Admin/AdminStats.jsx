import React from 'react';
import { motion } from 'framer-motion';
import { FaPaw, FaUsers, FaDog, FaCat, FaHome, FaCalendarAlt, FaDonate } from 'react-icons/fa';
import { IoMdPaw } from 'react-icons/io';
import Chart from './Chart';

const AdminStats = () => {
  // Sample data - replace with real API data
  const stats = [
    {
      title: "Total Adoptions",
      value: "1,284",
      change: "+12%",
      isPositive: true,
      icon: <FaPaw className="text-2xl" />,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Active Users",
      value: "3,542",
      change: "+5.3%",
      isPositive: true,
      icon: <FaUsers className="text-2xl" />,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Dogs Available",
      value: "187",
      change: "-8%",
      isPositive: false,
      icon: <FaDog className="text-2xl" />,
      color: "bg-orange-100 text-orange-600"
    },
    {
      title: "Cats Available",
      value: "142",
      change: "+3%",
      isPositive: true,
      icon: <FaCat className="text-2xl" />,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Pending Applications",
      value: "56",
      change: "+23%",
      isPositive: true,
      icon: <FaHome className="text-2xl" />,
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      title: "Upcoming Events",
      value: "7",
      change: "New",
      isPositive: true,
      icon: <FaCalendarAlt className="text-2xl" />,
      color: "bg-pink-100 text-pink-600"
    },
    {
      title: "Total Donations",
      value: "$24,380",
      change: "+18%",
      isPositive: true,
      icon: <FaDonate className="text-2xl" />,
      color: "bg-teal-100 text-teal-600"
    },
    {
      title: "Return Adoptions",
      value: "4.2%",
      change: "-1.1%",
      isPositive: false,
      icon: <IoMdPaw className="text-2xl" />,
      color: "bg-red-100 text-red-600"
    }
  ];

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ y: -5 }}
            className={`p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all ${stat.color.split(' ')[0]}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-full ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
            <div className={`mt-4 text-sm font-medium ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change} {stat.isPositive ? '↑' : '↓'} 
              <span className="text-gray-500 ml-1">vs last month</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <div className='mt-8'>
        <Chart></Chart>
      </div>

      {/* Additional Metrics Section */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Adoption Funnel */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-semibold mb-4">Adoption Funnel</h3>
          <div className="space-y-4">
            {[
              { label: "Profile Views", values: "8,742", percentage: "100%" },
              { label: "Applications Started", values: "2,531", percentage: "29%" },
              { label: "Applications Completed", values: "1,846", value: "21%" },
              { label: "Approved Adoptions", values: "1,284", percentage: "15%" }
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="font-medium">{item.values} ({item.percentage})</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: item.percentage }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: "New adoption", pet: "Max (Golden Retriever)", time: "10 min ago" },
              { action: "Donation received", pet: "$500 from John D.", time: "25 min ago" },
              { action: "Application approved", pet: "Bella (Siamese Cat)", time: "1 hour ago" },
              { action: "New user registered", pet: "Sarah Johnson", time: "2 hours ago" }
            ].map((item, i) => (
              <div key={i} className="flex items-start pb-4 border-b border-gray-100 last:border-0">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <FaPaw className="text-blue-600 text-sm" />
                </div>
                <div>
                  <p className="text-sm font-medium">{item.action} <span className="text-primary">{item.pet}</span></p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Shelter Performance */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-semibold mb-4">Top Shelters</h3>
          <div className="space-y-4">
            {[
              { name: "Happy Paws Rescue", adoptions: "324", rate: "98%" },
              { name: "Furry Friends Haven", adoptions: "287", rate: "95%" },
              { name: "Second Chance Pets", adoptions: "256", rate: "93%" },
              { name: "Forever Home Alliance", adoptions: "198", rate: "91%" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.adoptions} adoptions</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  parseFloat(item.rate) > 95 ? 'bg-green-100 text-green-800' : 
                  parseFloat(item.rate) > 90 ? 'bg-blue-100 text-blue-800' : 
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {item.rate} success rate
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminStats;