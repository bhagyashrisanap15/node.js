require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Define schema
const stringSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String
});

// Define model
const StringModel = mongoose.model('string', stringSchema, 'string');

// Insert documents
StringModel.insertMany([
  {
    name: "Bhagyashri",
    age: 21,
    city: "nashik"
  },
  {
    name: "sanap",
    age: 21,
    city: "manmad"
  }
])
.then(() => {
  console.log(" Documents inserted!");
  mongoose.connection.close();
})
.catch((err) => console.error(" Insert Error:", err));
