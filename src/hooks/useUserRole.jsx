import React from 'react';
import { useAuth } from './UseAuth';
import { useQuery } from '@tanstack/react-query';
import UseAxiosSecure from './UseAxiosSecure';

const useUserRole = () => {
    const {user,loader} = useAuth()
    const AxiosSecure = UseAxiosSecure()
    const email = user?.email
    const {data: userRole,isLoading } = useQuery({
        queryKey:['user',user?.email],
        queryFn: async () =>{
          const res = await AxiosSecure.get(`/userRole?email=${email}`)
          return res.data
        },
        enabled : !!email || !loader
    })
   return {userRole,isLoading}
};

export default useUserRole;