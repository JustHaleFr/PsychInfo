const jwt = require("jsonwebtoken");
function checkLogin(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).send({ message: "Please login first." });
  const token = header.split(" ")[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).send({ message: "Invalid token." });
  }
}
function checkAdmin(req, res, next) {
  if (req.user.role !== "admin") return res.status(403).send({ message: "Admins only." });
  next();
}
module.exports = { checkLogin, checkAdmin };
