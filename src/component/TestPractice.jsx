import React from 'react';
import { FaBook, FaCheckCircle, FaChartBar, FaClock } from 'react-icons/fa';

const TestPractice = () => {
  return (
    <div className="bg-gray-100 p-10 font-sans">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-1">Test Practice</h1>
        <p className="text-gray-600 text-base">
          Practice with mock tests and improve your preparation
        </p>
      </div>

      {/* Summary Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
          <FaBook className="text-4xl text-blue-500 mr-4" />
          <div>
            <span className="text-2xl font-bold text-gray-800">25</span>
            <span className="block text-gray-500 text-sm">Tests Taken</span>
          </div>
        </div>
        {/* Card 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
          <FaCheckCircle className="text-4xl text-green-500 mr-4" />
          <div>
            <span className="text-2xl font-bold text-gray-800">850</span>
            <span className="block text-gray-500 text-sm">Questions Solved</span>
          </div>
        </div>
        {/* Card 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
          <FaChartBar className="text-4xl text-blue-500 mr-4" />
          <div>
            <span className="text-2xl font-bold text-gray-800">82%</span>
            <span className="block text-gray-500 text-sm">Average Score</span>
          </div>
        </div>
        {/* Card 4 */}
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
          <FaClock className="text-4xl text-orange-500 mr-4" />
          <div>
            <span className="text-2xl font-bold text-gray-800">45h</span>
            <span className="block text-gray-500 text-sm">Practice Time</span>
          </div>
        </div>
      </div>

      {/* Test Practice Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: NEET Mock Test */}
        <div className="bg-white p-8 rounded-lg shadow-md flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-2">NEET Mock Test 2024 - Biology</h3>
          <div className="flex items-center mb-4">
            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded mr-2">High</span>
            <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">180 Questions</span>
          </div>
          <div className="text-gray-700 text-sm space-y-2 mb-6">
            <p><span className="font-bold">Duration:</span> 3 hours</p>
            <p><span className="font-bold">Attempts:</span> 1250</p>
            <p><span className="font-bold">Rating:</span> 4.8 ⭐</p>
          </div>
          <button className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors mt-auto">
            Start Test
          </button>
        </div>
        
        {/* Card 2: JEE Main Physics */}
        <div className="bg-white p-8 rounded-lg shadow-md flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-2">JEE Main Physics Practice</h3>
          <div className="flex items-center mb-4">
            <span className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded mr-2">Medium</span>
            <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">90 Questions</span>
          </div>
          <div className="text-gray-700 text-sm space-y-2 mb-6">
            <p><span className="font-bold">Duration:</span> 3 hours</p>
            <p><span className="font-bold">Attempts:</span> 2100</p>
            <p><span className="font-bold">Rating:</span> 4.6 ⭐</p>
          </div>
          <button className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors mt-auto">
            Start Test
          </button>
        </div>

        {/* Card 3: Plus Two Bio science */}
        <div className="bg-white p-8 rounded-lg shadow-md flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Plus Two Bio science</h3>
          <div className="flex items-center mb-4">
            <span className="bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded mr-2">Medium</span>
            <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">50 Questions</span>
          </div>
          <div className="text-gray-700 text-sm space-y-2 mb-6">
            <p><span className="font-bold">Duration:</span> 2 hours</p>
            <p><span className="font-bold">Attempts:</span> 890</p>
            <p><span className="font-bold">Rating:</span> 4.7 ⭐</p>
          </div>
          <button className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors mt-auto">
            Start Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestPractice;