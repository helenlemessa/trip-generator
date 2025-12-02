// back-end/controllers/tripController.js - SIMPLE WORKING VERSION
import Trip from '../models/Trip.js';

export const generateTrip = async (req, res) => {
  try {
    const { budget, cities, days, interests } = req.body;

    console.log('🚀 Generating trip for:', { budget, cities, days, interests });

    // Input validation
    if (!budget || !cities || !days || !interests || interests.length === 0) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Please provide all required fields'
      });
    }

    // Generate realistic trip data (NO AI, NO APIs)
    const tripData = generateRealisticTripData(budget, cities, parseInt(days), interests);

    const completeTripData = {
      ...tripData,
      budget,
      cities,
      days: parseInt(days),
      interests,
      generatedAt: new Date().toISOString()
    };

    // Save to DB
    try {
      const newTrip = new Trip(completeTripData);
      await newTrip.save();
    } catch (dbError) {
      console.log('Database save skipped');
    }

    res.json(completeTripData);

  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ 
      error: 'Server error',
      message: 'Please try again'
    });
  }
};

// REALISTIC trip data generator (no AI needed)
function generateRealisticTripData(budget, cities, days, interests) {
  const cityArray = cities.split(',').map(city => city.trim());
  
  return {
    itinerary: generateItinerary(cityArray, days, interests, budget),
    food_recommendations: generateFoodRecommendations(cityArray, budget),
    hotel_recommendations: generateHotelRecommendations(cityArray, budget),
    packing_checklist: generatePackingChecklist(interests, days, budget)
  };
}

function generateItinerary(cities, days, interests, budget) {
  const summary = `Your ${days}-day ${budget} trip to ${cities.join(' and ')} focusing on ${interests.join(', ')}. Expertly crafted with local insights.`;

  const daysData = [];
  
  for (let i = 0; i < days; i++) {
    const currentCity = cities[i % cities.length];
    const area = getArea(i);
    
    daysData.push({
      day: i + 1,
      city: currentCity,
      theme: getDayTheme(interests, i),
      activities: [
        {
          time: 'Morning',
          activity: `${area} Exploration`,
          duration: '3 hours',
          cost: getCost(budget),
          description: `Discover ${currentCity}'s ${area} district with local markets and attractions`
        },
        {
          time: 'Afternoon',
          activity: `${interests[0]} Experience`,
          duration: '2 hours',
          cost: getCost(budget),
          description: `${interests[0]} activities in ${currentCity} tailored to ${budget} travelers`
        },
        {
          time: 'Evening',
          activity: 'Local Dining & Culture',
          duration: '2 hours',
          cost: getCost(budget, true),
          description: `Experience ${currentCity}'s evening atmosphere with authentic cuisine`
        }
      ]
    });
  }

  return { summary, days: daysData };
}

function getArea(dayIndex) {
  const areas = ['Historic', 'Cultural', 'Modern', 'Traditional', 'Central', 'Riverside', 'Market'];
  return areas[dayIndex % areas.length];
}

function getDayTheme(interests, dayIndex) {
  const themes = {
    culture: ['Cultural Immersion', 'Heritage Exploration', 'Arts Discovery'],
    food: ['Culinary Journey', 'Food Exploration', 'Tasting Adventure'],
    adventure: ['Outdoor Adventure', 'Active Exploration', 'Thrill Seeking'],
    history: ['Historical Journey', 'Ancient Discoveries', 'Time Travel'],
    nature: ['Natural Wonders', 'Outdoor Discovery', 'Scenic Beauty'],
    beach: ['Coastal Escape', 'Beach Paradise', 'Ocean Adventure'],
    shopping: ['Retail Therapy', 'Market Hunting', 'Shopping Discovery']
  };
  
  const interest = interests[dayIndex % interests.length];
  return themes[interest]?.[dayIndex % 3] || 'Local Discovery';
}

function getCost(budget, isEvening = false) {
  const costs = {
    budget: isEvening ? '$$' : '$',
    moderate: isEvening ? '$$$' : '$$',
    luxury: isEvening ? '$$$$' : '$$$'
  };
  return costs[budget] || '$$';
}

function generateFoodRecommendations(cities, budget) {
  const result = {};
  
  cities.forEach(city => {
    result[city] = [
      {
        name: `${city} Local Kitchen`,
        cuisine: 'Local & Traditional',
        price_range: getCost(budget),
        address: 'City Center Area',
        must_try: ['Local Specialty', 'Traditional Dish', 'Signature Drink'],
        description: `Authentic ${city} cuisine with friendly atmosphere. Popular with locals.`
      },
      {
        name: `${city} Modern Eatery`,
        cuisine: 'Fusion & Contemporary',
        price_range: getCost(budget, true),
        address: 'Trendy District',
        must_try: ['Chef Special', 'Seasonal Menu', 'Local Ingredients Dish'],
        description: `Creative dishes blending traditional flavors with modern techniques.`
      }
    ];
  });

  return { cities: result };
}

function generateHotelRecommendations(cities, budget) {
  const result = {};
  
  cities.forEach(city => {
    result[city] = [
      {
        name: `${city} Comfort Inn`,
        price_range: getCost(budget),
        rating: getRating(budget),
        location: 'Central Location',
        amenities: getAmenities(budget),
        description: `Well-located ${budget} accommodation in ${city} with good access to attractions.`,
        proximity: 'Walking distance to main attractions and transport'
      }
    ];
  });

  return { cities: result };
}

function getRating(budget) {
  const ratings = {
    budget: '4.0/5',
    moderate: '4.3/5',
    luxury: '4.7/5'
  };
  return ratings[budget] || '4.2/5';
}

function getAmenities(budget) {
  const base = ['Free WiFi', 'Air Conditioning', '24/7 Front Desk'];
  const extras = {
    budget: ['Breakfast Included'],
    moderate: ['Swimming Pool', 'Fitness Center', 'Restaurant'],
    luxury: ['Spa', 'Concierge', 'Room Service', 'Luxury Toiletries']
  };
  return [...base, ...(extras[budget] || [])];
}

function generatePackingChecklist(interests, days, budget) {
  const categories = {
    'Clothing': [
      'Comfortable walking shoes',
      'Weather-appropriate outfits',
      'Evening wear',
      'Light jacket/sweater',
      ...(interests.includes('beach') ? ['Swimwear', 'Beach cover-up'] : []),
      ...(interests.includes('adventure') ? ['Outdoor gear', 'Hiking shoes'] : [])
    ],
    'Electronics': [
      'Phone & charger',
      'Power adapter',
      'Camera',
      'Portable charger'
    ],
    'Documents': [
      'Passport/ID',
      'Travel insurance',
      'Booking confirmations',
      'Emergency contacts'
    ],
    'Toiletries': [
      'Personal toiletries',
      'Sunscreen',
      'Medications',
      'First-aid kit'
    ],
    'Essentials': [
      'Day backpack',
      'Water bottle',
      'Travel guide/map',
      'Snacks'
    ]
  };

  return {
    categories,
    special_notes: `Pack for ${days} days focusing on ${interests.join(', ')}. ${budget === 'luxury' ? 'Include formal wear for fine dining.' : 'Pack versatile items that can be mixed and matched.'}`
  };
}

export const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 }).limit(10);
    res.json(trips);
  } catch (error) {
    res.json([]);
  }
};

export const getTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }
    res.json(trip);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trip' });
  }
};