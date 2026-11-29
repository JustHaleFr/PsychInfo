const express = require("express");
const Page = require("../models/Page");
const router = express.Router();
router.get("/:name", async (req, res) => {
  const page = await Page.findOne({ name: String(req.params.name) });
  if (!page) return res.status(404).send({ message: "Page not found." });
  res.send(page);
});
module.exports = router;
