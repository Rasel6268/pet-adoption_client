import React from 'react';
import DonationCampaigns from '../components/DonationCampaigns';
import UseAxiosSecure from '../hooks/UseAxiosSecure';
import { ClipLoader } from 'react-spinners';
import { useQuery } from '@tanstack/react-query';

const AllDonationCampaigns = () => {
  //  const campaigns = [
  //   {
  //     id: 1,
  //     petName: 'Whiskers',
  //     petImage: 'https://i.ibb.co/Cs0tpBZj/299.webp',
  //     category: 'Cat',
  //     maxAmount: 1000,
  //     donatedAmount: 650,
  //   },
  //   {
  //     id: 2,
  //     petName: 'Max',
  //     petImage: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80',
  //     category: 'Dog',
  //     maxAmount: 1500,
  //     donatedAmount: 1500,
  //   },
  //   {
  //     id: 3,
  //     petName: 'Bella',
  //     petImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba',
  //     category: 'Rabbit',
  //     maxAmount: 800,
  //     donatedAmount: 250,
  //   },
  // ];

   const AxiosSecure = UseAxiosSecure()

  // Sample data - in a real app, this would come from an API

  const { data: campaigns = [], isLoading, refetch } = useQuery({
    queryKey: ['allCampaign'],
    queryFn: async () => {
      const res = await AxiosSecure.get('/allcampaign')
      return res.data
    }
    
  })
  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">
      <ClipLoader color="#3B82F6" size={50} />
    </div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Donation Campaigns
        </h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <DonationCampaigns key={campaign._id} campaign={campaign} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllDonationCampaigns;