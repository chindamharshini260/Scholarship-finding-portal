const express = require("express");

const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: ".env" });
const scholarshipRoutes =
require(
"./routes/scholarshipRoutes"
);
console.log("MONGO URI:");
console.log(process.env.MONGO_URI);

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Scholarship Portal API Running");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    console.log("MongoDB Connected")
  )
  .catch((err) =>
    console.log(err)
  );

  mongoose.connection.on("connected", () => {
  console.log("MongoDB Connected");
});

mongoose.connection.on("error", (err) => {
  console.log("MongoDB Error:", err);
});

const PORT =
  process.env.PORT || 5000;
app.use(
"/api/scholarships",
scholarshipRoutes
);
app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});