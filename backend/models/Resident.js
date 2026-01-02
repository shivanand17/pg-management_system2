const mongoose = require("mongoose");

const ResidentSchema = new mongoose.Schema({
  name: String,
  email: String,
  room: String,
  floor: String,
  joinDate: Date,
  moveOutDate: Date
});

module.exports = mongoose.model("Resident", ResidentSchema);
