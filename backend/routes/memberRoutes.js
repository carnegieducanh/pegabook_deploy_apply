const express = require("express");
const { ObjectId } = require("mongodb");
const { client } = require("../config/db");

const router = express.Router();
const collection = () => client.db("MyMembers").collection("members");

// Insert a member
router.post("/add-member", async (req, res) => {
  const result = await collection().insertOne(req.body);
  res.send(result);
});

// Get all members (optionally filter by name)
router.get("/all-members", async (req, res) => {
  const query = req.query.name ? { name: req.query.name } : {};
  const result = await collection().find(query).toArray();
  res.send(result);
});

// Get a single member
router.get("/member/:id", async (req, res) => {
  const result = await collection().findOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

// Update a member
router.patch("/member/:id", async (req, res) => {
  const result = await collection().updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { ...req.body } },
    { upsert: true }
  );
  res.send(result);
});

// Delete a member
router.delete("/member/:id", async (req, res) => {
  const result = await collection().deleteOne({ _id: new ObjectId(req.params.id) });
  res.send(result);
});

module.exports = router;
