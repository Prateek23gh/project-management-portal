const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  group_id: { type: mongoose.Schema.Types.ObjectId, ref: "Group" }
});

module.exports = mongoose.model("User", userSchema);