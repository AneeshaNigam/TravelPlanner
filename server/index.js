import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import itineraryRoutes from "./routes/itinerary.js";  // ✅ correct import

dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true, // if you send cookies
}));

app.use("/api/auth", authRoutes);
app.use("/api/itinerary", itineraryRoutes); // ✅ now it works

app.get("/", (req, res) => res.send("Backend running"));

// DB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
