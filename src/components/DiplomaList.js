import React from 'react';
import { useParams } from 'react-router-dom';

function DiplomaList() {
  // We can determine which category to show based on the URL or Props
  // But since we are doing simple routing, let's just make two separate list components 
  // inside App.js or handle logic here. Let's do the simple way:
  
  return null; // Not used directly, see App.js configuration below
}

export const ITDiplomas = () => (
  <div>
    <h2>Information Technology Diploma</h2>
    <div className="diploma-list">
      <div className="card">C218 | UI/UX Design for Apps</div>
      <div className="card">C346 | Mobile App Development</div>
    </div>
  </div>
);

export const FintechDiplomas = () => (
  <div>
    <h2>Financial Technology Diploma</h2>
    <div className="diploma-list">
      <div className="card">C250 | Financial Analysis</div>
      <div className="card">C251 | Blockchain Engineering</div>
    </div>
  </div>
);