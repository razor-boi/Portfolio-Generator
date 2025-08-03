import React from 'react';
import '../App.css';

      const TemplateSelector = ({ onSelect }) => {
  const templates = [
    { id: 1, name: "Classic", color: "#3498db" },
    { id: 2, name: "Modern", color: "#2ecc71" },
  ];

  return (
    <div className="container">
      <h2>Select a Portfolio Template</h2>
      <div className="template-row">
        {templates.map((template) => (
          <div
            key={template.id}
            className="template-card"
            style={{ backgroundColor: template.color }}
            onClick={() => onSelect(template)}
          >
            <h3>{template.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
