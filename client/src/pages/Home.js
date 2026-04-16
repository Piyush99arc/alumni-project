import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaSearch,
  FaBriefcase,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaHeart,
  FaRocket,
  FaGlobe,
  FaHandsHelping,
} from 'react-icons/fa';
import './Home.css';

function Home() {

  const stats = [
    { label: 'Alumni Members', value: '25,000+' },
    { label: 'Global Network', value: '120+' },
    { label: 'Success Stories', value: '8,500+' },
    { label: 'Active Events', value: '300+' },
  ];

  const features = [
    {
      icon: <FaSearch />,
      title: 'Alumni Directory',
      description: 'Find and connect with alumni across industries and locations.',
    },
    {
      icon: <FaBriefcase />,
      title: 'Opportunities',
      description: 'Discover jobs, internships, and mentorship openings.',
    },
    {
      icon: <FaChalkboardTeacher />,
      title: 'Mentorship',
      description: 'Get guidance from experienced alumni and peers.',
    },
    {
      icon: <FaCalendarAlt />,
      title: 'Events',
      description: 'Join webinars, meetups, and networking events.',
    },
  ];

  const featuredAlumni = [
    { name: 'Priya Sharma', role: 'Product Manager', location: 'London, UK' },
    { name: 'James Wilson', role: 'Software Engineer', location: 'New York, USA' },
    { name: 'Maria Garcia', role: 'Business Analyst', location: 'Toronto, Canada' },
    { name: 'Daniel Kim', role: 'Design Lead', location: 'Seoul, South Korea' },
  ];

  const events = [
    { title: 'Building a Future-Ready Career', date: 'May 12, 2026', type: 'Webinar' },
    { title: 'Global Alumni Meet 2026', date: 'Jun 08, 2026', type: 'Networking' },
    { title: 'Resume & LinkedIn Masterclass', date: 'Jul 03, 2026', type: 'Workshop' },
  ];

  const values = [
    { icon: <FaHeart />, label: 'Community First' },
    { icon: <FaRocket />, label: 'Career Growth' },
    { icon: <FaGlobe />, label: 'Global Reach' },
    { icon: <FaHandsHelping />, label: 'Lifelong Support' },
  ];

  return (
    <div className="home-page">
      <div className="hero-panel">
        <div className="hero-copy">
          <div className="eyebrow">STRONG ROOTS. ENDLESS POSSIBILITIES.</div>
          <h1>Stay Connected. Create Impact.</h1>
          <p>
            Join a thriving global community of alumni, students, and faculty.
            Network, find opportunities, and build meaningful professional
            relationships.
          </p>
          <div className="hero-actions">
            <Link to="/connections" className="btn btn-primary">
              Join the Community
            </Link>
            <Link to="/jobs" className="btn btn-secondary">
              Explore Directory
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map((item) => (
              <div key={item.label} className="hero-stat-card">
                <span className="stat-value">{item.value}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-illustration">
          <div className="hero-card">
            <div className="hero-card-header">
              <span>Community Spotlight</span>
              <span className="hero-chip">New</span>
            </div>
            <div className="hero-card-body">
              <h2>Upcoming networking gala</h2>
              <p>Connect with top alumni leaders and build your global network.</p>
            </div>
            <div className="hero-card-footer">
              <div>May 12, 2026</div>
              <button className="btn btn-sm">Register</button>
            </div>
          </div>
          <div className="badge-grid">
            <div className="badge badge-1">Alumni Directory</div>
            <div className="badge badge-2">Mentorship</div>
            <div className="badge badge-3">Events</div>
          </div>
        </div>
      </div>

      <section className="section section-cards">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="section section-columns">
        <div className="card-block card-block-large">
          <div className="section-heading">
            <div>
              <span className="section-label">Alumni Directory</span>
              <h2>Connect with alumni around the world.</h2>
            </div>
            <Link to="/connections" className="link-button">
              View All
            </Link>
          </div>
          <div className="profile-grid">
            {featuredAlumni.map((alumni) => (
              <div key={alumni.name} className="profile-card">
                <div className="profile-avatar">{alumni.name.charAt(0)}</div>
                <div>
                  <h4>{alumni.name}</h4>
                  <p>{alumni.role}</p>
                  <span>{alumni.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-block card-block-small">
          <div className="section-heading">
            <div>
              <span className="section-label">Upcoming Events</span>
              <h2>Stay active with expert-led events.</h2>
            </div>
            <Link to="/events" className="link-button">
              View Events
            </Link>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <div key={event.title} className="event-item">
                <span className="event-type">{event.type}</span>
                <h4>{event.title}</h4>
                <p>{event.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-values">
        <div className="section-heading center-heading">
          <div>
            <span className="section-label">What We Do</span>
            <h2>Empowering communities, shaping futures.</h2>
          </div>
        </div>
        <div className="values-grid">
          {values.map((value) => (
            <div key={value.label} className="value-card">
              <div className="value-icon">{value.icon}</div>
              <h4>{value.label}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-cta-banner">
        <div>
          <h2>Join our community and unlock your next opportunity.</h2>
          <p>Build connections, access resources, and grow with alumni across the globe.</p>
        </div>
        <Link to="/connections" className="btn btn-primary">
          Join Our Community
        </Link>
      </section>
    </div>
  );
}

export default Home;
