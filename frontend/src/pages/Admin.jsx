import { useState, useEffect } from "react";
import axios from "axios";

function Admin() {
  const [title, setTitle] = useState("");
  const [provider, setProvider] = useState("");
  const [amount, setAmount] = useState("");
  const [officialLink, setOfficialLink] =
    useState("");
const [course, setCourse] =
  useState([]);

const [category, setCategory] =
  useState([]);

const [gender, setGender] =
  useState([]);

const [maxIncome,
  setMaxIncome] =
  useState("");

const [minPercentage,
  setMinPercentage] =
  useState("");
  const [scholarships, setScholarships] =
    useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);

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

 const saveScholarship =
  async () => {

    if (isEditing) {

     await axios.put(
  `http://localhost:5000/api/scholarships/${editingId}`,
  {
    title,
    provider,
    amount,
    course,
category,
    gender,
    maxIncome,
    minPercentage,
    officialLink,
  }
);
      setIsEditing(false);
      setEditingId(null);

      alert(
        "Scholarship Updated!"
      );

    } else {

      await axios.post(
  "http://localhost:5000/api/scholarships",
  {
    title,
    provider,
    amount,
    course: [course],
    category: [category],
    gender,
    maxIncome,
    minPercentage,
    officialLink,
  }
);

      alert(
        "Scholarship Added!"
      );
    }

   

    setTitle("");
setProvider("");
setAmount("");
setCourse("");
setCategory("");
setGender("");
setMaxIncome("");
setMinPercentage("");
setOfficialLink("");
    fetchScholarships();
  };

  const deleteScholarship =
    async (id) => {
      await axios.delete(
        `http://localhost:5000/api/scholarships/${id}`
      );

      fetchScholarships();
    };

  const editScholarship =
  (scholarship) => {

    setEditingId(
      scholarship._id
    );

    setIsEditing(true);

    setTitle(
      scholarship.title
    );

    setProvider(
      scholarship.provider
    );

    setAmount(
      scholarship.amount
    );

    setCourse(
  scholarship.course || []
);

setCategory(
  scholarship.category || []
);

    setGender(
  scholarship.gender || []
);

    setMaxIncome(
      scholarship.maxIncome || ""
    );

    setMinPercentage(
      scholarship.minPercentage || ""
    );

    setOfficialLink(
      scholarship.officialLink
    );
};

const handleCourseChange =
  (e) => {
    const value =
      e.target.value;

    if (
      e.target.checked
    ) {
      setCourse([
        ...course,
        value,
      ]);
    } else {
      setCourse(
        course.filter(
          (item) =>
            item !== value
        )
      );
    }
  };

const handleCategoryChange =
  (e) => {
    const value =
      e.target.value;

    if (
      e.target.checked
    ) {
      setCategory([
        ...category,
        value,
      ]);
    } else {
      setCategory(
        category.filter(
          (item) =>
            item !== value
        )
      );
    }
  };

  const handleGenderChange =
  (e) => {
    const value =
      e.target.value;

    if (
      e.target.checked
    ) {
      setGender([
        ...gender,
        value,
      ]);
    } else {
      setGender(
        gender.filter(
          (item) =>
            item !== value
        )
      );
    }
  };

  return (
    <div className="admin-page">

      <h1>
        🎓 Scholarship Admin
      </h1>

      <div className="admin-card">

        <h2>
          ➕ Add Scholarship
        </h2>

        <input
          type="text"
          placeholder="Scholarship Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Provider"
          value={provider}
          onChange={(e) =>
            setProvider(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(
              e.target.value
            )
          }
        />

     <div className="option-group">

  <p className="option-title">
    Course
  </p>

  <label>
    <input
      type="checkbox"
      value="Diploma"
      onChange={handleCourseChange}
    />
    <span>Diploma</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="B.Tech"
      onChange={handleCourseChange}
    />
    <span>B.Tech</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="Degree"
      onChange={handleCourseChange}
    />
    <span>Degree</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="MBA"
      onChange={handleCourseChange}
    />
    <span>MBA</span>
  </label>

</div>

<div className="option-group">

  <p className="option-title">
    Category
  </p>

  <label>
    <input
      type="checkbox"
      value="General"
      onChange={handleCategoryChange}
    />
    <span>General</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="OBC"
      onChange={handleCategoryChange}
    />
    <span>OBC</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="SC"
      onChange={handleCategoryChange}
    />
    <span>SC</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="ST"
      onChange={handleCategoryChange}
    />
    <span>ST</span>
  </label>

</div>

<div className="option-group">

  <p className="option-title">
    Gender
  </p>

  <label>
    <input
      type="checkbox"
      value="Male"
      onChange={handleGenderChange}
    />
    <span>Male</span>
  </label>

  <label>
    <input
      type="checkbox"
      value="Female"
      onChange={handleGenderChange}
    />
    <span>Female</span>
  </label>

</div>

<input
  type="number"
  placeholder="Maximum Income"
  value={maxIncome}
  onChange={(e) =>
    setMaxIncome(
      e.target.value
    )
  }
/>

<input
  type="number"
  placeholder="Minimum Percentage"
  value={minPercentage}
  onChange={(e) =>
    setMinPercentage(
      e.target.value
    )
  }
/>

        <input
          type="text"
          placeholder="Official Apply URL"
          value={officialLink}
          onChange={(e) =>
            setOfficialLink(
              e.target.value
            )
          }
        />

        <button
          onClick={
            saveScholarship
          }
        >
          Save Scholarship
        </button>

      </div>

      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Existing Scholarships
      </h2>

      <div className="scholarship-grid">

        {scholarships.map(
          (scholarship) => (
            <div
              className="admin-scholarship-card"
              key={
                scholarship._id
              }
            >

              <h3>
                {
                  scholarship.title
                }
              </h3>

              <p>
                {
                  scholarship.provider
                }
              </p>

              <p>
                ₹
                {
                  scholarship.amount
                }
              </p>

              <div className="button-group">

                <button
                  className="edit-btn"
                  onClick={() =>
                    editScholarship(
                      scholarship
                    )
                  }
                >
                  ✏ Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteScholarship(
                      scholarship._id
                    )
                  }
                >
                  🗑 Delete
                </button>

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default Admin;