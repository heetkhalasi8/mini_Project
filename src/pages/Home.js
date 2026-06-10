import React from 'react'

function Home() {
  return (
  <>
    <div className="hero">
      <h1>Welcome to My React SPA</h1>

      <p>
        A Single Page Application built using React Router.
      </p>

      <button>Get Started</button>
    </div>

    <div className="features">

      <h2>Why Choose Us?</h2>

      <div className="feature-container">

        <div className="feature-box">
          <h3>Fast</h3>
          <p>Built using modern React technologies.</p>
        </div>

        <div className="feature-box">
          <h3>Responsive</h3>
          <p>Works smoothly on desktop and mobile devices.</p>
        </div>

        <div className="feature-box">
          <h3>User Friendly</h3>
          <p>Simple navigation and attractive design.</p>
        </div>

      </div>

    </div>
  </>
);
}

export default Home;
