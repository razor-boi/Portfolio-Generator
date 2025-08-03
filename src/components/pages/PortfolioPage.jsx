import React from 'react';
import '../styles/Portfolio.css'; // Import your CSS styles

const PortfolioPage = ({ profile, template }) => {
  return (
    <div className="portfolio-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <h1>{profile?.name || 'Your Name'}</h1>
        <h2>{profile?.title || 'Your Title / Role'}</h2>
        {profile?.image && <img src={URL.createObjectURL(profile.image)} alt="Profile" />}
      </section>

      {/* ABOUT ME */}
      <section className="about-section">
        <h2>About Me</h2>
        <p>{profile?.about || 'Tell us something about yourself.'}</p>
      </section>

      {/* SKILLS */}
      <section className="skills-section">
        <h2>Skills</h2>
       <ul>
  {(typeof profile?.skills === "string"
    ? profile.skills.split(",")
    : profile.skills || []
  ).map((skill, i) => (
    <li key={i}>{skill.trim()}</li>
  ))}
</ul>

      </section>

      {/* SERVICES */}
      <section className="services-section">
        <h2>Services</h2>
        <p>{profile?.services || 'Mention services you offer.'}</p>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio-section">
        <h2>My Work</h2>
        <div className="portfolio-items">
          {/* You can map projects here */}
          <div className="portfolio-item">Project 1</div>
          <div className="portfolio-item">Project 2</div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <h2>Testimonials</h2>
        <blockquote>
          "Great work!" — A Client
        </blockquote>
      </section>

      {/* BLOG */}
      <section className="blog-section">
        <h2>Latest Blog Posts</h2>
        <article>
          <h3>Post Title</h3>
          <p>A brief intro to the blog post.</p>
        </article>
      </section>

      {/* CONTACT */}
      <section className="contact-section">
        <h2>Contact Me</h2>
        <p>Email: {profile?.email || 'you@example.com'}</p>
        <p>Phone: {profile?.phone || '123-456-7890'}</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile?.name || 'Your Name'} — All Rights Reserved</p>
      </footer>

    </div>
  );
};

export default PortfolioPage;
