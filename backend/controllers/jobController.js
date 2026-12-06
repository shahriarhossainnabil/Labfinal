
const Job = require("../models/Job");

const getUserId = (req) => req.user?.id || req.user?._id;

exports.createJob = async (req, res) => {
  try {
    const { title, company, description, salary, deadline } = req.body;

    if (!title || !company || !description || !salary || !deadline) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (Number(salary) <= 0 || !Number.isFinite(Number(salary))) {
      return res.status(400).json({ message: "Salary must be positive" });
    }

    if (new Date(deadline) <= new Date()) {
      return res.status(400).json({ message: "Deadline must be in future" });
    }

    const job = await Job.create({
      title,
      company,
      description,
      salary: Number(salary),
      deadline: new Date(deadline),
      employer: getUserId(req)
    });

    res.status(201).json({ message: "Job posted successfully", job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPublicJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      status: "open",
      deadline: { $gt: new Date() }
    }).populate("employer", "name");

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      employer: getUserId(req)
    }).sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      employer: getUserId(req),
      status: "open"
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found or edit not allowed" });
    }

    const { title, company, description, salary, deadline } = req.body;

    if (deadline && new Date(deadline) <= new Date()) {
      return res.status(400).json({ message: "Deadline must be in future" });
    }

    if (salary !== undefined && (!Number.isFinite(Number(salary)) || Number(salary) <= 0)) {
      return res.status(400).json({ message: "Invalid salary" });
    }

    if (title !== undefined) job.title = title;
    if (company !== undefined) job.company = company;
    if (description !== undefined) job.description = description;
    if (salary !== undefined) job.salary = Number(salary);
    if (deadline !== undefined) job.deadline = new Date(deadline);

    await job.save();

    res.json({ message: "Job updated successfully", job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.closeJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      employer: getUserId(req)
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    job.status = "closed";
    await job.save();

    res.json({ message: "Job closed successfully", job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
