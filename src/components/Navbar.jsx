import React from 'react'
import { Link } from 'react-router-dom'
import Gessdemn from '../assets/gessdemn.png'

const Navbar = () => {
  return (
    <nav className="bg-blue-500 text-white p-4">
      <div className="flex items-center justify-between">
        {/* Left side: Logo + Title */}
        <div className="flex items-center space-x-2">
          <img src={Gessdemn} alt="gessdemn" className="w-16 h-12" />
          <span className="text-lg font-semibold">Gessdemn Global Services</span>
        </div>

        {/* Centered Links */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <Link to="/" className="mx-3 hover:underline">Home</Link>
          <Link to="/database" className="mx-3 hover:underline">Add Candidate Details</Link>
          <Link to="/clients" className="mx-3 hover:underline">Candidate List</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
