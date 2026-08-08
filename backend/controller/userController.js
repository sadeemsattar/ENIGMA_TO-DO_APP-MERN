const db = require("../config/database");

exports.addBoard = (req, res) => {
  const email = req.email;
  const { title, description } = req.body;
  db.query(
    "INSERT INTO BOARD(EMAIL, TITLE, BDESCRIPTION) VALUES(?,?,?)",
    [email, title, description],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(403).json({ message: "failed" });
      }
      return res.status(200).json({ message: "success" });
    }
  );
};

exports.viewBoard = (req, res) => {
  const email = req.email;
  db.query("SELECT * FROM BOARD WHERE EMAIL = ?", [email], (err, result) => {
    if (err) {
      return res.status(403).json({ message: "failed" });
    }
    return res.status(200).json({ message: "success", result });
  });
};

exports.viewMemberBoard = (req, res) => {
  // Fetch all registered users (candidates to invite to a board).
  db.query("SELECT * FROM PRUSER", (err, result) => {
    if (err) {
      return res.status(403).json({ message: "failed" });
    }
    return res.status(200).json({ message: "success", result });
  });
};

// NOTE (hackathon-era design, preserved as-is): the target board id is read
// from a node-localstorage file on the server (./scratch/BOARDID) instead of
// being sent by the client. The code that wrote that file was removed during
// the competition, so this endpoint only works if the file is created
// manually. See "Known limitations" in the README.
exports.addMemberBoard = (req, res) => {
  const LocalStorage = require("node-localstorage").LocalStorage;
  const localStorage = new LocalStorage("./scratch");
  const BoardID = localStorage.getItem("BOARDID");
  const { userEmail } = req.body;
  db.query(
    "INSERT INTO MEMBERBOARD(MEMAIL, BID) VALUES(?,?)",
    [userEmail, parseInt(BoardID)],
    (err, result) => {
      if (err) {
        return res.status(403).json({ message: "failed" });
      }
      return res.status(200).json({ message: "success", result });
    }
  );
};
