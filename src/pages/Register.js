import React from 'react';

function Register() {
  return (
    <div className="container">
      <h1>Register your interest</h1>
      <p>Please register the course you are interested!</p>
      
      <form onSubmit={(e) => { e.preventDefault(); alert("Registered!"); }}>
        <div>
          <label>Name:</label>
          <input type="text" placeholder="Enter your name" />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" placeholder="Enter your email" />
        </div>
        <div>
          <label>Course:</label>
          <input type="text" placeholder="Enter course name" />
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
}

export default Register;