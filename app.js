const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(express.static("public")); 

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const stringSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String
});

const StringModel = mongoose.model("string", stringSchema);

//  API ROUTE 
app.get("/api/data", async (req, res) => {
  try {
    const data = await StringModel.find();
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

// API route to insert data
app.post("/api/data", async (req, res) => {
  try {
    // req.body should contain { name, age, city }
    const newData = new StringModel(req.body);
    const savedData = await newData.save();
    res.status(201).json(savedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});



