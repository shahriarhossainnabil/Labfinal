
const express = require("express");
const router = express.Router();

const { closeJob } = require("../controllers/jobController");
const currentUser = require("../middleware/currentUser");

router.patch("/:id/close", currentUser, closeJob);

module.exports = router;
