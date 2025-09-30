import React, { useState } from 'react';

interface SelectionsScreenProps {
  onNext: () => void;
  setUserInfo: any;
  userInfo: any;
}

export const SelectionsScreen: React.FC<SelectionsScreenProps> = ({ onNext, setUserInfo, userInfo }) => {
  const [doctor, setDoctor] = useState('');
  const [clinic, setClinic] = useState('');
  const [confirmMethod, setConfirmMethod] = useState<string[]>([]);

  const handleMethodToggle = (method: string) => {
    if (confirmMethod.includes(method)) {
      setConfirmMethod(confirmMethod.filter(m => m !== method));
    } else {
      setConfirmMethod([...confirmMethod, method]);
    }
  };

  return (
    <div className="p-8 border-t-4 border-gray-100">
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900">Please Complete Your Selections</h2>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Step 1</h3>
        <label className="block text-sm text-gray-700 mb-2">Choose your preferred doctor:</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">Select a doctor</option>
          <option value="dr-rumbyrt">Dr. Jeffrey Rumbyrt</option>
          <option value="dr-smith">Dr. Sarah Smith</option>
          <option value="dr-jones">Dr. Michael Jones</option>
        </select>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Step 2</h3>
        <label className="block text-sm text-gray-700 mb-2">Choose your preferred clinic:</label>
        <select
          value={clinic}
          onChange={(e) => setClinic(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">Select a clinic</option>
          <option value="downtown">Downtown Medical Center</option>
          <option value="westside">Westside Clinic</option>
          <option value="eastside">Eastside Health</option>
        </select>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Step 3</h3>
        <label className="block text-sm text-gray-700 mb-3">How would you like to receive appointment confirmations?</label>
        <div className="space-y-3">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmMethod.includes('email')}
              onChange={() => handleMethodToggle('email')}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-gray-700">Email</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmMethod.includes('sms')}
              onChange={() => handleMethodToggle('sms')}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-gray-700">SMS</span>
          </label>
        </div>
      </div>

      <div className="flex justify-center items-center pt-6 pb-6">
        <button
          onClick={onNext}
          disabled={!doctor || !clinic || confirmMethod.length === 0}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Confirm Selections
        </button>
      </div>
    </div>
  );
};
