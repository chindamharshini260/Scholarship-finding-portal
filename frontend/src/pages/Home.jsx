
import { useState } from "react";

import { useNavigate } from "react-router-dom";

function Home() {
  const navigate =
    useNavigate();
    const [search, setSearch] = useState("");
  return (
    <>
     
      <section className="hero">

  <div className="hero-left">

    <h1>
      Find Your Perfect Scholarship
    </h1>

    <p>
      Discover Government and
      Private Scholarships for
      Diploma, B.Tech,
      Degree and MBA students.
    </p>

    <div className="search-box">
 <input
  type="text"
  placeholder="Search scholarships..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      navigate(
        `/scholarships?search=${search}`
      );
    }
  }}
/>
</div>

    <div className="hero-buttons">
<button
  className="hero-btn"
  onClick={() =>
    navigate("/scholarships")
  }
>
  Explore Scholarships
</button>

<button
  className="hero-btn2"
  onClick={() =>
    navigate("/eligibility")
  }
>
  Check Eligibility
</button>
    </div>

  </div>

  <div className="hero-right">
    🎓
  </div>

</section>
<div className="stats">

  <div className="stat-card">
    <h2>500+</h2>
    <p>Scholarships</p>
  </div>

  <div className="stat-card">
    <h2>100+</h2>
    <p>Providers</p>
  </div>

  <div className="stat-card">
    <h2>95%</h2>
    <p>Student Satisfaction</p>
  </div>

</div>


<section className="featured">
  <h2>Popular Scholarships</h2>

  <div className="featured-grid">
    <div className="featured-card">
      🎓 Pragati Scholarship
    </div>

    <div className="featured-card">
      ♿ Saksham Scholarship
    </div>

    <div className="featured-card">
      🏆 PM Yasasvi Scholarship
    </div>

 
    <div className="featured-card">
  📚 National Scholarship Portal
</div>
  </div>
</section>
      

      <section className="categories">
        <h2>Popular Categories</h2>

        <div className="category-grid">
          <div
  className="category-card"
  onClick={() =>
    navigate("/scholarships?search=B.Tech")
  }
>
  🎓 Engineering
</div>



<div
  className="category-card"
  onClick={() =>
    navigate("/scholarships?search=diploma")
  }
>
  📚 Diploma
</div>

<div
  className="category-card"
  onClick={() =>
    navigate("/scholarships?search=female")
  }
>
  👩 Women
</div>

<div
  className="category-card"
  onClick={() =>
    navigate("/scholarships?search=merit")
  }
>
  🏆 Merit Based
</div>
        </div>
      </section>
    </>
  );
}

export default Home;