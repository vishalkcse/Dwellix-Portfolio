import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import { User, Property } from "./models.js";

dotenv.config();
const app = express();

app.use(cors());
// Set limit high for property photos (Base64 strings get very long)
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// DB Connection
mongoose.connect(process.env.MONGO || "mongodb://localhost:27017/dwellix")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ DB Error:", err));

// --- AUTH ROUTES ---

// Create new user
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { username, userName, email, password } = req.body;
    const finalUsername = username || userName;
    
    // Salt and hash password before saving
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    const newUser = new User({ 
      username: finalUsername, 
      email: email, 
      password: hashedPassword 
    });
    
    await newUser.save();
    res.status(201).json({ message: "User created successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error: " + error.message });
  }
});

// Login check
app.post("/api/auth/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found!" });

    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Wrong password!" });

    // Generate login token
    const token = jwt.sign({ id: user._id }, "my_simple_secret_key");
    
    res.status(200).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      token: token
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
});

// --- USER & LISTING ROUTES ---

app.post("/api/user/update/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.status(200).json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      avatar: updatedUser.avatar
    });
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
});

app.get("/api/listing/get", async (req, res) => {
  try {
    const listings = await Property.find();
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: "Fetch failed" });
  }
});

app.post("/api/listing/create", async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (error) {
    res.status(500).json({ message: "Failed to add property" });
  }
});

app.get("/api/listing/user/:email", async (req, res) => {
  try {
    const listings = await Property.find({ userEmail: req.params.email });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: "Fetch failed" });
  }
});

app.delete("/api/listing/delete/:id", async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted!" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Running on port ${PORT}`));
