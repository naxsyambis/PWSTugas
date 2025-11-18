const crypto = require("crypto");
const db = require("../config/db");

// 🔑 Generate API Key
function generateApiKey() {
  const randomBytes = crypto.randomBytes(8).toString("hex");
  return `sk-sm-v1-${randomBytes}`;
}

// CREATE API KEY
exports.createApiKey = (req, res) => {
  const apiKey = generateApiKey();
  const description = req.body?.description || null;

  db.query(
    "INSERT INTO api_keys (api_key, description) VALUES (?, ?)",
    [apiKey, description],
    (err) => {
      if (err) {
        console.error("❌ Failed saving API key:", err);
        return res.status(500).json({ success: false, message: "Failed saving API key" });
      }
      res.json({ success: true, apiKey });
    }
  );
};

// CEK API KEY
exports.checkApiKey = (req, res) => {
  const { apiKey } = req.body;

  if (!apiKey) return res.status(400).json({ success: false, message: "API key tidak boleh kosong!" });

  db.query("SELECT * FROM api_keys WHERE api_key = ?", [apiKey], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Kesalahan server" });

    if (results.length > 0) {
      res.json({ success: true, message: "API key valid ✅" });
    } else {
      res.status(401).json({ success: false, message: "API key tidak valid ❌" });
    }
  });
};
