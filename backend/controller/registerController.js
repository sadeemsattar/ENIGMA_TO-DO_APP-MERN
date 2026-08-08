const db = require("../config/database");
const { createToken } = require("../middleware/JWT");

exports.signUp = (req, res) => {
  const { email, password, fname, img } = req.body;
  // Check whether the email is already registered, then insert.
  // (The insert must happen inside the SELECT callback — the original code ran
  // it unconditionally, which raced the check and could send two responses.)
  db.query(
    "SELECT EMAIL FROM PRUSER WHERE EMAIL = ?",
    [email],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(404).json({ message: "failed" });
      }
      if (result.length !== 0) {
        return res.status(200).json({ message: "Exist" });
      }
      db.query(
        "INSERT INTO PRUSER(EMAIL, UPASSWORD, FNAME, UIMAGE) VALUES(?,?,?,?)",
        [email, password, fname, img],
        (err) => {
          if (err) {
            console.log(err);
            return res.status(404).json({ message: "failed" });
          }
          return res.status(200).json({ message: "success" });
        }
      );
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  // Check for existence
  db.query(
    "SELECT * FROM PRUSER WHERE EMAIL = ? AND UPASSWORD = ?",
    [email, password],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(404).json({ message: "failed" });
      } else {
        // result is always an array; an empty array means bad credentials.
        // (The original `if (result)` was always truthy, so any password
        // was accepted.)
        if (result.length !== 0) {
          const accessToken = createToken(email);
          res.cookie("accessToken", accessToken, {
            maxAge: 1800000, //30 min
            httpOnly: true,
          });
          return res.status(200).json({ message: "success", result });
        } else {
          return res.status(404).json({ message: "failed" });
        }
      }
    }
  );
};
