// client/src/services/attractionService.js
import axios from "axios";

export const getAttractions = async (destination) => {
  const token = localStorage.getItem("token");
  const res = await axios.get(
    `http://localhost:5000/api/itinerary/attractions?destination=${destination}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
