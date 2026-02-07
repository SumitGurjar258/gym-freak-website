const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/gymfreak")
.then(() => console.log("MongoDB Connected 💪"))
.catch(err => console.log(err));

const Contact = mongoose.model("Contact", {
  name: String,
  email: String,
  message: String
});

app.post("/contact", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.send("Message Sent Successfully 💎");
  } catch (err) {
    res.status(500).send("Error Saving Message");
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000 🚀");
});
