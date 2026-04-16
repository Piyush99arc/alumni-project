import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaUsers,
  FaEnvelope,
  FaBriefcase,
  FaSignOutAlt,
  FaInfoCircle,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaSearch,
} from 'react-icons/fa';
import Notifications from './Notifications';
import { userAPI, jobAPI } from '../services/api';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    try {
      setSearchLoading(true);
      const [usersRes, jobsRes] = await Promise.all([
        userAPI.searchUsers(query).catch(() => ({ data: { users: [] } })),
        jobAPI.searchJobs(query).catch(() => ({ data: { jobs: [] } })),
      ]);

      const users = (usersRes.data.users || []).map((u) => ({
        ...u,
        type: 'user',
      }));
      const jobs = (jobsRes.data.jobs || []).map((j) => ({
        ...j,
        type: 'job',
      }));

      const combined = [...users, ...jobs];
      setSearchResults(combined);
      setShowSearchResults(true);
    } catch (err) {
      console.error('Search error:', err);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    handleSearch(value);
  };

  const handleResultClick = (result) => {
    if (result.type === 'user') {
      navigate(`/profile/${result._id}`);
    } else if (result.type === 'job') {
      navigate(`/jobs`);
    }
    setSearchQuery('');
    setSearchResults([]);
    setShowSearchResults(false);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    onLogout();
    navigate('/login');
  };

  const toggleMenu = () => setMenuOpen((open) => !open);
  const collapseMenu = () => setMenuOpen(false);

  // Separate users and jobs for better display
  const userResults = searchResults.filter((r) => r.type === 'user');
  const jobResults = searchResults.filter((r) => r.type === 'job');

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/home" className="navbar-brand" onClick={collapseMenu}>
          <img
            src="/spu-logo.png"
            alt="SPU Alumni Connect"
            className="brand-logo-img"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span className="brand-icon">🎓</span>
          <div className="brand-copy">
            <span className="brand-name">Alumni Connect</span>
            <span className="brand-subtitle">Network · Discover · Grow</span>
          </div>
        </Link>

        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`navbar-links-wrapper ${menuOpen ? 'open' : ''}`}>
          <div className="navbar-search-container">
            <div className="navbar-search">
              <FaSearch className="search-icon" />
              <input
                type="search"
                placeholder="Search alumni, jobs, events..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => searchResults.length > 0 && setShowSearchResults(true)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchResults([]);
                    setShowSearchResults(false);
                  }}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            {showSearchResults && searchResults.length > 0 && (
              <div className="search-results-dropdown">
                {searchLoading ? (
                  <div className="search-loading">
                    <div className="mini-spinner"></div>
                    Searching...
                  </div>
                ) : (
                  <>
                    {/* Users Section */}
                    {userResults.length > 0 && (
                      <div className="search-section">
                        <div className="section-header">
                          <FaUsers /> People
                        </div>
                        {userResults.map((result) => (
                          <div
                            key={result._id}
                            className="search-result-item user-result"
                            onClick={() => handleResultClick(result)}
                          >
                            <img
                              src={result.profilePicture}
                              alt={result.firstName}
                              className="result-avatar"
                            />
                            <div className="result-info">
                              <p className="result-name">
                                {result.firstName} {result.lastName}
                              </p>
                              <p className="result-headline">{result.headline}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Jobs Section */}
                    {jobResults.length > 0 && (
                      <div className="search-section">
                        <div className="section-header">
                          <FaBriefcase /> Jobs
                        </div>
                        {jobResults.map((result) => (
                          <div
                            key={result._id}
                            className="search-result-item job-result"
                            onClick={() => handleResultClick(result)}
                          >
                            <div className="job-icon-placeholder">
                              <FaBriefcase />
                            </div>
                            <div className="result-info">
                              <p className="result-name">{result.title}</p>
                              <p className="result-company">
                                {result.company} • {result.location}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="navbar-links">
            <NavLink
              to="/home"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={collapseMenu}
            >
              <FaHome /> Home
            </NavLink>
            <NavLink
              to="/connections"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={collapseMenu}
            >
              <FaUsers /> Connections
            </NavLink>
            <NavLink
              to="/jobs"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={collapseMenu}
            >
              <FaBriefcase /> Jobs
            </NavLink>
            <NavLink
              to="/messages"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={collapseMenu}
            >
              <FaEnvelope /> Messages
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={collapseMenu}
            >
              <FaInfoCircle /> About
            </NavLink>
          </div>
        </div>

        <div className="navbar-actions">
          <Notifications />
          <Link to="/profile" className="user-pill" onClick={collapseMenu}>
            {user?.profilePicture ? (
              <img src={user.profilePicture} alt={user.firstName} className="user-avatar" />
            ) : (
              <FaUserCircle className="user-avatar-icon" />
            )}
            <div>
              <span>{user?.firstName || 'Profile'}</span>
              <small>{user?.role ? user.role.toUpperCase() : 'MEMBER'}</small>
            </div>
          </Link>
          <button className="logout-button" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
