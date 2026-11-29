require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Disorder = require("./models/Disorder");
const Question = require("./models/Question");
const User = require("./models/User");
const Page = require("./models/Page");
const disorders = require("../client/src/data");
async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await Disorder.deleteMany({});
  await Question.deleteMany({});
  await Page.deleteMany({});
  for (let i = 0; i < disorders.length; i++) {
    const d = disorders[i];
    await Disorder.create({ slug: d.id, name: d.name, summary: d.summary, image: d.image, overview: d.overview, symptoms: d.symptoms, sources: d.sources });
    for (let j = 0; j < d.symptoms.length; j++) {
      await Question.create({ disorder: d.id, text: "How often do you notice this: " + d.symptoms[j] + "?" });
    }
  }
  await Page.create({ name: "home", title: "Understanding the mind, simply", text: "Read about common disorders and explore a short self-check" });
  await Page.create({ name: "about", title: "About PyschInfo", text: "PyschInfo is a student project that explains common psychological disorders in plain language, with sources on every page." });
  const admin = await User.findOne({ email: "admin@psychinfo.com" });
  if (!admin) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await User.create({ name: "Admin", email: "admin@psychinfo.com", password: hashed, role: "admin" });
  }
  console.log("Seed done");
  await mongoose.disconnect();
}
run();
