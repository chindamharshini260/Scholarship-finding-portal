const Scholarship = require("../models/Scholarships");

const express =
  require("express");

const router =
  express.Router();

const {
  getScholarships,
  addScholarship,
  deleteScholarship,
  updateScholarship,
} = require(
  "../controllers/scholarshipController"
);

router.get("/", async (req, res) => {
  try {

    const scholarships =
      await Scholarship.find();

    res.json(scholarships);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
});

router.post(
  "/",
  addScholarship
);

router.delete(
  "/:id",
  deleteScholarship
);

router.put(
  "/:id",
  updateScholarship
);

module.exports =
  router;