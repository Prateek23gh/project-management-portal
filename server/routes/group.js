const router = require("express").Router();
const Group = require("../models/Group");
const User = require("../models/User");

// CREATE GROUP
router.post("/create", async (req, res) => {
  const group = new Group({
    group_name: req.body.name,
    members: []
  });

  await group.save();
  res.send(group);
});

// ADD STUDENT TO GROUP
router.post("/add", async (req, res) => {
  const { group_id, student_id } = req.body;

  const group = await Group.findById(group_id);
  group.members.push(student_id);
  await group.save();

  await User.findByIdAndUpdate(student_id, {
    group_id: group_id
  });

  res.send("Student added");
});

module.exports = router;