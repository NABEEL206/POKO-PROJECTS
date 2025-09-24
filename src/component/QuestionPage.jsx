import React, { useState } from 'react';

const QuestionPage = () => {
  const [selectedOption, setSelectedOption] = useState('B'); // State to manage selected answer

  const options = [
    { id: 'A', text: 'Nucleus' },
    { id: 'B', text: 'Mitochondria' },
    { id: 'C', text: 'Ribosome' },
    { id: 'D', text: 'Endoplasmic Reticulum' },
  ];

  const questionNumbers = [1, 2, 3]; // Example for question navigation

  // Determine button state based on question number for demonstration
  const getQuestionButtonClass = (qNum) => {
    if (qNum === 1) return 'bg-blue-600 text-white'; // Current question
    // You'd typically use state here to track answered, flagged, skipped etc.
    // For this static design, we'll just have 1 as active.
    return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Header */}
      <div className="bg-white shadow-sm py-4 px-6 flex items-center justify-between border-b border-gray-100">
        <div className="flex flex-col">
          <h1 className="text-lg font-semibold text-gray-800">Plus Two Bio science - Complete Course</h1>
          <p className="text-sm text-gray-500">Question 1 of 3</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-gray-700 text-sm">
            <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            01:29:04
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-md transition duration-150 ease-in-out">
            Submit Test
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2 mt-0">
        <div className="bg-orange-500 h-2 w-[33.33%]"></div> {/* Example: 1/3rd progress */}
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Question and Options */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-semibold text-gray-800">Question 1</h2>
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-600">Physics</span>
              <button className="text-gray-400 hover:text-gray-600 transition duration-150 ease-in-out">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"></path></svg> {/* Flag icon */}
              </button>
            </div>
          </div>

          <p className="text-lg text-gray-800 mb-6 leading-relaxed">
            Which of the following is the powerhouse of the cell?
          </p>

          {/* Options */}
          <div className="space-y-4">
            {options.map((option) => (
              <label
                key={option.id}
                className={`
                  flex items-center p-4 border rounded-md cursor-pointer transition duration-150 ease-in-out
                  ${selectedOption === option.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                  }
                `}
                onClick={() => setSelectedOption(option.id)}
              >
                <div
                  className={`
                    w-8 h-8 flex items-center justify-center rounded-full border text-sm font-medium
                    ${selectedOption === option.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300'
                    }
                  `}
                >
                  {option.id}
                </div>
                <span className="ml-4 text-gray-800 text-md">{option.text}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Right Column: Question Navigation */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Question Navigation</h3>
          
          <div className="grid grid-cols-4 gap-3 mb-6">
            {questionNumbers.map((qNum) => (
              <button
                key={qNum}
                className={`
                  w-10 h-10 flex items-center justify-center rounded-md text-sm font-medium
                  ${getQuestionButtonClass(qNum)}
                  transition duration-150 ease-in-out
                `}
              >
                {qNum}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="space-y-2 mb-8 text-sm">
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-sm bg-green-500 mr-2"></span>
              <span>Answered (0)</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-sm bg-yellow-400 mr-2"></span>
              <span>Flagged (0)</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-sm bg-red-500 mr-2"></span>
              <span>Skipped</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 rounded-sm bg-gray-300 mr-2"></span>
              <span>Not Visited</span>
            </div>
          </div>

          <button className="w-full bg-red-500 hover:bg-red-600 text-white text-base font-medium py-3 px-4 rounded-md transition duration-150 ease-in-out">
            Submit Test
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white shadow-inner py-4 px-6 mt-8 flex justify-between items-center border-t border-gray-100">
        <button className="flex items-center text-gray-600 hover:text-gray-800 transition duration-150 ease-in-out px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-50">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          Previous
        </button>
        <div className="flex space-x-4">
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-50 transition duration-150 ease-in-out">
            Clear Response
          </button>
          <button className="text-gray-700 hover:text-gray-900 text-sm font-medium px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-50 transition duration-150 ease-in-out">
            Save & Next
          </button>
        </div>
        <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white text-md font-medium py-2 px-5 rounded-md transition duration-150 ease-in-out">
          Next
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </div>
  );
};

export default QuestionPage;