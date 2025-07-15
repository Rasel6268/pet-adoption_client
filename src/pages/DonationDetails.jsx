import React from 'react';
import { FaPaw, FaCalendarAlt, FaUser, FaDonate } from 'react-icons/fa';

import { useLoaderData, useNavigate } from 'react-router';

const DonationDetails = () => {
  
  const {data : donation} = useLoaderData()
  const lastDate = new Date(donation.lastDate);
  const today = new Date();
  const daysRemaining = Math.ceil((lastDate - today) / (1000 * 60 * 60 * 24));
  const navigate = useNavigate()

  const donationHandler = (id) =>{
    console.log(id)
    navigate(`/dashboard/payment/${id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
          {/* Left Column - Pet Image */}
          <div className="md:w-1/2">
            <div className="h-full w-full">
              <img
                className="w-full h-full object-cover min-h-96"
                src={donation.imageUrl}
                alt={donation.petName}
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="md:w-1/2 p-6 md:p-8">
            {/* Pet Name */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
              <FaPaw className="text-blue-500 mr-2" />
              {donation.petName}
            </h1>

            {/* Progress Bar */}
            <div className="mb-6 bg-gray-100 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Raised: ${donation.donatedAmount.toLocaleString()}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  Goal: ${donation.maxDonation.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{
                    width: `${Math.min(100, (donation.donatedAmount / donation.maxDonation) * 100)}%`
                  }}
                ></div>
              </div>
              <div className="text-center mt-2 text-sm text-gray-500">
                {((donation.donatedAmount / donation.maxDonation) * 100).toFixed(1)}% funded
              </div>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-1 gap-4 mb-6">
              <div className="flex items-center bg-gray-50 p-3 rounded-lg">
                <FaCalendarAlt className="text-gray-500 mr-3 text-lg" />
                <div>
                  <p className="text-sm text-gray-500">Last Donation Date</p>
                  <p className="font-medium">
                    {new Date(donation.lastDate).toLocaleDateString()} 
                    <span className="ml-2 text-sm text-blue-600">
                      ({daysRemaining > 0 ? `${daysRemaining} days remaining` : 'Campaign ended'})
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 p-3 rounded-lg">
                <FaUser className="text-gray-500 mr-3 text-lg" />
                <div>
                  <p className="text-sm text-gray-500">Campaign Created By</p>
                  <p className="font-medium">{donation.createdBy}</p>
                </div>
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-4 mb-8">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">About {donation.petName}</h3>
                <p className="text-gray-700">{donation.shortDescription}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Full Story</h3>
                <p className="text-gray-700 whitespace-pre-line">{donation.longDescription}</p>
              </div>
            </div>

            {/* Donate Button */}
            <div className="text-center mt-8">
              <button onClick={()=>donationHandler(donation._id)} className="inline-flex items-center px-8 py-3 cursor-pointer bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
                <FaDonate className="mr-2" />
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationDetails;