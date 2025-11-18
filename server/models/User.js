import mongoose from "mongoose";

const userSchma = mongoose.Schema({
  _id: {type: String, requried: true},
  username: {type: String, requried: true},
  email: {type: String, requried: true},
  image: {type: String, requried: true},
  role: {type: String, enum: ["user", "hotelOwner"], default: "user"},
    recentSearchCities: {type: String, requried: true},
}, {timestamp: true});

const User = mongoose.model("User", userSchma);

export default User;