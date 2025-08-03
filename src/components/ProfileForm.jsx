import React, { useState } from 'react';

const ProfileForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    summary: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    experience: "",
    education: "",
    projects: "",
    image: ""
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Enter Your Portfolio Info</h2>

      <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
      <input name="role" placeholder="Role (e.g. Frontend Developer)" value={formData.role} onChange={handleChange} required />
      <textarea name="summary" placeholder="Brief Summary" value={formData.summary} onChange={handleChange} />

      <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
      <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />

      <input name="skills" placeholder="Skills (comma-separated)" value={formData.skills} onChange={handleChange} />
      <textarea name="experience" placeholder="Experience" value={formData.experience} onChange={handleChange} />
      <textarea name="education" placeholder="Education" value={formData.education} onChange={handleChange} />
      <textarea name="projects" placeholder="Projects (write a few lines)" value={formData.projects} onChange={handleChange} />

      <input name="image" placeholder="Profile Image URL (optional)" value={formData.image} onChange={handleChange} />

      <button type="submit">Generate Portfolio</button>
    </form>
  );
};

export default ProfileForm;
