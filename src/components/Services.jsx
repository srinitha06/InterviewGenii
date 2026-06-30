import React from "react";
import "./services.css";
import { FaFileAlt, FaChalkboardTeacher, FaCode, FaComments, FaUserCheck, FaBrain } from "react-icons/fa";

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        {/* Intro / Header Section */}
        <div className="services-intro">
          <div className="services-content">
            <h2>Our Services</h2>
            <p>
            Elevate your interview skills with our curated services designed to boost your confidence and performance.

            </p>
            <button className="explore-btn">Explore All Our Services</button>
          </div>
          <div className="services-image">
            {/* You can add an image here if desired */}
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          <div className="service-card">
            <FaFileAlt className="service-icon" />
            <h3>Resume Review</h3>
            <p>Professional feedback and formatting guidance.</p>
          </div>
          <div className="service-card">
            <FaChalkboardTeacher className="service-icon" />
            <h3>Interview Preperation</h3>
            <p>Personalized strategies to tackle interview challenges.</p>
          </div>
          <div className="service-card">
            < FaCode className="service-icon" />
            <h3>Technical Mock Interview</h3>
            <p>Practice technical rounds with expert feedback.</p>
          </div>
          <div className="service-card">
            < FaUserCheck className="service-icon" />
            <h3>Behavioural Interview</h3>
            <p>Master storytelling with STAR method and behavioral techniques.</p>
          </div>
          <div className="service-card">
            < FaComments className="service-icon" />
            <h3>Communication Skill</h3>
            <p>Improve verbal clarity, articulation, and confidence.</p>
          </div>
          <div className="service-card">
            <FaBrain className="service-icon" />
            <h3>AI-Based Self Analysis</h3>
            <p>Get insights from AI-driven assessments and feedback.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;