const { sign, verify } = require("jsonwebtoken");

// Read at call time (not module load) so dotenv has been configured first.
const getSecret = () => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. See config/config.env.example");
  }
  return process.env.JWT_SECRET;
};

const createToken = (email) => {
  return sign({ email }, getSecret(), {});
};

const validateToken = (req, res, next) => {
  const accessToken = req.cookies["accessToken"];

  if (!accessToken) {
    return res
      .status(400)
      .json({ status: "failed", message: "user not authenticated" });
  }

  try {
    const validToken = verify(accessToken, getSecret());
    if (validToken) {
      req.email = validToken.email;
      return next();
    }
  } catch (err) {
    res
      .status(400)
      .json({ status: "failed", message: "user not authenticated" });
  }
};

module.exports = { createToken, validateToken };
