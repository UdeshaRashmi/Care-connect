import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Unauthorized = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-block mb-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center space-x-2"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">!</span>
              </div>
            </motion.div>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Access Denied
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            You don't have permission to view this page.
          </p>
          
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition duration-200 shadow-lg hover:shadow-xl"
            >
              Go to Home
            </Link>
            
            <div className="mt-6">
              <p className="text-gray-600">
                If you believe this is an error, please{' '}
                <Link to="/contact" className="text-blue-600 hover:text-blue-500 font-medium">
                  contact support
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Unauthorized;