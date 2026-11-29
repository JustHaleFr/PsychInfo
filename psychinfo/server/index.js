require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const rateLimit = require("express-rate-limit");
const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "10kb" }));
const generalLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 200, message: { message: "Too many requests. Try again later." } });
const authLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { message: "Too many login attempts. Try again in 15 minutes." } });
const testLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 30, message: { message: "Too many tests. Try again in an hour." } });
app.use(generalLimit);
mongoose.connect(process.env.MONGO_URI).then(() => console.log("connected to DB")).catch((err) => console.log(err));
app.use("/api/auth", authLimit, require("./routes/auth"));
app.use("/api/disorders", require("./routes/disorders"));
app.use("/api/pages", require("./routes/pages"));
app.use("/api/tests", testLimit, require("./routes/tests"));
app.use("/api/admin", require("./routes/admin"));
app.use((err, req, res, next) => {
  console.log(err);
  res.status(500).send({ message: "Server error." });
});
app.listen(4000, () => {
  console.log("Started on PORT 4000");
});
