// Creates (or resets) the demo school the login page advertises. Safe to re-run: it only touches these records.
//   docker exec school-api node seed-demo.js
require("dotenv").config();
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const Admin = require("./models/adminSchema.js");
const Sclass = require("./models/sclassSchema.js");
const Subject = require("./models/subjectSchema.js");
const Teacher = require("./models/teacherSchema.js");
const Student = require("./models/studentSchema.js");
const Notice = require("./models/noticeSchema.js");

const PASSWORD = "Demo@2026"; // keep in step with DEMO in frontend/src/pages/LoginPage.js
const SCHOOL = "Demo High School";

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
  const hash = await bcrypt.hash(PASSWORD, 10);

  const admin = await Admin.findOneAndUpdate(
    { email: "admin@demo.school" },
    { name: "Demo Admin", email: "admin@demo.school", password: hash, role: "Admin", schoolName: SCHOOL },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const sclass = await Sclass.findOneAndUpdate(
    { sclassName: "Class 1", school: admin._id },
    { sclassName: "Class 1", school: admin._id },
    { upsert: true, new: true }
  );

  const subjects = {};
  for (const [subName, subCode, sessions] of [["Mathematics", "MATH101", "10"], ["English", "ENG101", "10"]]) {
    subjects[subName] = await Subject.findOneAndUpdate(
      { subCode, school: admin._id },
      { subName, subCode, sessions, sclassName: sclass._id, school: admin._id },
      { upsert: true, new: true }
    );
  }

  const teacher = await Teacher.findOneAndUpdate(
    { email: "teacher@demo.school" },
    { name: "Demo Teacher", email: "teacher@demo.school", password: hash, role: "Teacher", school: admin._id, teachSubject: subjects.Mathematics._id, teachSclass: sclass._id },
    { upsert: true, new: true }
  );
  await Subject.updateOne({ _id: subjects.Mathematics._id }, { teacher: teacher._id });

  await Student.findOneAndUpdate(
    { rollNum: 1, school: admin._id },
    { name: "Demo Student", rollNum: 1, password: hash, role: "Student", sclassName: sclass._id, school: admin._id },
    { upsert: true, new: true }
  );

  await Notice.findOneAndUpdate(
    { title: "Welcome to the demo school", school: admin._id },
    { title: "Welcome to the demo school", details: "This is sample data. Look around, add a class or a student, and see how admins, teachers and students each get their own dashboard.", date: new Date(), school: admin._id },
    { upsert: true, new: true }
  );

  console.log(`Demo school ready: admin@demo.school, teacher@demo.school, student roll 1 "Demo Student". Password: ${PASSWORD}`);
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
