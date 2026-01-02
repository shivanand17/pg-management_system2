const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://shivanandapujar06_db_user:pg%40123@cluster0.s5dq6t6.mongodb.net/pg_management?retryWrites=true&w=majority",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
);

const db = mongoose.connection;
db.on("error", console.error.bind(console, "Connection error"));
db.once("open", () => console.log("MongoDB Atlas Connected"));

module.exports = db;
