const mongoose = require("mongoose");

const IssueSchema = new mongoose.Schema({
  residentName: String,
  issue: String,
  status: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model("Issue", IssueSchema);
