const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// DB CONNECT
mongoose.connect("mongodb://127.0.0.1:27017/projectDB")
  .then(() => console.log("DB connected"));

// ROUTES
app.use("/auth", require("./routes/auth"));
app.use("/group", require("./routes/group"));
app.use("/project", require("./routes/project"));

// SERVE FILES
app.use("/uploads", express.static("uploads"));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server running");
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});