// src/components/Itinerary.jsx
import React, { useState } from 'react';

const Itinerary = ({ data }) => {
  const [expandedDay, setExpandedDay] = useState(0);

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">🗓️ Trip Itinerary</h3>
      <p className="text-gray-600 mb-8 bg-blue-50 p-4 rounded-lg border border-blue-200">
        {data.summary}
      </p>
      
      <div className="space-y-4">
        {data.days.map((day, index) => (
          <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpandedDay(expandedDay === index ? null : index)}
              className="w-full p-6 bg-gradient-to-r from-gray-50 to-blue-50 text-left flex justify-between items-center hover:from-blue-50 hover:to-purple-50 transition-all duration-200"
            >
              <div>
                <h4 className="text-xl font-semibold text-gray-800">Day {day.day}</h4>
                <p className="text-gray-600">{day.city}</p>
              </div>
              <svg 
                className={`w-6 h-6 text-gray-500 transform transition-transform duration-200 ${
                  expandedDay === index ? 'rotate-180' : ''
                }`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {expandedDay === index && (
              <div className="p-6 bg-white animate-slide-up">
                <div className="space-y-4">
                  {day.activities.map((activity, activityIndex) => (
                    <div key={activityIndex} className="flex space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex-shrink-0 w-20">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {activity.time}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <h5 className="font-semibold text-gray-800 mb-1">{activity.activity}</h5>
                        <p className="text-gray-600 text-sm mb-2">{activity.description}</p>
                        <div className="flex space-x-4 text-sm text-gray-500">
                          <span>⏱️ {activity.duration}</span>
                          <span>💰 {activity.cost}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Itinerary;