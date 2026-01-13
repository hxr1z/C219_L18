import React from 'react';

function Home() {
  return (
    <div className="container">
      {/* Replace src with your actual image path */}
      <img 
        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
        alt="Students" 
        className="hero-image" 
      />
      <h1>Home</h1>
      <p style={{ lineHeight: '1.6' }}>
        If you are excited by the latest technological advances and have a passion for problem-solving, 
        join us at RP School of Infocomm (SOI). We will help you discover your hidden technical skills 
        and nurture your creative digital dreams. We offer six diploma programmes across a wide range 
        of infocomm disciplines.
      </p>
    </div>
  );
}

export default Home;