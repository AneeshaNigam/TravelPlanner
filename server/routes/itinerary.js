// server/routes/itinerary.js
import express from "express";
import Itinerary from "../models/Itinerary.js";
import authMiddleware from "../middleware/auth.js";
import { getAttractions } from "../services/attractionService.js";

const router = express.Router();

// Get all itineraries of logged-in user
router.get("/my-itineraries", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const itineraries = await Itinerary.find({ user: userId });
    res.json(itineraries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get attractions for a destination
router.get("/attractions", authMiddleware, async (req, res) => {
  try {
    const { destination } = req.query;
    if (!destination) return res.status(400).json({ error: "Destination is required" });

    const attractions = await getAttractions(destination);
    res.json(attractions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;
