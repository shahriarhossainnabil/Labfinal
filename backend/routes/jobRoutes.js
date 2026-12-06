
const express = require("express");
const router = express.Router();

const {
  createJob,
  getPublicJobs,
  getMyJobs,
  updateJob
} = require("../controllers/jobController");

const currentUser = require("../middleware/currentUser");

router.get("/", getPublicJobs);
router.get("/my-jobs", currentUser, getMyJobs);
router.post("/", currentUser, createJob);
router.put("/:id", currentUser, updateJob);

module.exports = router;
