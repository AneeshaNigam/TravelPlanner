import { getWeather } from "../services/weatherService.js";
import { getAttractions } from "../services/attractionService.js";
import Itinerary from "../models/Itinerary.js";

export const createItinerary = async (req, res) => {
  try {
    const { destination, startDate, endDate, activities } = req.body;

    // Get city coordinates using OSM
    const osmCity = await axios.get(`https://nominatim.openstreetmap.org/search?city=${destination}&format=json&limit=1`, {
      headers: { 'User-Agent': 'TravelPlannerApp/1.0' }
    });
    if (!osmCity.data[0]) return res.status(404).json({ error: "City not found" });

    const { lat, lon } = osmCity.data[0];

    // Fetch weather
    const weather = await getWeather(lat, lon);

    // Fetch attractions
    const attractions = await getAttractions(destination);

    // Save itinerary
    const itinerary = new Itinerary({
      userId: req.user.id,
      destination,
      startDate,
      endDate,
      activities,
    });
    await itinerary.save();

    res.json({ itinerary, weather, attractions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
