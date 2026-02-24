const express = require("express");
const { ObjectId } = require("mongodb");
const { client } = require("../config/db");

const router = express.Router();
const collection = () => client.db("BookInventory").collection("books");

// Insert a book
router.post("/upload-book", async (req, res) => {
  const result = await collection().insertOne(req.body);
  res.send(result);
});

// Get all books (optionally filter by category)
router.get("/all-books", async (req, res) => {
  const query = req.query.category ? { category: req.query.category } : {};
  const result = await collection().find(query).toArray();
  res.send(result);
});

// Get a single book
router.get("/book/:id", async (req, res) => {
  const result = await collection().findOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

// Update a book
router.patch("/book/:id", async (req, res) => {
  const result = await collection().updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { ...req.body } },
    { upsert: true }
  );
  res.send(result);
});

// Delete a book
router.delete("/book/:id", async (req, res) => {
  const result = await collection().deleteOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

module.exports = router;
