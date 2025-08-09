import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-3xl w-full text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
          Welcome to Gessdemn Global Services
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          We help manage HR processes efficiently with a focus on accuracy and speed.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">
            Candidate Data Management
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Track and manage all your candidate details in one place —
            from personal information to professional experience, job role preferences, and more.
            Streamline your hiring process with our centralized and secure database system.
          </p>
        </div>

        <div className="mt-8">
          <Link to="/database" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
