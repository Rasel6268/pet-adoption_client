import React from "react";
import { FiHeart, FiShoppingCart, FiDollarSign } from "react-icons/fi";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { isDark } from "../../hooks/isDark";

const Chart = () => {
  const { isDarkMode } = isDark();

  const adoptionData = [
    { name: "Jan", adoptions: 12 },
    { name: "Feb", adoptions: 19 },
    { name: "Mar", adoptions: 3 },
    { name: "Apr", adoptions: 5 },
    { name: "May", adoptions: 2 },
    { name: "Jun", adoptions: 3 },
  ];

  const donationData = [
    { name: "Dogs", value: 300 },
    { name: "Cats", value: 150 },
    { name: "Other", value: 50 },
  ];

  const revenueData = [
    { name: "Jan", revenue: 1250 },
    { name: "Feb", revenue: 1900 },
    { name: "Mar", revenue: 800 },
    { name: "Apr", revenue: 2100 },
    { name: "May", revenue: 1500 },
    { name: "Jun", revenue: 2300 },
  ];

  const COLORS = ["#6366F1", "#8B5CF6", "#A78BFA"];

  // Dark mode classes
  const bgClass = isDarkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-900";
  const borderClass = isDarkMode ? "border-gray-700" : "border-gray-100";
  const textGray = isDarkMode ? "text-gray-300" : "text-gray-500";

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Stats Card 1 */}
        <div className={`${bgClass} p-6 rounded-xl shadow-sm ${borderClass}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${textGray}`}>Total Pets</p>
              <h3 className="text-2xl font-bold mt-1">1,234</h3>
            </div>
            <div className="p-3 rounded-lg bg-indigo-50 text-indigo-600">
              <FiHeart className="text-xl" />
            </div>
          </div>
          <div className="mt-4 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adoptionData}>
                <Bar dataKey="adoptions" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Card 2 */}
        <div className={`${bgClass} p-6 rounded-xl shadow-sm ${borderClass}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${textGray}`}>Adoptions</p>
              <h3 className="text-2xl font-bold mt-1">326</h3>
            </div>
            <div className="p-3 rounded-lg bg-green-50 text-green-600">
              <FiShoppingCart className="text-xl" />
            </div>
          </div>
          <div className="mt-4 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={adoptionData}>
                <Line type="monotone" dataKey="adoptions" stroke="#10B981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Card 3 */}
        <div className={`${bgClass} p-6 rounded-xl shadow-sm ${borderClass}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${textGray}`}>Donations</p>
              <h3 className="text-2xl font-bold mt-1">$5,678</h3>
            </div>
            <div className="p-3 rounded-lg bg-purple-50 text-purple-600">
              <FiDollarSign className="text-xl" />
            </div>
          </div>
          <div className="mt-4 h-16 flex items-center justify-between">
            <div className="w-16 h-16">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={20}
                    outerRadius={30}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {donationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-xs">
              {donationData.map((item, index) => (
                <div key={item.name} className="flex items-center mb-1">
                  <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  {item.name}: ${item.value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Adoptions Chart */}
        <div className={`${bgClass} p-6 rounded-xl shadow-sm ${borderClass}`}>
          <h3 className="text-lg font-semibold mb-4">Monthly Adoptions</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adoptionData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#374151" : "#e5e7eb"} vertical={false} />
                <XAxis dataKey="name" stroke={isDarkMode ? "#d1d5db" : "#6b7280"} />
                <YAxis stroke={isDarkMode ? "#d1d5db" : "#6b7280"} />
                <Tooltip />
                <Legend />
                <Bar dataKey="adoptions" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Growth Chart */}
        <div className={`${bgClass} p-6 rounded-xl shadow-sm ${borderClass}`}>
          <h3 className="text-lg font-semibold mb-4">Revenue Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#374151" : "#e5e7eb"} vertical={false} />
                <XAxis dataKey="name" stroke={isDarkMode ? "#d1d5db" : "#6b7280"} />
                <YAxis stroke={isDarkMode ? "#d1d5db" : "#6b7280"} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={2} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chart;
