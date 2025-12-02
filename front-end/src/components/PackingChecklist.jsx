// src/components/PackingChecklist.jsx
import React, { useState } from 'react';

const PackingChecklist = ({ data }) => {
  const [checkedItems, setCheckedItems] = useState({});

  const handleCheckboxChange = (category, item) => {
    const key = `${category}-${item}`;
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getProgress = () => {
    const totalItems = Object.values(data.categories).flat().length;
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    return totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;
  };

  const progress = getProgress();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">🎒 Packing Checklist</h3>
        <div className="text-right">
          <div className="text-sm text-gray-600 mb-1">
            {Math.round(progress)}% packed
          </div>
          <div className="w-32 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Special Notes */}
      {data.special_notes && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <span className="text-yellow-600 text-lg mr-2">💡</span>
            <p className="text-yellow-800 text-sm">{data.special_notes}</p>
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(data.categories).map(([category, items]) => (
          <div key={category} className="border border-gray-200 rounded-xl p-6 bg-white">
            <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
                {getCategoryIcon(category)}
              </span>
              {category}
            </h4>
            <div className="space-y-3">
              {items.map((item, index) => {
                const key = `${category}-${item}`;
                const isChecked = checkedItems[key] || false;
                
                return (
                  <label 
                    key={index}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      isChecked 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCheckboxChange(category, item)}
                      className="hidden"
                    />
                    <div className={`w-5 h-5 border-2 rounded flex-shrink-0 mr-3 flex items-center justify-center transition-all duration-200 ${
                      isChecked 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-gray-300'
                    }`}>
                      {isChecked && (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`flex-grow ${isChecked ? 'text-gray-500 line-through' : 'text-gray-700'}`}>
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex space-x-4 pt-4">
        <button
          onClick={() => {
            const allItems = {};
            Object.entries(data.categories).forEach(([category, items]) => {
              items.forEach(item => {
                allItems[`${category}-${item}`] = true;
              });
            });
            setCheckedItems(allItems);
          }}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200"
        >
          Check All
        </button>
        <button
          onClick={() => setCheckedItems({})}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
        >
          Uncheck All
        </button>
      </div>
    </div>
  );
};

// Helper function to get icons for categories
const getCategoryIcon = (category) => {
  const icons = {
    'Clothing': '👕',
    'Electronics': '📱',
    'Documents': '📄',
    'Toiletries': '🧴',
    'Miscellaneous': '🎒',
    'Medications': '💊',
    'Entertainment': '🎮',
    'Travel Gear': '🧳'
  };
  return icons[category] || '📦';
};

export default PackingChecklist;