import React from 'react';
import Header from './Header';

// --- Reusable Component for a Single Question Option ---
const SolutionOption = ({ id, text, isCorrect, isUserAnswer }) => {
  let bgColor = 'bg-white hover:bg-gray-50';
  let borderColor = 'border-gray-200';
  let textColor = 'text-gray-800';
  let icon = null;

  if (isCorrect) {
    // Correct Answer (Green)
    bgColor = 'bg-green-50';
    borderColor = 'border-green-300';
    icon = (
      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    );
  } else if (isUserAnswer) {
    // Incorrect User Answer (Red)
    bgColor = 'bg-red-50';
    borderColor = 'border-red-300';
    icon = (
      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    );
  }

  return (
    <div
      className={`flex justify-between items-center p-4 border ${borderColor} rounded-md text-md font-medium ${bgColor} ${textColor} transition duration-150`}
    >
      <div className="flex items-center">
        <span className="w-6 text-center text-sm font-bold text-gray-600 mr-2">{id}.</span>
        <span>{text}</span>
      </div>
      {icon}
    </div>
  );
};

// --- Reusable Component for a Single Reviewed Question ---
const QuestionReviewCard = ({ questionNumber, subject, marks, question, options, userAnswer, correctAnswer, isCorrect }) => {
  // Determine card header style
  const headerIcon = isCorrect ? (
    <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
  ) : (
    <svg className="w-6 h-6 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
  );

  const yourAnswerText = userAnswer === correctAnswer 
    ? <span className="text-green-600 font-semibold">Your answer: {userAnswer}</span>
    : <span className="text-red-600 font-semibold">Your answer: {userAnswer}</span>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-6">
      
      {/* Header Row */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          {headerIcon}
          {questionNumber}
        </h3>
        <div className="flex items-center space-x-3">
          <span className="bg-blue-50 text-blue-600 text-sm font-medium px-3 py-1 rounded-full">{subject}</span>
          <span className="bg-orange-100 text-orange-700 text-sm font-medium px-3 py-1 rounded-full">{marks} marks</span>
        </div>
      </div>

      {/* Question Text */}
      <p className="text-lg text-gray-800 mb-5 leading-relaxed">{question}</p>

      {/* Options */}
      <div className="space-y-3 mb-4">
        {options.map((option) => (
          <SolutionOption
            key={option.id}
            id={option.id}
            text={option.text}
            isCorrect={option.id === correctAnswer}
            isUserAnswer={option.id === userAnswer && option.id !== correctAnswer} // Only highlight incorrect user answer
          />
        ))}
      </div>

      {/* Footer / Feedback */}
      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
        <div className="text-sm text-gray-600">
          {yourAnswerText} | Correct answer: <span className="font-semibold">{correctAnswer}</span>
        </div>
        <button className="flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium transition duration-150">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Show Explanation
        </button>
      </div>
    </div>
  );
};

// --- Main Component ---
const ReviewSolutionsPage = () => {
    
  const reviewData = [
    {
      id: 1,
      questionNumber: 'Question 1',
      subject: 'Physics',
      marks: 4,
      question: 'Which organelle is known as the powerhouse of the cell?',
      options: [
        { id: 'A', text: 'Nucleus' },
        { id: 'B', text: 'Mitochondria' },
        { id: 'C', text: 'Ribosome' },
        { id: 'D', text: 'Golgi apparatus' },
      ],
      userAnswer: 'B',
      correctAnswer: 'B',
      isCorrect: true,
    },
    {
      id: 2,
      questionNumber: 'Question 2',
      subject: 'Physics',
      marks: 4,
      question: 'What is the function of ribosomes?',
      options: [
        { id: 'A', text: 'DNA replication' },
        { id: 'B', text: 'Protein synthesis' },
        { id: 'C', text: 'Lipid synthesis' },
        { id: 'D', text: 'ATP production' },
      ],
      userAnswer: 'B',
      correctAnswer: 'B',
      isCorrect: true,
    },
    {
      id: 3,
      questionNumber: 'Question 3',
      subject: 'Physics',
      marks: 4,
      question: 'Which process occurs in the chloroplasts?',
      options: [
        { id: 'A', text: 'Respiration' },
        { id: 'B', text: 'Photosynthesis' },
        { id: 'C', text: 'Fermentation' },
        { id: 'D', text: 'Glycolysis' },
      ],
      userAnswer: 'A', // Incorrect answer chosen by user
      correctAnswer: 'B',
      isCorrect: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Container and Header */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Physics Model Exam</h1>
            <p className="text-md text-gray-500">Completed on 1/15/2024</p>
          </div>
          <button className="flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2 px-4 border border-gray-300 rounded-md transition duration-150 ease-in-out">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download Report
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 mb-6">
          <button className="flex items-center px-4 py-3 text-gray-500 font-medium hover:text-gray-700 transition duration-150">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 4h4m1-16H9m11 0h-4"></path></svg>
            Results & Analysis
          </button>
          <button className="flex items-center px-4 py-3 text-blue-600 font-semibold border-b-2 border-blue-600">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            Review Solutions
          </button>
        </div>
        
        {/* Solutions Header */}
        <div className="flex justify-between items-center mb-5 border-b border-gray-200 pb-3">
            <h2 className="text-xl font-semibold text-gray-800">Review Solutions</h2>
            <span className="text-md text-gray-600">3 Questions</span>
        </div>

        {/* Question Review Cards */}
        {reviewData.map((data) => (
          <QuestionReviewCard
            key={data.id}
            questionNumber={data.questionNumber}
            subject={data.subject}
            marks={data.marks}
            question={data.question}
            options={data.options}
            userAnswer={data.userAnswer}
            correctAnswer={data.correctAnswer}
            isCorrect={data.isCorrect}
          />
        ))}

      </div>
    </div>
  );
};

export default ReviewSolutionsPage;