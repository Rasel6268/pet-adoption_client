import React from 'react';
import { FaPaw, FaHeart, FaEye } from 'react-icons/fa';
import { Link } from 'react-router';

const DonationCampaigns = ({ campaign }) => {
  // Calculate donation progress percentage
  const progressPercentage = Math.min(
    100,
    (campaign.donatedAmount / campaign.maxDonation) * 100
  );

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      {/* Pet Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src={campaign.imageUrl}
          alt={campaign.petName}
          
        />
        {/* Favorite Button */}
        <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full backdrop-blur-sm hover:bg-white transition-colors">
          <FaHeart className="text-pink-500 text-lg" />
        </button>
      </div>

      {/* Pet Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <FaPaw className="mr-2 text-blue-500" />
            {campaign.petName}
          </h3>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {campaign.category}
          </span>
        </div>

        {/* Donation Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Raised: ${campaign.donatedAmount}</span>
            <span>Goal: ${campaign.maxDonation}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full ${
                progressPercentage >= 100 ? 'bg-green-500' : 'bg-blue-500'
              }`}
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="text-right mt-1 text-xs text-gray-500">
            {progressPercentage.toFixed(0)}% funded
          </div>
        </div>

        {/* View Details Button */}
        <Link to={`/donationDetails/${campaign._id}`} className="w-full cursor-pointer flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <FaEye className="mr-2" />
          View Details
        </Link>
      </div>
    </div>
  );
};

// Example usage with sample data


export default DonationCampaigns;