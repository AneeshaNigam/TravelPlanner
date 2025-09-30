// services/attractionService.js
import axios from "axios";

const GEOAPIFY_API_KEY = process.env.GEOAPIFY_API_KEY;

export const getAttractions = async (destination) => {
  try {
    const geoRes = await axios.get(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
        destination
      )}&apiKey=${GEOAPIFY_API_KEY}`
    );

    if (!geoRes.data.features.length) {
      return [];
    }

    const { lon, lat } = geoRes.data.features[0].properties;

    const placesRes = await axios.get(
      `https://api.geoapify.com/v2/places?categories=tourism.attraction&filter=circle:${lon},${lat},5000&limit=20&apiKey=${GEOAPIFY_API_KEY}`
    );

    return placesRes.data.features.map((place) => ({
      name: place.properties.name || "Unnamed",
      address: place.properties.formatted,
      lon: place.geometry.coordinates[0],
      lat: place.geometry.coordinates[1],
      category: place.properties.categories,
    }));
  } catch (err) {
    console.error("Geoapify error:", err.message);
    return [];
  }
};
