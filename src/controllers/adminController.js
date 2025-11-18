const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// REGISTER ADMIN
exports.register = async (req, res) => {
  const { email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  db.query("INSERT INTO admin (email, password) VALUES (?, ?)", [email, hashed], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Gagal register admin" });

    res.json({ success: true, message: "Admin registered!" });
  });
};

// LOGIN ADMIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM admin WHERE email = ?", [email], async (err, results) => {
    if (results.length === 0)
      return res.status(400).json({ success: false, message: "Email tidak ditemukan" });

    const admin = results[0];

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ success: false, message: "Password salah" });

    const token = jwt.sign({ id: admin.id }, "SECRET", { expiresIn: "1d" });

    res.json({ success: true, token });
  });
};
