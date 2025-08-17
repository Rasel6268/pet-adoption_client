import React, { useState, useEffect } from 'react';
import { Button, Modal, ModalHeader, ModalBody } from 'flowbite-react';
import { FaPaw, FaCalendarAlt, FaUser, FaDonate } from 'react-icons/fa';
import { useLoaderData, useNavigate } from 'react-router';
import StripeCheckoutForm from '../components/StripeCheckoutForm';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useAuth } from '../hooks/UseAuth';
import { isDark } from '../hooks/isDark';

const DonationDetails = () => {
  const { data: donation } = useLoaderData();
  const { user } = useAuth();
  const { isDarkMode } = isDark();
  const navigate = useNavigate();
  const lastDate = new Date(donation.lastDate);
  const today = new Date();
  const daysRemaining = Math.ceil((lastDate - today) / (1000 * 60 * 60 * 24));
  const [openModal, setOpenModal] = useState(false);

  const stripePromise = loadStripe(
    'pk_test_51RggLvCznRo03k4hoO7oBPA4corLAtWHbi3GUAWhAo93WobhaR9Iw32epBoagd1FnFgt8vRUKyTEpRpGIFq5fzib00WEvpvr8X'
  );

  // Redirect to login if user is not logged in
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className={`${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen py-12 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-6xl mx-auto">
        <div className={`${isDarkMode ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-900'} rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row`}>
          
          {/* Left Column - Pet Image */}
          <div className="md:w-1/2">
            <img
              className="w-full h-full object-cover min-h-96"
              src={donation.imageUrl}
              alt={donation.petName}
            />
          </div>

          {/* Right Column - Content */}
          <div className="md:w-1/2 p-6 md:p-8 space-y-6">
            <h1 className="text-3xl font-bold flex items-center">
              <FaPaw className="text-blue-500 mr-2" />
              {donation.petName}
            </h1>

            {/* Progress Bar */}
            <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} p-4 rounded-lg`}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{`Raised: $${donation.donatedAmount.toLocaleString()}`}</span>
                <span className="text-sm font-medium">{`Goal: $${donation.maxDonation.toLocaleString()}`}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{ width: `${Math.min(100, (donation.donatedAmount / donation.maxDonation) * 100)}%` }}
                ></div>
              </div>
              <div className="text-center mt-2 text-sm text-gray-400">
                {((donation.donatedAmount / donation.maxDonation) * 100).toFixed(1)}% funded
              </div>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-1 gap-4">
              <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} flex items-center p-3 rounded-lg`}>
                <FaCalendarAlt className="text-gray-400 mr-3 text-lg" />
                <div>
                  <p className="text-sm text-gray-400">Last Donation Date</p>
                  <p className="font-medium">
                    {lastDate.toLocaleDateString()}
                    <span className="ml-2 text-sm text-blue-400">
                      {daysRemaining > 0 ? `${daysRemaining} days remaining` : 'Campaign ended'}
                    </span>
                  </p>
                </div>
              </div>

              <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} flex items-center p-3 rounded-lg`}>
                <FaUser className="text-gray-400 mr-3 text-lg" />
                <div>
                  <p className="text-sm text-gray-400">Campaign Created By</p>
                  <p className="font-medium">{donation.createdBy}</p>
                </div>
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">About {donation.petName}</h3>
                <p>{donation.shortDescription}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Full Story</h3>
                <p className="whitespace-pre-line">{donation.longDescription}</p>
              </div>
            </div>

            {/* Donate Button */}
            <div className="text-center mt-8">
              <Button
                onClick={() => setOpenModal(true)}
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                <FaDonate className="mr-2" />
                Donate Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {user && (
        <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
          <ModalHeader />
          <ModalBody>
            <div className="text-center">
              <Elements stripe={stripePromise}>
                <StripeCheckoutForm id={donation._id} onClose={() => setOpenModal(false)} />
              </Elements>
            </div>
          </ModalBody>
        </Modal>
      )}
    </div>
  );
};

export default DonationDetails;
