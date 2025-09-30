import mongoose from "mongoose";

const itinerarySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  destination: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  activities: [
    {
      name: String,
      description: String,
      date: Date
    }
  ],
}, { timestamps: true });

export default mongoose.model("Itinerary", itinerarySchema);
