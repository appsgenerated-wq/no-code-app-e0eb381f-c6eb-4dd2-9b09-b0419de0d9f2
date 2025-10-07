import React from 'react';
import config from '../constants.js';
import { RocketLaunchIcon, CubeTransparentIcon } from '@heroicons/react/24/outline';

const LandingPage = ({ onLogin }) => {
  return (
    <div className="relative min-h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1570183134546-2a2b97a47683?q=80&w=2940&auto=format&fit=crop" alt="Mars background" className="w-full h-full object-cover opacity-20"/>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-screen text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="block">Welcome to</span>
          <span className="block text-orange-400">Martian Harvest</span>
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-xl text-gray-300 sm:max-w-3xl">
          Your premier marketplace for bio-engineered livestock and sustainable food on the Red Planet. Join the Newton colony's finest.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={() => onLogin('colonist@manifest.build', 'password')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-orange-400 hover:bg-orange-500 transition-colors transform hover:scale-105"
          >
            <RocketLaunchIcon className="-ml-1 mr-3 h-5 w-5"/>
            Login as Colonist (Demo)
          </button>
          <a 
            href={`${config.BACKEND_URL}/admin`} 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            <CubeTransparentIcon className="-ml-1 mr-3 h-5 w-5"/>
            Admin Panel
          </a>
        </div>
        <p className="mt-4 text-sm text-gray-500">Admin: admin@manifest.build / admin</p>

      </div>
    </div>
  );
};

export default LandingPage;
