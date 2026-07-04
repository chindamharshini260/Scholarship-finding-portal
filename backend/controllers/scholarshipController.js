const Scholarship = require(
  "../models/Scholarships"
);

const getScholarships =
  async (req, res) => {
    try {
      const scholarships =
        await Scholarship.find();

      res.json(scholarships);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

const addScholarship =
  async (req, res) => {
    try {
      const scholarship =
        await Scholarship.create(
          req.body
        );

      res.status(201).json(
        scholarship
      );
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  const deleteScholarship =
  async (req, res) => {
    try {
      await Scholarship.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Scholarship Deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  const updateScholarship =
  async (req, res) => {
    try {
      const scholarship =
        await Scholarship.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );

      res.json(scholarship);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };
module.exports = {
  getScholarships,
  addScholarship,
  deleteScholarship,
  updateScholarship,
};