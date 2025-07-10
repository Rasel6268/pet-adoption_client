import React, { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../hooks/UseAuth';

const MyDonationCampaigns = () => {

    const {user} = useAuth()
    
  // Sample data - in a real app, this would come from an API
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      petName: 'Max',
      maxAmount: 1000,
      currentAmount: 650,
      status: 'active',
      donators: [
        { name: 'John Doe', amount: 200, date: '2023-05-15' },
        { name: 'Jane Smith', amount: 150, date: '2023-05-18' },
        { name: 'Robert Johnson', amount: 300, date: '2023-05-20' }
      ]
    },
    {
      id: 2,
      petName: 'Bella',
      maxAmount: 800,
      currentAmount: 800,
      status: 'completed',
      donators: [
        { name: 'Alice Brown', amount: 400, date: '2023-05-10' },
        { name: 'Michael Wilson', amount: 400, date: '2023-05-12' }
      ]
    },
    {
      id: 3,
      petName: 'Charlie',
      maxAmount: 1200,
      currentAmount: 300,
      status: 'paused',
      donators: [
        { name: 'Sarah Davis', amount: 300, date: '2023-05-22' }
      ]
    }
  ]);

  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showDonatorsModal, setShowDonatorsModal] = useState(false);

  const togglePauseCampaign = (id) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === id 
        ? { 
            ...campaign, 
            status: campaign.status === 'active' ? 'paused' : 'active' 
          } 
        : campaign
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">My Donation Campaigns</h1>
          <Link 
            to="/create-donation"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            + Create New Campaign
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pet Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            className="h-10 w-10 rounded-full object-cover" 
                            src={`https://source.unsplash.com/random/100x100/?${campaign.petName}`} 
                            alt={campaign.petName}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{campaign.petName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${campaign.maxAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className={`h-2.5 rounded-full ${
                            campaign.currentAmount / campaign.maxAmount >= 1 
                              ? 'bg-green-500' 
                              : 'bg-blue-500'
                          }`} 
                          style={{ width: `${Math.min(100, (campaign.currentAmount / campaign.maxAmount) * 100)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        ${campaign.currentAmount.toLocaleString()} of ${campaign.maxAmount.toLocaleString()} raised
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        campaign.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : campaign.status === 'completed' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => togglePauseCampaign(campaign.id)}
                          className={`px-3 py-1 rounded-md text-xs ${
                            campaign.status === 'active' 
                              ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                              : 'bg-green-500 hover:bg-green-600 text-white'
                          }`}
                          disabled={campaign.status === 'completed'}
                        >
                          {campaign.status === 'active' ? 'Pause' : campaign.status === 'completed' ? 'Completed' : 'Resume'}
                        </button>
                        <Link
                          to={`/edit-donation/${campaign.id}`}
                          className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-xs"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => {
                            setSelectedCampaign(campaign);
                            setShowDonatorsModal(true);
                          }}
                          className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-md text-xs"
                          disabled={campaign.donators.length === 0}
                        >
                          View Donators
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Donators Modal */}
      {showDonatorsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Donators for {selectedCampaign?.petName}
              </h3>
            </div>
            <div className="px-6 py-4">
              <ul className="divide-y divide-gray-200">
                {selectedCampaign?.donators.map((donator, index) => (
                  <li key={index} className="py-3">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{donator.name}</p>
                        <p className="text-xs text-gray-500">{new Date(donator.date).toLocaleDateString()}</p>
                      </div>
                      <p className="text-sm font-semibold text-green-600">${donator.amount}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowDonatorsModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyDonationCampaigns;