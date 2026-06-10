import React from 'react'
import { FaCode, FaReact, FaPalette } from "react-icons/fa";

function Services() {
  return (
    <div className="services">

      <h1>Our Services</h1>

      <div className="card-container">

        <div className="card">
            <FaCode className="icon" />
            <h3>Web Development</h3>
            <p>
                Build modern and responsive websites.
            </p>
        </div>

        <div className="card">
            <FaReact className="icon" />
            <h3>React Applications</h3>
            <p>
                Develop fast Single Page Applications.
            </p>
        </div>

        <div className="card">
            <FaPalette className="icon" />
            <h3>UI Design</h3>
            <p>
                 Create attractive user interfaces.
            </p>
        </div>

      </div>

    </div>
  );
}

export default Services;
