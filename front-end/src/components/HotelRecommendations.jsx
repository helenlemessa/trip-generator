// src/components/HotelRecommendations.jsx
import React, { useState } from 'react';

const HotelRecommendations = ({ data }) => {
  const [selectedHotel, setSelectedHotel] = useState(null);

  const getPriceRangeColor = (priceRange) => {
    switch (priceRange) {
      case '$': return 'bg-green-100 text-green-800';
      case '$$': return 'bg-yellow-100 text-yellow-800';
      case '$$$': return 'bg-orange-100 text-orange-800';
      case '$$$$': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRatingColor = (rating) => {
    const numericRating = parseFloat(rating);
    if (numericRating >= 4.5) return 'bg-green-500';
    if (numericRating >= 4.0) return 'bg-blue-500';
    if (numericRating >= 3.5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">🏨 Hotel Recommendations</h3>
      
      {Object.entries(data.cities).map(([city, hotels]) => (
        <div key={city} className="mb-8">
          <h4 className="text-xl font-semibold text-gray-700 mb-4 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            🏙️ {city}
          </h4>
          <div className="grid gap-6">
            {hotels.map((hotel, index) => (
              <div 
                key={index}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200 bg-white"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  {/* Hotel Info */}
                  <div className="flex-grow">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                      <div>
                        <h5 className="text-xl font-semibold text-gray-800 mb-1">{hotel.name}</h5>
                        <p className="text-gray-600 mb-2">{hotel.location}</p>
                      </div>
                      <div className="flex items-center space-x-3 mb-3 sm:mb-0">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriceRangeColor(hotel.price_range)}`}>
                          {hotel.price_range}
                        </span>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 rounded text-white text-sm font-medium ${getRatingColor(hotel.rating)}`}>
                            ⭐ {hotel.rating}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">{hotel.description}</p>

                    {/* Proximity */}
                    {hotel.proximity && (
                      <div className="flex items-center text-sm text-gray-600 mb-4">
                        <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {hotel.proximity}
                      </div>
                    )}

                    {/* Amenities */}
                    <div>
                      <h6 className="font-semibold text-gray-800 mb-2">🏊 Amenities:</h6>
                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities.map((amenity, amenityIndex) => (
                          <span 
                            key={amenityIndex}
                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 flex-shrink-0">
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm font-medium">
                      View Details
                    </button>
                    <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm font-medium">
                      Check Availability
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Booking Tips */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6 mt-8">
        <h4 className="text-lg font-semibold text-purple-800 mb-3">💡 Booking Tips</h4>
        <ul className="text-purple-700 space-y-2 text-sm">
          <li>• Book at least 2-3 months in advance for better prices</li>
          <li>• Check cancellation policies before booking</li>
          <li>• Look for packages that include breakfast or airport transfer</li>
          <li>• Read recent reviews focusing on cleanliness and service</li>
        </ul>
      </div>
    </div>
  );
};

export default HotelRecommendations;