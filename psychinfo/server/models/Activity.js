const mongoose = require("mongoose");
const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  action: String,
  disorder: String,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Activity", activitySchema);
