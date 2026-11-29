const express = require("express");
const Disorder = require("../models/Disorder");
const Question = require("../models/Question");
const User = require("../models/User");
const Activity = require("../models/Activity");
const Page = require("../models/Page");
const { checkLogin, checkAdmin } = require("../middleware/auth");
const router = express.Router();
router.use(checkLogin, checkAdmin);
function toList(value) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item));
}
function makeDisorder(body) {
  return {
    slug: String(body.slug || ""),
    name: String(body.name || ""),
    summary: String(body.summary || ""),
    image: String(body.image || ""),
    overview: String(body.overview || ""),
    symptoms: toList(body.symptoms),
    sources: toList(body.sources)
  };
}
router.post("/disorders", async (req, res) => {
  const disorder = await Disorder.create(makeDisorder(req.body));
  res.send(disorder);
});
router.put("/disorders/:slug", async (req, res) => {
  const disorder = await Disorder.findOneAndUpdate({ slug: String(req.params.slug) }, makeDisorder(req.body), { new: true });
  res.send(disorder);
});
router.delete("/disorders/:slug", async (req, res) => {
  const slug = String(req.params.slug);
  await Disorder.deleteOne({ slug: slug });
  await Question.deleteMany({ disorder: slug });
  res.send({ message: "Disorder deleted." });
});
router.get("/questions/:slug", async (req, res) => {
  const questions = await Question.find({ disorder: String(req.params.slug) });
  res.send(questions);
});
router.post("/questions", async (req, res) => {
  const question = await Question.create({ disorder: String(req.body.disorder || ""), text: String(req.body.text || "") });
  res.send(question);
});
router.delete("/questions/:id", async (req, res) => {
  await Question.findByIdAndDelete(String(req.params.id));
  res.send({ message: "Question deleted." });
});
router.get("/users", async (req, res) => {
  const users = await User.find().select("-password");
  res.send(users);
});
router.get("/activity", async (req, res) => {
  const activity = await Activity.find().populate("user", "name email").sort({ date: -1 }).limit(100);
  res.send(activity);
});
router.put("/pages/:name", async (req, res) => {
  const page = await Page.findOneAndUpdate(
    { name: String(req.params.name) },
    { title: String(req.body.title || ""), text: String(req.body.text || "") },
    { upsert: true, new: true }
  );
  res.send(page);
});
module.exports = router;
