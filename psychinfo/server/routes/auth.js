const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Activity = require("../models/Activity");
const { checkLogin } = require("../middleware/auth");
const router = express.Router();
router.post("/register", async (req, res) => {
  const name = String(req.body.name || "");
  const email = String(req.body.email || "").toLowerCase();
  const password = String(req.body.password || "");
  if (name === "" || email === "" || password.length < 6) {
    return res.status(400).send({ message: "Fill all fields. Password needs 6 or more characters." });
  }
  const oldUser = await User.findOne({ email: email });
  if (oldUser) return res.status(400).send({ message: "User already exist." });
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name: name, email: email, password: hashed });
  res.send({ message: "User registered successfully." });
});
router.post("/login", async (req, res) => {
  const email = String(req.body.email || "").toLowerCase();
  const password = String(req.body.password || "");
  const user = await User.findOne({ email: email });
  if (!user) return res.status(400).send({ message: "Wrong email or password." });
  const same = await bcrypt.compare(password, user.password);
  if (!same) return res.status(400).send({ message: "Wrong email or password." });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "2h" });
  await Activity.create({ user: user._id, action: "logged in" });
  res.send({ message: "Login success.", token: token, user: { name: user.name, email: user.email, role: user.role } });
});
router.get("/profile", checkLogin, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.send(user);
});
module.exports = router;
