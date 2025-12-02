// models/Trip.js
import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  budget: { type: String, required: true },
  cities: { type: String, required: true },
  days: { type: Number, required: true },
  interests: [{ type: String }],
  itinerary: { type: Object, required: true },
  food_recommendations: { type: Object, required: true },
  hotel_recommendations: { type: Object, required: true },
  packing_checklist: { type: Object, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Trip', tripSchema);