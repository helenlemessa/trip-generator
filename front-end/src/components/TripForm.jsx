// src/components/TripForm.jsx
import React, { useState } from 'react';

const TripForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    budget: '',
    cities: '',
    days: '',
    interests: []
  });

  const interestsList = [
    { id: 'adventure', label: 'Adventure', icon: '🏔️' },
    { id: 'culture', label: 'Culture', icon: '🏛️' },
    { id: 'food', label: 'Food', icon: '🍕' },
    { id: 'shopping', label: 'Shopping', icon: '🛍️' },
    { id: 'nature', label: 'Nature', icon: '🌲' },
    { id: 'history', label: 'History', icon: '📜' },
    { id: 'beach', label: 'Beach', icon: '🏖️' },
    { id: 'nightlife', label: 'Nightlife', icon: '🌃' }
  ];

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.interests.length === 0) {
      alert('Please select at least one interest');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Budget Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              💰 Budget (per person)
            </label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData({...formData, budget: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            >
              <option value="">Select budget range</option>
              <option value="budget">Budget ($500 - $1,000)</option>
              <option value="moderate">Moderate ($1,000 - $3,000)</option>
              <option value="luxury">Luxury ($3,000+)</option>
            </select>
          </div>

          {/* Cities Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🌍 Cities to Visit
            </label>
            <input
              type="text"
              placeholder="e.g., Paris, Rome, Barcelona"
              value={formData.cities}
              onChange={(e) => setFormData({...formData, cities: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          {/* Days Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📅 Number of Days
            </label>
            <input
              type="number"
              min="1"
              max="30"
              placeholder="e.g., 7"
              value={formData.days}
              onChange={(e) => setFormData({...formData, days: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          {/* Interests Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              🎯 Your Interests
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {interestsList.map(interest => (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() => handleInterestToggle(interest.id)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center ${
                    formData.interests.includes(interest.id)
                      ? 'border-blue-500 bg-blue-50 text-blue-700 transform scale-105'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <span className="text-lg mb-1">{interest.icon}</span>
                  <span className="text-xs font-medium">{interest.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            ✨ Generate Dream Trip
          </button>
        </form>
      </div>
    </div>
  );
};

export default TripForm;