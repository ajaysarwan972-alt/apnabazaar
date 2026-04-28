const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Backend chal raha hai");
});

app.listen(5000, () => {
  console.log("Server running");
});
