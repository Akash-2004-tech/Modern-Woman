import "./NewsBlog.css";

const NewsBlog = () => {
  return (
    <section className="news">
      <div className="news-header">
        <span className="news-tag">NEWS UPDATE</span>
        <h2>Latest News & Blogs</h2>
      </div>

      <div className="news-wrapper">
        <button className="nav-btn left">&#10094;</button>

        <div className="news-cards">
          <div className="news-image">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaI2X0s2Lm-zMUD8uw-_4V0u2w0D9dbiOIKg&s"
              alt="blog"
            />
          </div>

          <div className="news-content">
            <span className="category">BEAUTY / SKIN CARE</span>
            <h3>Working Together, To Create Something Unique</h3>
            <p className="date">August 22, 2023</p>
            <p className="desc">
              Etiam id euismod odio. Ut euismod sem a lacus fringilla hendrerit.
              Facilisis orci a arcu turpis.
            </p>

            <div className="btn-group">
              <button className="btn dark">View Detailed</button>
              <button className="btn light">View More Blog</button>
            </div>
          </div>

          <div className="news-image">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF9Ii3CAqUnkHQtX2-Dv9rMcXzcp_r4r4NtQ&s"
              alt="blog"
            />
          </div>

          <div className="news-image">
            <img
              src="https://plus.unsplash.com/premium_photo-1677526496932-1b4bddeee554?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGlwc3RpY2t8ZW58MHx8MHx8fDA%3D"
              alt="blog"
            />
          </div>
        </div>

        <button className="nav-btn right">&#10095;</button>
      </div>
    </section>
  );
};

export default NewsBlog;
