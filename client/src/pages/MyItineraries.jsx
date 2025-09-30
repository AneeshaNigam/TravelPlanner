import React, { useEffect, useState } from "react";
import { getMyItineraries } from "../services/itineraryService";

function MyItineraries() {
  const [itineraries, setItineraries] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      if (!token) return;
      const data = await getMyItineraries(token);
      setItineraries(data);
    };
    fetchData();
  }, [token]);

  return (
    <ul>
      {itineraries.map((it, i) => (
        <li key={i}>{it.name}</li>
      ))}
    </ul>
  );
}

export default MyItineraries;
