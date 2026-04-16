import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1>About Alumni Portal</h1>
        <p>
          Alumni Portal is your modern community platform for building meaningful
          career connections, sharing updates, finding jobs, and staying in touch
          with fellow graduates.
        </p>

        <h2>Mission</h2>
        <p>
          Our mission is to empower alumni from all backgrounds with a digital
          space where they can network, mentor, and discover opportunities.
        </p>

        <h2>Core Features</h2>
        <ul>
          <li>Activity feed for posts and career highlights</li>
          <li>Direct messaging</li>
          <li>Job board and quick applications</li>
          <li>Connections and profile showcase</li>
        </ul>

        <h2>Get Involved</h2>
        <p>
          Add your profile details, engage with the community, follow career
          trends, and make a positive impact on the alumni network.
        </p>
      </div>
    </div>
  );
}

export default About;
