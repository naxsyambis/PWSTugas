const db = require("../config/db");

// SAVE USER
exports.saveUser = (req, res) => {
  const { firstname, lastname, email, apikey_id } = req.body;

  if (!firstname || !lastname || !email || !apikey_id) {
    return res.status(400).json({ success: false, message: "Lengkapi semua field!" });
  }

  db.query(
    "INSERT INTO user (firstname, lastname, email, apikey_id) VALUES (?, ?, ?, ?)",
    [firstname, lastname, email, apikey_id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ success: false, message: "Gagal menyimpan user" });
      }
      res.json({ success: true, message: "User berhasil disimpan!" });
    }
  );
};
