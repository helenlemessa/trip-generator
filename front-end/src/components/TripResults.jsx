// src/components/TripResults.jsx
import React, { useState } from 'react';
import Itinerary from './Itinerary';
import FoodRecommendations from './FoodRecommendations';
import HotelRecommendations from './HotelRecommendations';
import PackingChecklist from './PackingChecklist';

const TripResults = ({ data, onReset }) => {
  const [activeTab, setActiveTab] = useState('itinerary');

  const tabs = [
    { id: 'itinerary', label: '📅 Itinerary', icon: '🗓️' },
    { id: 'food', label: '🍕 Food', icon: '🍽️' },
    { id: 'hotels', label: '🏨 Hotels', icon: '⭐' },
    { id: 'packing', label: '🎒 Packing', icon: '🧳' }
  ];

  return (
    <div className="max-w-6xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">
          Your Dream Trip is Ready! ✨
        </h2>
        <p className="text-gray-600">
          Here's your personalized {data.days}-day trip to {data.cities}
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-lg mb-6 overflow-hidden">
        <div className="flex overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-0 px-6 py-4 font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        {activeTab === 'itinerary' && <Itinerary data={data.itinerary} />}
        {activeTab === 'food' && <FoodRecommendations data={data.food_recommendations} />}
        {activeTab === 'hotels' && <HotelRecommendations data={data.hotel_recommendations} />}
        {activeTab === 'packing' && <PackingChecklist data={data.packing_checklist} />}
      </div>

      {/* Reset Button */}
      <div className="text-center mt-8">
        <button
          onClick={onReset}
          className="bg-gradient-to-r from-gray-500 to-gray-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-gray-600 hover:to-gray-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          🗺️ Plan Another Trip
        </button>
      </div>
    </div>
  );
};

export default TripResults;