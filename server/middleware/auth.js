const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    let token = req.header("Authorization");

    if (!token) {
      return res.status(401).send("No token");
    }

    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const verified = jwt.verify(token, "SECRET_KEY");

    req.user = verified;
    next();

  } catch (err) {
    console.error(err);
    res.status(400).send("Invalid token");
  }
};