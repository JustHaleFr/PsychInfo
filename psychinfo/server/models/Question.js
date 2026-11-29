const mongoose = require("mongoose");
const questionSchema = new mongoose.Schema({
  disorder: { type: String, required: true },
  text: { type: String, required: true }
});
module.exports = mongoose.model("Question", questionSchema);
