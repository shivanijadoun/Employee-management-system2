import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'

export default function RoleBaseRoute({children,requiredRole}) {

    const { user ,loading } = useAuth();
    if (loading) {
    return <p>Loading...</p>;
    }
   if(!requiredRole.includes(user.role)){
    <Navigate to="/unauthorized" />;
   }
     return user ? children : <Navigate to="/login" />;

  
 
}
