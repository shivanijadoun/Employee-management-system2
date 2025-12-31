import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  FaBuilding,
  FaCalendarAlt,
  FaCogs,
  FaMoneyBillWave,
  FaTachometerAlt,
  FaUsers
} from 'react-icons/fa'

const linkClasses = ({ isActive }) =>
  `flex items-center space-x-4 py-2.5 px-4 rounded
   ${isActive ? '  bg-pink-700' : 'hover:bg-gray-700'} `
  

export default function AdminSidebar() {
  return (
    <div className=" justify-center bg-gray-800 text-white h-screen fixed left-0 top-0 w-64 " >

      
      {/* Logo */}
      <div className="bg-pink-600 h-12 flex items-center justify-center">
        <h3 className="text-2xl font-semibold">Employee MS</h3>
      </div>

      {/* Links */}
      <div className="mt-4 space-y-1">
        <NavLink to="/admin-dashboard" className={linkClasses} end>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/employees" className={linkClasses}>
          <FaUsers />
          <span>Employees</span>
        </NavLink>

        <NavLink to="/admin-dashboard/departments" className={linkClasses}>
          <FaBuilding />
          <span>Departments</span>
        </NavLink>

        <NavLink to="/admin/leaves" className={linkClasses}>
          <FaCalendarAlt />
          <span>Leaves</span>
        </NavLink>

        <NavLink to="/admin/salary" className={linkClasses}>
          <FaMoneyBillWave />
          <span>Salary</span>
        </NavLink>

        <NavLink to="/admin/settings" className={linkClasses}>
          <FaCogs />
          <span>Settings</span>
        </NavLink>
      </div>
    </div>
  )
}
