import React from 'react';

// --- Reusable Component for the Main Practice Options (Daily and Mock Test) ---
const PracticeCard = ({ title, description, icon, features, buttonText, buttonColor }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex-1 min-w-[300px]">
      <div className="flex items-center space-x-3 mb-4">
        {/* Placeholder for Icon (using a basic circle for shape) */}
        <div className={`text-xl ${buttonColor === 'blue' ? 'text-blue-600' : 'text-orange-500'}`}>
          {/* Replace with actual SVG icons if available, but for now, using a check/file icon representation */}
          {icon === 'check' ? '✅' : '📄'}
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-sm text-gray-500 mb-4">{description}</p>
      <ul className="space-y-1 text-sm text-gray-600 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-2">
            <span className="text-green-500 text-xs font-bold">•</span> {/* Custom bullet point */}
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-2 px-4 rounded-md text-white font-medium transition duration-150 ease-in-out ${
          buttonColor === 'blue'
            ? 'bg-blue-600 hover:bg-blue-700'
            : 'bg-orange-500 hover:bg-orange-600' // This is unused in the image but good for flexibility
        }`}
      >
        {buttonText}
      </button>
    </div>
  );
};

// --- Component for Previous Year Papers / Model Exam Subject Buttons ---
const SubjectButton = ({ subject, isPlaceholder = false }) => {
    return (
        <button
            className={`
                px-4 py-2 border rounded-md text-sm font-medium transition duration-150 ease-in-out
                ${isPlaceholder
                    ? 'bg-gray-50 text-gray-400 border-gray-200 cursor-default' // For disabled/placeholder look
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }
            `}
            disabled={isPlaceholder}
        >
            {subject}
        </button>
    );
};

// --- Component for Previous Year Papers Card ---
const PreviousYearsCard = () => {
  const subjects = [
    "Mathematics Previous Papers", "Botany Previous Papers", "Physics Previous Papers",
    "Zoology Previous Papers", "Chemistry Previous Papers", "English Previous Papers"
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex-1 min-w-[300px]">
      <div className="flex items-center space-x-3 mb-4">
        <span className="text-orange-500 text-xl">⏳</span> {/* Clock Icon */}
        <h3 className="text-xl font-semibold text-gray-800">Previous Year Papers</h3>
      </div>
      <p className="text-sm text-gray-500 mb-5">Solve previous year question papers</p>

      <label className="text-sm font-medium text-gray-700 block mb-2">Select Subject:</label>
      <div className="grid grid-cols-2 gap-3">
        {subjects.map((subject) => (
          <SubjectButton key={subject} subject={subject} />
        ))}
      </div>
    </div>
  );
};

// --- Component for Model Exam Card ---
const ModelExamCard = () => {
  const subjects = [
    "Mathematics Model Exam", "Botany Model Exam", "Physics Model Exam",
    "Zoology Model Exam", "Chemistry Model Exam", "English Model Exam"
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex-1 min-w-[300px]">
      <div className="flex items-center space-x-3 mb-4">
        <span className="text-blue-500 text-xl">📝</span> {/* Model Exam Icon */}
        <h3 className="text-xl font-semibold text-gray-800">Model Exam</h3>
      </div>
      <p className="text-sm text-gray-500 mb-5">Subject-wise model examinations</p>

      <label className="text-sm font-medium text-gray-700 block mb-2">Select Subject:</label>
      <div className="grid grid-cols-2 gap-3">
        {subjects.map((subject) => (
          <SubjectButton key={subject} subject={subject} />
        ))}
      </div>
    </div>
  );
};


// --- Main Component ---
const TestPracticePage = () => {
  return (
    // Max width and centering for a typical web app container
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      
      {/* Header Section */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Test Practice</h1>
          <p className="text-md text-gray-500">Practice with tests from your purchased courses</p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium py-1 px-3 border border-gray-300 rounded-md transition duration-150 ease-in-out">
          &larr; Back to Courses
        </button>
      </div>

      {/* Course Title */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Plus Two Bio science - Complete Course</h2>
        <p className="text-sm text-gray-500">Choose your practice type</p>
      </div>
      
      {/* Practice Cards Grid (Row 1) */}
      <div className="flex flex-wrap lg:flex-nowrap gap-6 mb-6">
        {/* Daily Practice Card */}
        <PracticeCard
          title="Daily Practice"
          description="Quick daily questions to keep you sharp"
          icon="check"
          features={[
            "Full syllabus coverage",
            "3 hour duration",
            "All subjects included",
            "Quick 10-15 questions daily"
          ]}
          buttonText="Start Daily Practice"
          buttonColor="blue"
        />

        {/* Full Syllabus Mock Test Card */}
        <PracticeCard
          title="Full Syllabus Mock Test"
          description="Complete mock test covering all topics"
          icon="file"
          features={[
            "Full syllabus coverage",
            "3 hour duration",
            "All subjects included"
          ]}
          buttonText="Start Mock Test"
          buttonColor="blue"
        />
      </div>

      {/* Practice Cards Grid (Row 2) */}
      <div className="flex flex-wrap lg:flex-nowrap gap-6">
        {/* Previous Year Papers Card */}
        <PreviousYearsCard />

        {/* Model Exam Card */}
        <ModelExamCard />
      </div>
    </div>
  );
};

export default TestPracticePage;