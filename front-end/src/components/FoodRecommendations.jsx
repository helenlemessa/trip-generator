// src/components/FoodRecommendations.jsx
import React from 'react';

const FoodRecommendations = ({ data }) => {
  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">🍕 Food & Dining</h3>
      
      {Object.entries(data.cities).map(([city, restaurants]) => (
        <div key={city} className="mb-8">
          <h4 className="text-xl font-semibold text-gray-700 mb-4 bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg">
            🏙️ {city}
          </h4>
          <div className="grid md:grid-cols-2 gap-6">
            {restaurants.map((restaurant, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex justify-between items-start mb-3">
                  <h5 className="text-lg font-semibold text-gray-800">{restaurant.name}</h5>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    {restaurant.price_range}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
                <p className="text-sm text-gray-500 mb-3">📍 {restaurant.address}</p>
                <p className="text-gray-700 mb-4">{restaurant.description}</p>
                <div>
                  <h6 className="font-semibold text-gray-800 mb-2">Must-Try Dishes:</h6>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.must_try.map((dish, dishIndex) => (
                      <span key={dishIndex} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FoodRecommendations;