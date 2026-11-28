// Builds (or resets) the demo school the login page advertises: classes, subjects, teachers, students with marks and
// attendance, notices and complaints. All of it is made up. Re-running wipes and recreates THIS demo school only.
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
const Complain = require("./models/complainSchema.js");

const PASSWORD = "Demo@2026"; // keep in step with frontend/src/demo.js
const SCHOOL = "Demo High School";

// small seeded random so every reset produces the same school
const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const rand = rng(2026);
const between = (a, b) => Math.round(a + rand() * (b - a));

const CLASSES = ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6"];
const SUBJECTS = [["Mathematics", "MATH"], ["English", "ENG"], ["Science", "SCI"], ["Social Studies", "SOC"]];
const TEACHERS = [ // name, class index, subject index  (the demo teacher is created separately: Class 1, Mathematics)
  ["Ama Mensah", 0, 1], ["Kwame Boateng", 1, 0], ["Esi Owusu", 1, 2], ["Yaw Asante", 2, 0],
  ["Akosua Darko", 3, 1], ["Kofi Adjei", 4, 3], ["Abena Ofori", 5, 2],
];
const FIRST = ["Kofi", "Ama", "Kwesi", "Akua", "Yaw", "Abena", "Kojo", "Efua", "Nana", "Adwoa", "Kwabena", "Afia", "Fiifi", "Esi", "Kwaku", "Araba", "Papa", "Maame", "Yaa", "Selorm"];
const LAST = ["Mensah", "Owusu", "Boateng", "Asante", "Darko", "Adjei", "Ofori", "Quaye", "Amoah", "Tetteh", "Acheampong", "Annan", "Sarpong", "Bonsu", "Addo", "Nkrumah"];

const pastSchoolDays = (n) => {
  const days = [];
  const d = new Date();
  d.setUTCHours(8, 0, 0, 0);
  while (days.length < n) {
    d.setUTCDate(d.getUTCDate() - 1);
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) days.push(new Date(d));
  }
  return days.reverse();
};

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
  const hash = await bcrypt.hash(PASSWORD, 10);

  const admin = await Admin.findOneAndUpdate(
    { email: "admin@demo.school" },
    { name: "Demo Admin", email: "admin@demo.school", password: hash, role: "Admin", schoolName: SCHOOL },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  const school = admin._id;

  // start this demo school from scratch
  await Promise.all([Sclass, Subject, Teacher, Student, Notice, Complain].map((M) => M.deleteMany({ school })));

  const classes = [];
  for (const sclassName of CLASSES) classes.push(await Sclass.create({ sclassName, school }));

  const subjects = {}; // `${classIndex}:${subjectIndex}` -> doc
  for (let c = 0; c < classes.length; c++)
    for (let s = 0; s < SUBJECTS.length; s++) {
      const [subName, abbr] = SUBJECTS[s];
      subjects[`${c}:${s}`] = await Subject.create({ subName, subCode: `${abbr}${c + 1}01`, sessions: String(between(22, 30)), sclassName: classes[c]._id, school });
    }

  const addTeacher = async (name, email, c, s) => {
    const sub = subjects[`${c}:${s}`];
    const t = await Teacher.create({ name, email, password: hash, role: "Teacher", school, teachSubject: sub._id, teachSclass: classes[c]._id });
    await Subject.updateOne({ _id: sub._id }, { teacher: t._id });
  };
  await addTeacher("Demo Teacher", "teacher@demo.school", 0, 0);
  for (const [name, c, s] of TEACHERS) await addTeacher(name, `${name.toLowerCase().replace(/\s+/g, ".")}@demo.school`, c, s);

  // students: 8 per class, roll numbers 1..8; the demo student is Class 1, roll 1
  const days = pastSchoolDays(20);
  const used = new Set(["Demo Student"]);
  let total = 0;
  for (let c = 0; c < classes.length; c++)
    for (let roll = 1; roll <= 8; roll++) {
      let name = c === 0 && roll === 1 ? "Demo Student" : null;
      while (!name || (name !== "Demo Student" && used.has(name))) name = `${FIRST[between(0, FIRST.length - 1)]} ${LAST[between(0, LAST.length - 1)]}`;
      used.add(name);
      const ability = 52 + rand() * 38; // each child has a rough level, marks vary around it
      const keen = 0.82 + rand() * 0.17; // and a usual attendance rate
      const examResult = [], attendance = [];
      for (let s = 0; s < SUBJECTS.length; s++) {
        const sub = subjects[`${c}:${s}`];
        examResult.push({ subName: sub._id, marksObtained: Math.max(28, Math.min(98, Math.round(ability + (rand() - 0.5) * 24))) });
        for (const date of days) attendance.push({ date, status: rand() < keen ? "Present" : "Absent", subName: sub._id });
      }
      await Student.create({ name, rollNum: roll, password: hash, role: "Student", sclassName: classes[c]._id, school, examResult, attendance });
      total++;
    }

  const now = Date.now(), day = 86400000;
  await Notice.insertMany([
    { title: "Welcome to the demo school", details: "This is sample data. Look around, add a class or a student, and see how admins, teachers and students each get their own dashboard.", date: new Date(now), school },
    { title: "Mid-term exams begin Monday", details: "Timetables are pinned in every classroom. Please make sure every child brings their own stationery.", date: new Date(now - 2 * day), school },
    { title: "Parent-teacher meeting", details: "Friday, 4pm in the main hall. Class teachers will share term progress for every child.", date: new Date(now - 5 * day), school },
    { title: "School closed for the public holiday", details: "Classes resume the following Tuesday.", date: new Date(now - 9 * day), school },
  ]);
  const someStudents = await Student.find({ school }).limit(30);
  await Complain.insertMany([
    { user: someStudents[3]._id, date: new Date(now - day), complaint: "The Class 1 whiteboard marker keeps running out during Mathematics.", school },
    { user: someStudents[11]._id, date: new Date(now - 4 * day), complaint: "Could the library stay open for an extra hour before exams?", school },
    { user: someStudents[20]._id, date: new Date(now - 6 * day), complaint: "The water dispenser near Class 4 has been broken all week.", school },
  ]);

  console.log(`Demo school ready: ${classes.length} classes, ${classes.length * SUBJECTS.length} subjects, ${TEACHERS.length + 1} teachers, ${total} students.`);
  console.log(`Logins (password ${PASSWORD}): admin@demo.school, teacher@demo.school, student roll 1 "Demo Student".`);
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
