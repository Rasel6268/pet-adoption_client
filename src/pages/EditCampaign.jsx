import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useImage from '../hooks/UseEmageApi';
import { useAuth } from '../hooks/UseAuth';
import UseAxiosSecure from '../hooks/UseAxiosSecure';
import { toast } from 'react-toastify';
import { useLoaderData, useNavigate } from 'react-router';

const EditCampaign = () => {
  const { imageUrl, imageHandler } = useImage();
  const { user } = useAuth();
  const AxiosSecure = UseAxiosSecure();
  const { data: campaignDetails } = useLoaderData();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

 
  useEffect(() => {
    if (campaignDetails) {
      reset({
        petName: campaignDetails.petName,
        maxDonation: campaignDetails.maxDonation,
        lastDate: campaignDetails.lastDate?.split('T')[0], 
        shortDescription: campaignDetails.shortDescription,
        longDescription: campaignDetails.longDescription,
      });
    }
  }, [campaignDetails, reset]);

  const onSubmit = (data) => {
    const donationInfo = {
      ...data,
      imageUrl: imageUrl || campaignDetails.imageUrl,
      updatedBy: user.email,
      updated_at: new Date().toISOString(),
    };

    AxiosSecure.put(`/edit_campaign/${campaignDetails._id}`, donationInfo)
      .then((result) => {
        console.log(result)
        toast.success('Campaign updated successfully');
        navigate('/dashboard/mydonationcampaign'); 
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
            {/* Form Header */}
            <div className="bg-blue-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Edit Donation Campaign</h2>
            </div>

            {/* Form Body */}
            <div className="px-6 py-6 space-y-5">
              {/* Pet Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pet Name *</label>
                <input
                  type="text"
                  {...register('petName', { required: 'Pet name is required' })}
                  className={`w-full px-4 py-2 border ${
                    errors.petName ? 'border-red-500' : 'border-gray-300'
                  } rounded-md focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Enter pet name"
                />
                {errors.petName && (
                  <p className="mt-1 text-sm text-red-600">{errors.petName.message}</p>
                )}
              </div>

              {/* Pet Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pet Photo *</label>
                <input type="file" onChange={imageHandler} />
              </div>

              {/* Max Donation & Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Max Donation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Donation ($) *</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500">$</span>
                    </div>
                    <input
                      type="number"
                      {...register('maxDonation', {
                        required: 'Maximum donation is required',
                        min: { value: 1, message: 'Amount must be at least $1' },
                      })}
                      className={`block w-full pl-7 pr-12 py-2 border ${
                        errors.maxDonation ? 'border-red-500' : 'border-gray-300'
                      } rounded-md focus:ring-blue-500 focus:border-blue-500`}
                      placeholder="0.00"
                    />
                  </div>
                  {errors.maxDonation && (
                    <p className="mt-1 text-sm text-red-600">{errors.maxDonation.message}</p>
                  )}
                </div>

                {/* Last Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Donation Date *</label>
                  <input
                    type="date"
                    {...register('lastDate', {
                      required: 'Last donation date is required',
                      validate: (value) => {
                        const selectedDate = new Date(value);
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        return (
                          selectedDate >= today || 'Date must be today or in the future'
                        );
                      },
                    })}
                    className={`w-full px-4 py-2 border ${
                      errors.lastDate ? 'border-red-500' : 'border-gray-300'
                    } rounded-md focus:ring-blue-500 focus:border-blue-500`}
                  />
                  {errors.lastDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.lastDate.message}</p>
                  )}
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Description *</label>
                <input
                  type="text"
                  {...register('shortDescription', {
                    required: 'Short description is required',
                    maxLength: {
                      value: 100,
                      message: 'Description must be 100 characters or less',
                    },
                  })}
                  className={`w-full px-4 py-2 border ${
                    errors.shortDescription ? 'border-red-500' : 'border-gray-300'
                  } rounded-md focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Brief summary (max 100 chars)"
                />
                {errors.shortDescription && (
                  <p className="mt-1 text-sm text-red-600">{errors.shortDescription.message}</p>
                )}
              </div>

              {/* Long Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Story *</label>
                <textarea
                  rows={4}
                  {...register('longDescription', {
                    required: 'Full story is required',
                    minLength: {
                      value: 20,
                      message: 'Story must be at least 20 characters',
                    },
                  })}
                  className={`w-full px-4 py-2 border ${
                    errors.longDescription ? 'border-red-500' : 'border-gray-300'
                  } rounded-md focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Tell the pet's story and why donations are needed..."
                />
                {errors.longDescription && (
                  <p className="mt-1 text-sm text-red-600">{errors.longDescription.message}</p>
                )}
              </div>
            </div>

            {/* Form Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
              <button
                type="button"
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 rounded-md text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Update Campaign
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCampaign;
