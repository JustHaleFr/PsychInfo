const express = require("express");
const Question = require("../models/Question");
const Result = require("../models/Result");
const Activity = require("../models/Activity");
const User = require("../models/User");
const { checkLogin } = require("../middleware/auth");
const router = express.Router();
router.use(checkLogin);
router.post("/generate", async (req, res) => {
  const list = Array.isArray(req.body.disorders) ? req.body.disorders : [];
  if (list.length === 0 || list.length > 5) {
    return res.status(400).send({ message: "Select between 1 and 5 disorders." });
  }
  const test = [];
  for (let i = 0; i < list.length; i++) {
    const slug = String(list[i]);
    const questions = await Question.find({ disorder: slug });
    test.push({ disorder: slug, questions: questions });
    await Activity.create({ user: req.user.id, action: "selected", disorder: slug });
  }
  res.send(test);
});
router.post("/submit", async (req, res) => {
  const slug = String(req.body.disorder || "");
  const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
  if (slug === "" || answers.length === 0 || answers.length > 50) {
    return res.status(400).send({ message: "Missing answers." });
  }
  let score = 0;
  for (let i = 0; i < answers.length; i++) {
    const n = Number(answers[i]);
    if (n >= 0 && n <= 2) score = score + n;
  }
  const percent = (score / (answers.length * 2)) * 100;
  let level = "low";
  if (percent >= 66) {
    level = "moderate";
  } else if (percent >= 33) {
    level = "mild";
  }
  await Result.create({ user: req.user.id, disorder: slug, score: score, level: level });
  await Activity.create({ user: req.user.id, action: "took test", disorder: slug });
  res.send({ score: score, level: level, message: "This is not a professional diagnosis." });
});
router.post("/tag", async (req, res) => {
  const slug = String(req.body.disorder || "");
  const level = String(req.body.level || "");
  const user = await User.findById(req.user.id);
  user.tags.push({ disorder: slug, level: level });
  await user.save();
  res.send(user.tags);
});
router.get("/history", async (req, res) => {
  const results = await Result.find({ user: req.user.id }).sort({ date: -1 });
  res.send(results);
});
module.exports = router;
