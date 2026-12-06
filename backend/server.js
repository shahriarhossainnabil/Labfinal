
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini Job Board API is running!");
});

// Temporary: database ছাড়া server test
app.get("/api/jobs", (req, res) => {
  res.json([
    {
      _id: "1",
      title: "Frontend Developer",
      company: "ABC Company",
      description: "HTML, CSS and JavaScript required.",
      salary: 25000,
      deadline: "2027-01-30",
      status: "open"
    }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
