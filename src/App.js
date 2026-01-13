import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Diplomas from './pages/Diplomas';
import Register from './pages/Register';
import { ITDiplomas, FintechDiplomas } from './components/DiplomaList';

function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Nested Route for Diplomas */}
        <Route path="/diplomas" element={<Diplomas />}>
          {/* Index route shows when you first click Diplomas */}
          <Route index element={<h3>Select a diploma from above</h3>} />
          
          {/* Sub-routes */}
          <Route path="IT" element={<ITDiplomas />} />
          <Route path="fintech" element={<FintechDiplomas />} />
        </Route>

        <Route path="/register" element={<Register />} />
        
        {/* 404 */}
        <Route path="*" element={<h2 style={{textAlign:'center'}}>404 Not Found</h2>} />
      </Routes>

      <footer>
        &copy; 2024 | Republic Polytechnic
      </footer>
    </Router>
  );
}

export default App;