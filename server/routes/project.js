const router = require("express").Router();
const Project = require("../models/Project");
const User = require("../models/User");
const auth = require("../middleware/auth");
const multer = require("multer");

// MULTER SETUP
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// UPLOAD PROJECT (AUTO GROUP)
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user.group_id) {
      return res.status(400).send("User has no group");
    }

    const existing = await Project.findOne({
      group_id: user.group_id
    });

    if (existing) {
      existing.file_path = req.file.path;
      existing.title = req.body.title;
      await existing.save();
      return res.send("Updated project");
    }

    const project = new Project({
      group_id: user.group_id,
      title: req.body.title,
      file_path: req.file.path
    });

    await project.save();
    res.send("Uploaded");

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// GET ALL PROJECTS (GUIDE)
router.get("/all", auth, async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

module.exports = router;