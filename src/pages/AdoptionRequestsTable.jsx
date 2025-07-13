import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { useAuth } from '../hooks/UseAuth';
import UseAxiosSecure from '../hooks/UseAxiosSecure';
import { toast } from 'react-toastify';

const AdoptionRequestsTable = () => {
    // Sample data - in a real app this would come from an API
    const axiosSecure = UseAxiosSecure();
    const { user, loader } = useAuth();
    const queryClient = useQueryClient();
    const { data: requests = [], isLoading } = useQuery({
        queryKey: ['adoption_request', user?.email],
        queryFn: async () => {
            if (!user?.email) return [];
            const res = await axiosSecure.get(`/applied_pet?email=${user.email}`);
            return res.data;
        },
        enabled: !!user?.email && !loader,
    });
    const { mutate: statusUpdateHandler, isLoading: isUpdating } = useMutation({
        mutationFn: ({ id, action,petId }) => axiosSecure.patch(`/update_status/${id}`, { action,petId }),

        onSuccess: (res, variables) => {
            if (res.data?.requestModifiedCount || res.data?.modifiedCount) {
                toast.success(`Adoption is ${variables.action}`);
                queryClient.invalidateQueries(['adoption_request']); // refetch updated list
            } else {
                toast.warning('No changes made.');
            }
        },

        onError: (err) => {
            toast.error(err?.response?.data?.error || err.message);
        }
    });

    if (isLoading) {
        return <p>Loading......</p>
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Adoption Requests</h1>

                <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pet</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requester</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {requests.map((request) => (
                                    <tr key={request._id} className="hover:bg-gray-50">
                                        {/* Pet Info */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10">
                                                    <img className="h-10 w-10 rounded-full object-cover" src={request.petImage} alt={request.petName} />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{request.petName}</div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Requester Info */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{request.userName}</div>
                                            <div className="text-sm text-gray-500">{request.requesterEmail}</div>
                                        </td>

                                        {/* Contact Info */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{request.phoneNumber}</div>
                                            <div className="text-sm text-gray-500 truncate max-w-xs">{request.address}</div>
                                        </td>


                                        {/* Request Date */}
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(request.adoptionDate).toLocaleDateString()}
                                        </td>

                                        {/* Status */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                request.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                {request.status ? request.status.charAt(0).toUpperCase() + request.status.slice(1) : 'Unknown'}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            {
                                                request.status == 'pending' && <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => statusUpdateHandler({ id: request._id, petId:request.petId, action: 'accepted' })}
                                                        disabled={isUpdating}
                                                        className="px-3 py-1 bg-green-500 text-white cursor-pointer rounded-md hover:bg-green-600 text-xs disabled:opacity-50"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={() => statusUpdateHandler({ id: request._id,petId:request.petId, action: 'Reject' })}
                                                        disabled={isUpdating}
                                                        className="px-3 py-1 bg-red-500 text-white cursor-pointer rounded-md hover:bg-red-600 text-xs disabled:opacity-50"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            }
                                            <span
                                                className={`font-semibold ${request.status === 'accepted' ? 'text-green-600' : request.status == 'Reject' ?  'text-red-600' : ''
                                                    }`}
                                            >
                                                {request.status === 'accepted' ? 'Adopted' : request.status == 'Reject'? 'Request Reject' : ''}
                                            </span>

                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {requests.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-lg shadow border border-gray-200">
                        <div className="text-gray-400 text-5xl mb-4">📭</div>
                        <h3 className="text-lg font-medium text-gray-900">No adoption requests</h3>
                        <p className="text-gray-500 mt-1">When you receive requests, they'll appear here</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdoptionRequestsTable;