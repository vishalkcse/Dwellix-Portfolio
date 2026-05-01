import mongoose from "mongoose";

// CONCEPT: Mongoose Schema (Defining what our data looks like)
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png" }
});

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  type: { type: String, default: "Apartment" },
  description: { type: String },
  image: { type: String, required: true },
  userEmail: { type: String, required: true }, // Simple way to link to user
});

export const User = mongoose.model("User", userSchema);
export const Property = mongoose.model("Property", propertySchema);
