const express = require("express");
const cors = require("cors");
require("./db");

const Resident = require("./models/Resident");
const Payment = require("./models/Payment");
const Issue = require("./models/Issues");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/addResident", async (req, res) => {
  const resident = new Resident(req.body);
  await resident.save();
  res.send("Resident Added");
});

app.post("/addPayment", async (req, res) => {
  const payment = new Payment(req.body);
  await payment.save();
  res.send("Payment Recorded");
});

app.post("/addIssue", async (req, res) => {
  const issue = new Issue(req.body);
  await issue.save();
  res.send("Issue Reported");
});

app.get("/residents", async (req, res) => {
  const data = await Resident.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
