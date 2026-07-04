const mongoose =
  require("mongoose");

const scholarshipSchema =
  new mongoose.Schema({
    title: {
      type: String,
      required: true,
    },

    provider: String,

    amount: Number,

    category: [String],

    course: [String],

    gender: [String],

    maxIncome: Number,

    minPercentage: Number,

    deadline: Date,

    description: String,

    documents: [String],

    officialLink: String,
  });

  const getScholarships = async (req, res) => {
  try {
    const scholarships =
      await Scholarship.find();

    console.log(
      "DATA:",
      scholarships
    );

    res.json(
      scholarships
    );
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports =
  mongoose.model(
    "Scholarship",
    scholarshipSchema
  );