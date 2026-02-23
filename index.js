const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "CI/CD with Docker Working 🚀" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});