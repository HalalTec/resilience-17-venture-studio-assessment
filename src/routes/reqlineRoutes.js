//Route Setting
const express = require("express");
const { handleReqline } = require("../controllers/reqlineController");
const router = express.Router();

router.post("/", handleReqline);

module.exports = router;
