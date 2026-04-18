const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  group_id: { type: mongoose.Schema.Types.ObjectId, ref: "Group" },
  title: String,
  file_path: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Project", projectSchema);