const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  group_name: String,
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

module.exports = mongoose.model("Group", groupSchema);