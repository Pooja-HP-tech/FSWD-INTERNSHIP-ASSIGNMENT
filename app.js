const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let books = [
  { id: 1, title: "The Alchemist", authorId: 1 },
  { id: 2, title: "Harry Potter", authorId: 2 }
];

app.get("/books", (req, res) => {
  res.json(books);
});

app.listen(PORT, () => {
  console.log("✅ Server running on http://localhost:5000");
});