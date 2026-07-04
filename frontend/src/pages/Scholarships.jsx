import { useState, useEffect } from "react";
import axios from "axios";
import aicte from "../assets/scholarship-icons/aicte.png";
import lic from "../assets/scholarship-icons/lic.png";
import nsp from "../assets/scholarship-icons/nsp.png";

import { useLocation } from "react-router-dom";
import government from "../assets/scholarship-icons/government.png";

function Scholarships() {
  const [scholarships, setScholarships] =
    useState([]);
    const location = useLocation();

const query =
  new URLSearchParams(
    location.search
  );

const search =
  query
    .get("search")
    ?.toLowerCase() || "";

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

  return government;
};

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

 return (
  <div className="scholarships-page">

    <h1>
      Available Scholarships
    </h1>


 
    <div className="scholarships-grid">

    {scholarships
  .filter((scholarship) => {

    if (search === "")
      return true;

    return (

      scholarship.title
        .toLowerCase()
        .includes(search) ||

      scholarship.provider
        .toLowerCase()
        .includes(search) ||

      scholarship.course
        .join(" ")
        .toLowerCase()
        .includes(search) ||

      scholarship.category
        .join(" ")
        .toLowerCase()
        .includes(search) ||

      scholarship.gender
        .join(" ")
        .toLowerCase()
        .includes(search)

    );
  })
  .map((scholarship) => (

    <div
      className="scholarship-card"
      key={scholarship._id}
    >

      <h2>{scholarship.title}</h2>

      <p>
        <strong>Provider :</strong>{" "}
        {scholarship.provider}
      </p>

      <p>
        <strong>Amount :</strong>{" "}
        ₹{Number(
          scholarship.amount
        ).toLocaleString()}
      </p>

      <p>
        <strong>Gender :</strong>{" "}
        {scholarship.gender.join(", ")}
      </p>

      <p>
        <strong>Course :</strong>{" "}
        {scholarship.course.join(", ")}
      </p>

      <p>
        <strong>Category :</strong>{" "}
        {scholarship.category.join(", ")}
      </p>

      <p>
        <strong>Income Limit :</strong>{" "}
        ₹{Number(
          scholarship.maxIncome
        ).toLocaleString()}
      </p>

      <a
        href={scholarship.officialLink}
        target="_blank"
        rel="noreferrer"
      >
        Apply Now
      </a>

    </div>

  ))}

    </div>

  </div>
);
}
export default Scholarships;