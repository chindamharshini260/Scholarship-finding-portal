import {
  useState,
  useEffect,
} from "react";
import aicte from "../assets/scholarship-icons/aicte.png";
import lic from "../assets/scholarship-icons/lic.png";
import nsp from "../assets/scholarship-icons/nsp.png";
import telangana from "../assets/scholarship-icons/telangana.png";
import dst from "../assets/scholarship-icons/dst.png";
import government from "../assets/scholarship-icons/government.png";
import axios from "axios";
const getImage = (
  provider
) => {

  if (
    provider ===
    "AICTE"
  )
    return aicte;

  if (
    provider ===
    "LIC India"
  )
    return lic;

  if (
    provider ===
    "National Scholarship Portal"
  )
    return nsp;

  if (
    provider ===
    "Government of Telangana"
  )
    return telangana;

  if (
    provider ===
    "DST India"
  )
    return dst;

  return government;
};

function Eligibility() {
  const [showResults, setShowResults] =
    useState(false);

  const [gender, setGender] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [income, setIncome] =
    useState("");

  const [percentage, setPercentage] =
    useState("");

  const [scholarships, setScholarships] =
  useState([]);

  const [course, setCourse] =
  useState("");
useEffect(() => {
  fetchScholarships();
}, []);

const fetchScholarships =
  async () => {
    const response =
      await axios.get(
        "http://localhost:5000/api/scholarships"
      );

    setScholarships(
      response.data
    );
  };

const eligible =
  scholarships.filter(
    (scholarship) => {
      return (
        scholarship.course.includes(
          course
        ) &&
        scholarship.category.includes(
          category
        ) &&
        scholarship.gender.includes(
          gender
        ) &&
        income <=
          scholarship.maxIncome &&
        percentage >=
          scholarship.minPercentage
      );
    }
  );

 return (
  <div className="eligibility-page">

    <h1>
      Check Scholarship Eligibility
    </h1>

    <div className="eligibility-form">

      <select
        value={course}
        onChange={(e) =>
          setCourse(
            e.target.value
          )
        }
      >
        <option value="">
          Select Course
        </option>

        <option value="Diploma">
          Diploma
        </option>

        <option value="B.Tech">
          B.Tech
        </option>

        <option value="Degree">
          Degree
        </option>

        <option value="MBA">
          MBA
        </option>
      </select>

      <select
        value={gender}
        onChange={(e) =>
          setGender(
            e.target.value
          )
        }
      >
        <option value="">
          Select Gender
        </option>

        <option value="Male">
          Male
        </option>

        <option value="Female">
          Female
        </option>
      </select>

      <select
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      >
        <option value="">
          Select Category
        </option>

        <option value="General">
          General
        </option>

        <option value="OBC">
          OBC
        </option>

        <option value="SC">
          SC
        </option>

        <option value="ST">
          ST
        </option>
      </select>

      <input
        type="number"
        placeholder="Family Income"
        value={income}
        onChange={(e) =>
          setIncome(
            Number(
              e.target.value
            )
          )
        }
      />

      <input
        type="number"
        placeholder="Percentage"
        value={percentage}
        onChange={(e) =>
          setPercentage(
            Number(
              e.target.value
            )
          )
        }
      />

      <button
        onClick={() =>
          setShowResults(
            true
          )
        }
      >
        Find Scholarships
      </button>

    </div>

    {showResults && (

      <div className="results">

        <h2>
          Eligible Scholarships
        </h2>

        {eligible.length === 0 ? (

          <p>
            No scholarships
            found.
          </p>

        ) : (

          eligible.map(
            (
              scholarship
            ) => (
<div
  className="scholarship-result"
  key={scholarship._id}
>
<img
  src={getImage(
    scholarship.provider
  )}
  className="scholarship-logo"
  alt="Logo"
/>

  <h3>
    {scholarship.title}
  </h3>
                <p>
                  Provider :
                  {" "}
                  {
                    scholarship.provider
                  }
                </p>

                <p>
                  Amount :
                  ₹
                  {
                    scholarship.amount
                  }
                </p>

                <a
                  href={
                    scholarship.officialLink
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  Apply Now
                </a>

              </div>

            )
          )

        )}

      </div>

    )}

  </div>
);
}

export default Eligibility;