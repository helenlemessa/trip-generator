// src/services/api.js
const API_BASE_URL = 'http://localhost:3001/api';

export const generateTripPlan = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-trip`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Failed to generate trip plan');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Network error. Please try again.');
  }
};