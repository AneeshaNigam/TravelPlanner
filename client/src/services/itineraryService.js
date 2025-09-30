// client/src/services/itineraryService.js
import axios from "axios";

export const getMyItineraries = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get("http://localhost:5000/api/itinerary/my-itineraries", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
