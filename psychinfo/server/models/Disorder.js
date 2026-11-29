const mongoose = require("mongoose");
const disorderSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: String,
  summary: String,
  image: String,
  overview: String,
  symptoms: [String],
  sources: [String]
});
module.exports = mongoose.model("Disorder", disorderSchema);
