import React from 'react';
import '../../App.css' // Use this for styling differences

      const ClassicalTemplate = ({ profile }) => (
  <div className="template classical">
    <h1>{profile.name}</h1>
    <h3>{profile.role}</h3>

    <section>
      <h2>About Me</h2>
      <p>{profile.summary}</p>
    </section>

    <section>
      <h2>Contact</h2>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Phone:</strong> {profile.phone}</p>
      <p><strong>Location:</strong> {profile.location}</p>
    </section>

    <section>
      <h2>Skills</h2>
      <ul>
        {profile.skills?.split(',').map((skill, index) => (
          <li key={index}>{skill.trim()}</li>
        ))}
      </ul>
    </section>

    <section>
      <h2>Experience</h2>
      <p>{profile.experience}</p>
    </section>

    <section>
      <h2>Education</h2>
      <p>{profile.education}</p>
    </section>
  </div>
);

       const ModernTemplate = ({ profile }) => (
  <div className="template modern">
    <div className="modern-header">
      <h1>{profile.name}</h1>
      <h4>{profile.role}</h4>
    </div>

    <div className="modern-body">
      <p className="summary">{profile.summary}</p>

      <div className="info-block">
        <h3>📞 Contact</h3>
        <p>{profile.email}</p>
        <p>{profile.phone}</p>
        <p>{profile.location}</p>
      </div>

      <div className="info-block">
        <h3>🧠 Skills</h3>
        <p>{profile.skills}</p>
      </div>

      <div className="info-block">
        <h3>💼 Experience</h3>
        <p>{profile.experience}</p>
      </div>

      <div className="info-block">
        <h3>🎓 Education</h3>
        <p>{profile.education}</p>
      </div>
    </div>
  </div>
);

export default {
  classical: ClassicalTemplate,
  modern: ModernTemplate,
};
