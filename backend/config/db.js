const { MongoClient, ServerApiVersion } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function createIndexes() {
  const books = client.db("BookInventory").collection("books");
  const members = client.db("MyMembers").collection("members");
  const booksRead = client.db("History").collection("booksRead");

  await Promise.all([
    books.createIndex({ category: 1 }).catch(() => {}),
    books.createIndex({ sharerID: 1 }).catch(() => {}),
    members.createIndex({ name: 1 }).catch(() => {}),
    members.createIndex({ memberID: 1 }).catch(() => {}),
    booksRead.createIndex({ category: 1 }).catch(() => {}),
    booksRead.createIndex({ borrowerID: 1 }).catch(() => {}),
  ]);
}

async function connectDB() {
  await client.connect();
  await client.db("admin").command({ ping: 1 });
  console.log("Pinged your deployment. You successfully connected to MongoDB!");
  await createIndexes();
}

module.exports = { client, connectDB };
