const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");
const authAdmin = require("../middleware/authAdmin");

router.post("/register", admin.register);
router.post("/login", admin.login);

module.exports = router;
