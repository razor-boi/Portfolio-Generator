import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import TemplateSelector from './components/TemplateSelector';
import ProfileForm from './components/ProfileForm';
import PortfolioPage from './components/pages/PortfolioPage';
import Navbar from './components/Navbar';
import templates from './components/templates/templates'; // Import templates
import './App.css'; // Ensure global styles are applied


const App = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const navigate = useNavigate();

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    navigate('/form');
  };

  const handleProfileSubmit = (data) => {
    setProfileData(data);
    navigate('/portfolio');
  };

  return (
    <>
      <Navbar /> {/* 🔥 Now the navbar is always visible at the top */}

      <Routes>
        <Route path="/" element={<TemplateSelector templates={templates} onSelect={handleTemplateSelect} />} />

        <Route
          path="/form"
          element={<ProfileForm onSubmit={handleProfileSubmit} />}
        />
        <Route
          path="/portfolio"
          element={
            <PortfolioPage
              profile={profileData}
              template={selectedTemplate}
            />
          }
        />
      </Routes>
    </>
  );
};

export default App;
