require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Connect to MongoDB
mongoose.connect(
  "mongodb://yourwish68_db_user:2hg2THIpjMxzhk6f@ac-ej0f7dq-shard-00-00.pauoola.mongodb.net:27017,ac-ej0f7dq-shard-00-01.pauoola.mongodb.net:27017,ac-ej0f7dq-shard-00-02.pauoola.mongodb.net:27017/myappdb?ssl=true&replicaSet=atlas-i2k6as-shard-0&authSource=admin&retryWrites=true&w=majority",
  { family: 4 }
)
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.log("❌ MongoDB connection error:", err));

// Schema
const Item = mongoose.model("Item", {
  content: String
});

// GET all items
app.get("/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new item
app.post("/items", async (req, res) => {
  try {
    const item = new Item({ content: req.body.content });
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// DELETE item
app.delete("/items/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/items/:id", async (req, res) => {
  try {
    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      { content: req.body.content },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 App running on port ${PORT}`);
});