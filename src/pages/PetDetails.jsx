import React, { useEffect, useState } from 'react';
import { FaPaw, FaMapMarkerAlt, FaUserAlt, FaPhone, FaHome } from 'react-icons/fa';
import { useParams } from 'react-router';
import UseAxiosSecure from '../hooks/UseAxiosSecure';
import { useAuth } from '../hooks/UseAuth';
import { toast } from 'react-toastify';

const PetDetails = () => {
    // Sample pet data - in a real app this would come from props or API
    const [pet, setPet] = useState('')
    const [showAdoptionModal, setShowAdoptionModal] = useState(false);
    const { id } = useParams()
    const axiosSecure = UseAxiosSecure()
    const {user: currentUser} = useAuth()

    useEffect(() => {
        axiosSecure.get(`/pet_details/${id}`).then(res => {
            setPet(res.data)
        })
    }, [])
   const adoptionHandler = e => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const adoptionData = {
        petId: pet._id,
        petName: pet.name,
        petImage:pet.image,
        userName: currentUser.displayName,
        userEmail: currentUser.email,
        phoneNumber: formData.get('phoneNumber'),
        address: formData.get('address'),
        adoptionDate: new Date().toISOString(),
        petOwner: pet.addedBy,
        status:'pending'
    };
    axiosSecure.post('/adoption_requests', adoptionData)
    .then(res => {
        if (res.data.insertedId) {
            toast.success('Adoption request submitted successfully!');
            setShowAdoptionModal(false);
        }
    })
    .catch(err => {
        toast.error('Error submitting adoption request:', err.message);
    });
};
    
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            {/* Pet Details Section */}
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
                <div className="md:flex">
                    {/* Pet Image */}
                    <div className="md:w-1/2">
                        <img
                            className="w-full h-full object-cover"
                            src={pet.image}
                            alt={pet.name}
                        />
                    </div>

                    {/* Pet Information */}
                    <div className="p-8 md:w-1/2">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">{pet.name}</h1>
                                <div className="flex items-center mt-2 text-gray-600">
                                    <FaPaw className="mr-2" />
                                    <span>{pet.age} years old • {pet.category?.label}</span>
                                </div>
                            </div>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                <FaMapMarkerAlt className="mr-1" />
                                {pet.location}
                            </span>
                        </div>

                        <div className="mt-6">
                            <h2 className="text-lg font-semibold text-gray-900">About {pet.name}</h2>
                            <p className="mt-2 text-gray-700">{pet.shortDescription}</p>
                            <p className="mt-4 text-gray-600">{pet.longDescription}</p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="flex items-center text-gray-600">
                                    <FaUserAlt className="mr-2" />
                                    <span>Posted by: {pet.addedBy}</span>
                                </div>
                                <div className="text-gray-600">
                                    Added: {new Date(pet.created_at).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                      
                            <button
                                onClick={() => setShowAdoptionModal(true)}
                                className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                            >
                                Adopt {pet.name}
                            </button>
                       
                    </div>
                </div>
            </div>

            {/* Adoption Modal */}
            {showAdoptionModal && (
                <div className="fixed inset-0 bg-gray-400 bg-opacity-90 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
                        {/* Modal Header */}
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900">
                                Adopt {pet.name}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">Please fill out the adoption form</p>
                        </div>

                        {/* Modal Body - Adoption Form */}
                        <form onSubmit={adoptionHandler}>
                            <div className="px-6 py-4 space-y-4">
                           

                            {/* User Name (auto-filled) */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                <input
                                    type="text"
                                    value={currentUser.displayName}
                                    disabled
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
                                />
                            </div>

                            {/* User Email (auto-filled) */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    value={currentUser.email}
                                    disabled
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
                                />
                            </div>

                            {/* Phone Number */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    <FaPhone className="inline mr-1" />
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    name='phoneNumber'
                                    placeholder="Enter your phone number"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    <FaHome className="inline mr-1" />
                                    Your Address *
                                </label>
                                <textarea
                                    rows={3}
                                     name='address'
                                    placeholder="Enter your full address"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => setShowAdoptionModal(false)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 rounded-md text-white hover:bg-blue-700"
                            >
                                Submit Adoption Request
                            </button>
                        </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PetDetails;