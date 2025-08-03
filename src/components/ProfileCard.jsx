import React from 'react';
import '../../App.css';


const ProfileCard = ({ profile }) => {
  if (!profile) return null;

  return (
    <div className="profile-card">
      <div className="profile-header">
        <h1>{profile.name}</h1>
        <p>{profile.title}</p>
      </div>

      <div className="profile-section">
        <h2>Contact</h2>
        <p>Email: {profile.email}</p>
        <p>Phone: {profile.phone}</p>
        <p>Location: {profile.location}</p>
      </div>

      <div className="profile-section">
        <h2>Education</h2>
        <p>{profile.education}</p>
      </div>

      <div className="profile-section">
        <h2>Skills</h2>
        <ul>
          {profile.skills && profile.skills.split(',').map((skill, idx) => (
            <li key={idx}>{skill.trim()}</li>
          ))}
        </ul>
      </div>

      <div className="profile-section">
        <h2>Experience</h2>
        <p>{profile.experience}</p>
      </div>

      <div className="profile-section">
        <h2>Projects</h2>
        <p>{profile.projects}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
