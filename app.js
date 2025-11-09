const express = require("express");
const app = express();

app.use(express.json());

app.get("/api/test", (req, res) => {
  res.json([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
  ]);
});

app.post("/api/test", (req, res) => {
  res.json({
    message: "Test passed!",
    input: req.body
  });
});

module.exports = app;
