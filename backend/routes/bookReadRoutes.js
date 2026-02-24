const express = require("express");
const { ObjectId } = require("mongodb");
const { client } = require("../config/db");

const router = express.Router();
const collection = () => client.db("History").collection("booksRead");

// Insert a book read record
router.post("/upload-bookRead", async (req, res) => {
  const result = await collection().insertOne(req.body);
  res.send(result);
});

// Get all book read records (optionally filter by category)
router.get("/all-booksRead", async (req, res) => {
  const query = req.query.category ? { category: req.query.category } : {};
  const result = await collection().find(query).toArray();
  res.send(result);
});

// Get a single book read record
router.get("/bookRead/:id", async (req, res) => {
  const result = await collection().findOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

// Update a book read record
router.patch("/bookRead/:id", async (req, res) => {
  const result = await collection().updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { ...req.body } },
    { upsert: true }
  );
  res.send(result);
});

// Delete a book read record
router.delete("/bookRead/:id", async (req, res) => {
  const result = await collection().deleteOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

module.exports = router;
