import React, { useState } from 'react';

interface RatingScreenProps {
  userInfo: any;
  setUserInfo: any;
}

export const RatingScreen: React.FC<RatingScreenProps> = ({ userInfo, setUserInfo }) => {
  const [rating, setRating] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    setUserInfo({ ...userInfo, rating, feedback });
    alert('Thank you for your feedback!');
  };

  return (
    <div className="p-8 border-t-4 border-gray-100 min-h-[600px]">
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900">Rate Your Scheduling Experience</h2>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-gray-900 mb-4">How happy are you with your selected appointment?</p>
        <p className="text-sm text-gray-700 mb-4">Select your rating</p>
        
        <div className="flex flex-wrap gap-4">
          {['Content', 'Happy', 'Very Happy', 'Extremely Happy'].map((option) => (
            <label key={option} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={option}
                checked={rating === option}
                onChange={(e) => setRating(e.target.value)}
                className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="text-gray-900">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm text-gray-700 mb-2">Any thoughts to share?(optional)</label>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder=""
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
        />
      </div>

      <div className="flex justify-center pb-6">
        <button
          onClick={handleSubmit}
          disabled={!rating}
          className="px-12 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed text-lg font-medium"
        >
          Submit rating
        </button>
      </div>
    </div>
  );
};
