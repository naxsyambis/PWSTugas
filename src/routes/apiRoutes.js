const express = require("express");
const router = express.Router();
const api = require("../controllers/apiController");

router.post("/create", api.createApiKey);
router.post("/cekapi", api.checkApiKey);

module.exports = router;
