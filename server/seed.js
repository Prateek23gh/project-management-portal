const mongoose = require("mongoose");
const User = require("./models/User");
const Group = require("./models/Group");

mongoose.connect("mongodb://127.0.0.1:27017/projectDB")
  .then(() => console.log("DB connected"));

async function seedData() {
  try {
    // Clear old data
    await User.deleteMany();
    await Group.deleteMany();

    const groups = [];

    // 1️⃣ Create 30 groups
    for (let i = 1; i <= 30; i++) {
      const group = await Group.create({
        group_name: `Group ${i}`,
        members: []
      });
      groups.push(group);
    }

    // 2️⃣ Create 5 students per group
    let studentCount = 1;

    for (let g of groups) {
      for (let i = 1; i <= 5; i++) {
        const student = await User.create({
          name: `Student ${studentCount}`,
          email: `student${studentCount}@test.com`,
          password: "123456", // plain for now
          role: "student",
          group_id: g._id
        });

        // Add student to group
        g.members.push(student._id);

        studentCount++;
      }

      await g.save();
    }

    console.log("✅ Data seeded successfully");
    process.exit();

  } catch (err) {
    console.error(err);
  }
}

seedData();