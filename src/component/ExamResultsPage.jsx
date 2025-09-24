import React from 'react';
import Header from '../component/Header';

// --- Reusable Component for the Main Score Cards ---
const StatCard = ({ value, label, subLabel, valueColor = 'text-gray-900', subLabelColor = 'text-gray-500' }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex-1 min-w-[150px] text-center">
      <div className={`text-4xl font-bold ${valueColor} mb-1`}>{value}</div>
      <div className={`text-sm ${subLabelColor} mb-2`}>{label}</div>
      {subLabel && (
        <div className="text-xs text-gray-400">{subLabel}</div>
      )}
    </div>
  );
};

// --- Reusable Component for Progress Bars ---
const SubjectProgress = ({ subject, score, total, percentage, isLast = false }) => {
  const percentValue = parseFloat(percentage.replace('%', ''));
  const barColor = percentValue >= 75 ? 'bg-blue-600' : 'bg-orange-500';

  return (
    <div className={`mb-4 ${isLast ? 'mb-0' : 'mb-4'}`}>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{subject}</span>
        <span className="text-sm text-gray-600">{score}/{total} ({percentage})</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className={`${barColor} h-2.5 rounded-full`} 
          style={{ width: `${percentValue}%` }}
        ></div>
      </div>
    </div>
  );
};

// --- Main Component ---
const ExamResultsPage = () => {
  const subjectData = [
    { subject: 'Cell Biology', score: 7, total: 8, percentage: '87.5%' },
    { subject: 'Genetics', score: 8, total: 10, percentage: '80%' },
    { subject: 'Ecology', score: 5, total: 7, percentage: '71.4%' },
    { subject: 'Plant Physiology', score: 9, total: 12, percentage: '75%' },
    { subject: 'Human Physiology', score: 6, total: 8, percentage: '75%' },
  ];

  return (
    
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Header and Title */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Physics Model Exam</h1>
            <p className="text-md text-gray-500">Completed on 1/15/2025</p>
          </div>
          <button className="flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2 px-4 border border-gray-300 rounded-md transition duration-150 ease-in-out">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download Report
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 mb-6">
          <button className="flex items-center px-4 py-3 text-blue-600 font-semibold border-b-2 border-blue-600">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 4h4m1-16H9m11 0h-4"></path></svg>
            Results & Analysis
          </button>
          <button className="flex items-center px-4 py-3 text-gray-500 font-medium hover:text-gray-700 transition duration-150">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            Review Solutions
          </button>
        </div>

        {/* --- Main Grid Layout --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left/Main Column: Score and Analysis */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 4 Main Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatCard value="4 out of 5" label="Total Score" subLabel="Total Score" valueColor="text-green-600" />
              
              <StatCard 
                value="80%" 
                label="Percentage" 
                subLabel={<span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-semibold">Excellent</span>} 
                valueColor="text-blue-600" 
                subLabelColor="text-gray-700" 
              />
              
              <StatCard value="#234" label="Your Rank" subLabel="out of 1250" valueColor="text-purple-600" />
              
              <StatCard value="52m" label="Time Taken" subLabel="out of 60m" valueColor="text-orange-500" />
            </div>

            {/* Question Analysis Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center space-x-2 mb-6">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m13-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <h3 className="text-xl font-semibold text-gray-800">Question Analysis</h3>
              </div>

              <div className="flex justify-around mb-8 text-center">
                <div className="flex flex-col items-center">
                  <div className="text-3xl font-bold text-green-600">4</div>
                  <div className="text-sm text-gray-600 flex items-center">
                    <span className="text-2xl mr-1">✅</span>Correct
                  </div>
                </div>
                <div className="w-px h-12 bg-gray-200"></div> {/* Separator */}
                <div className="flex flex-col items-center">
                  <div className="text-3xl font-bold text-red-600">7</div>
                  <div className="text-sm text-gray-600 flex items-center">
                    <span className="text-2xl mr-1">❌</span>Incorrect
                  </div>
                </div>
                <div className="w-px h-12 bg-gray-200"></div> {/* Separator */}
                <div className="flex flex-col items-center">
                  <div className="text-3xl font-bold text-gray-500">3</div>
                  <div className="text-sm text-gray-600 flex items-center">
                    <svg className="w-5 h-5 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Skipped
                  </div>
                </div>
              </div>

              {/* Subject Progress Bars */}
              <div>
                {subjectData.map((data, index) => (
                  <SubjectProgress
                    key={data.subject}
                    subject={data.subject}
                    score={data.score}
                    total={data.total}
                    percentage={data.percentage}
                    isLast={index === subjectData.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Actions and Comparison */}
          <div className="space-y-6">
            
            {/* Quick Actions Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full text-gray-700 hover:bg-gray-50 border border-gray-200 py-2.5 rounded-md font-medium transition duration-150">
                  Review Solutions
                </button>
                <button className="w-full text-gray-700 hover:bg-gray-50 border border-gray-200 py-2.5 rounded-md font-medium transition duration-150">
                  Take Similar Test
                </button>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-md font-medium transition duration-150">
                  Back to Tests
                </button>
              </div>
            </div>

            {/* Performance Comparison Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Performance Comparison</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between pb-2 border-b border-gray-100">
                  <span className="text-gray-600">Your Score</span>
                  <span className="font-semibold text-gray-900">80%</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-gray-100">
                  <span className="text-gray-600">Average Score</span>
                  <span className="font-semibold text-gray-900">65.4%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Top Score</span>
                  <span className="font-semibold text-gray-900">94.2%</span>
                </div>
              </div>
              
              <div className="mt-5 text-center p-3 bg-blue-50 text-blue-700 text-xs rounded-md">
                You scored better than <span className="font-bold">68%</span> of test takers!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamResultsPage;