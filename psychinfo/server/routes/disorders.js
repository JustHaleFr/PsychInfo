const express = require("express");
const Disorder = require("../models/Disorder");
const Activity = require("../models/Activity");
const { checkLogin } = require("../middleware/auth");
const router = express.Router();
router.get("/", async (req, res) => {
  const disorders = await Disorder.find();
  res.send(disorders);
});
router.get("/:slug", async (req, res) => {
  const disorder = await Disorder.findOne({ slug: String(req.params.slug) });
  if (!disorder) return res.status(404).send({ message: "Disorder not found." });
  res.send(disorder);
});
router.post("/:slug/view", checkLogin, async (req, res) => {
  await Activity.create({ user: req.user.id, action: "viewed", disorder: String(req.params.slug) });
  res.send({ message: "Saved." });
});
module.exports = router;
