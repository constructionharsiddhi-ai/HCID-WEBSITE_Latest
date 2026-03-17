
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen text-white text-center">
      <div className="bg-gray-900/40 backdrop-blur-md p-12 rounded-xl border border-gray-800 shadow-2xl">
        <h1 className="text-9xl font-black text-brand-gold">404</h1>
        <p className="text-2xl md:text-3xl font-semibold mt-4">Page Not Found</p>
        <p className="mt-4 text-gray-400">Sorry, the page you are looking for does not exist.</p>
        <Link to="/" className="mt-8 inline-block bg-brand-gold text-brand-dark font-bold py-3 px-8 rounded-md hover:bg-yellow-400 transition-colors duration-300">
          Go to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;