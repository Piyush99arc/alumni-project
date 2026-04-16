import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { userAPI } from '../services/api';
import './UserProfile.css';

function UserProfile() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUserProfile = useCallback(async () => {
    try {
      setLoading(true);
      const response = await userAPI.getUserById(userId);
      setUser(response.data.user);
    } catch (err) {
      setError('Failed to load user profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUserProfile();
  }, [fetchUserProfile]);

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (error || !user) {
    return <div className="error-message">{error || 'User not found'}</div>;
  }

  return (
    <div className="user-profile-container">
      <div className="container page-content">
        <div className="page-header">
          <div>
            <span className="page-label">Alumni Profile</span>
            <h1>Explore alumni achievements and career details.</h1>
            <p className="page-description">
              View the professional story, experience, and expertise of fellow alumni.
            </p>
          </div>
        </div>

        <div className="section-panel">
          <div className="profile-card">
            <div className="profile-header">
              <img
                src={user.profilePicture}
                alt={user.firstName}
                className="profile-picture"
              />
              <div className="profile-info">
                <h1>
                  {user.firstName} {user.lastName}
                </h1>
                <p className="headline">{user.headline}</p>
                {user.location && <p className="location">📍 {user.location}</p>}
                {user.department && <p className="department">{user.department}</p>}
                {user.graduationYear && (
                  <p className="graduation">Class of {user.graduationYear}</p>
                )}
              </div>
            </div>

            <div className="profile-details">
              {user.bio && (
                <div className="detail-section">
                  <h3>About</h3>
                  <p>{user.bio}</p>
                </div>
              )}

              {user.skills && user.skills.length > 0 && (
                <div className="detail-section">
                  <h3>Skills</h3>
                  <div className="skills-list">
                    {user.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {user.experience && user.experience.length > 0 && (
                <div className="detail-section">
                  <h3>Experience</h3>
                  {user.experience.map((exp, idx) => (
                    <div key={idx} className="experience-item">
                      <h4>{exp.title}</h4>
                      <p className="company">{exp.company}</p>
                      <p className="date">
                        {exp.startDate &&
                          new Date(exp.startDate).getFullYear() +
                            ' ' +
                            (exp.endDate
                              ? '- ' + new Date(exp.endDate).getFullYear()
                              : '- Present')}
                      </p>
                      {exp.description && <p>{exp.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {user.education && user.education.length > 0 && (
                <div className="detail-section">
                  <h3>Education</h3>
                  {user.education.map((edu, idx) => (
                    <div key={idx} className="education-item">
                      <h4>{edu.school}</h4>
                      <p className="degree">
                        {edu.degree} in {edu.field}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
