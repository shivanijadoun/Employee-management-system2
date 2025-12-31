import React from 'react'

import { useAuth } from '../../context/authContext';

export default function Navbar() {
    const { user } = useAuth();
  return (
    <div className='flex items-center text-white justify-between h-12 bg-pink-600 px-5 '>
      <p>welcome {user.name}</p>
      <button className='px-4 py-1 bg-pink-800 rounded-2xl hover:bg-pink-900' >Logout</button>
    </div>
  )
}
