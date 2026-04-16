import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import './Profile.css';

function Profile({ user: currentUser }) {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [filePreview, setFilePreview] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile();
      setUser(response.data.user);
      setFormData(response.data.user);
    } catch (err) {
      setError('Failed to load profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    try {
      const payload = new FormData();
      payload.append('firstName', formData.firstName || '');
      payload.append('lastName', formData.lastName || '');
      payload.append('bio', formData.bio || '');
      payload.append('headline', formData.headline || '');
      payload.append('location', formData.location || '');
      payload.append('department', formData.department || '');
      payload.append('graduationYear', formData.graduationYear || '');
      if (selectedFile) {
        payload.append('profilePicture', selectedFile);
      }

      const response = await userAPI.updateProfile(payload);
      setUser(response.data.user);
      setFormData(response.data.user);
      setSelectedFile(null);
      setFilePreview('');
      setIsEditing(false);
    } catch (err) {
      setError('Failed to update profile');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-container">
      <div className="container page-content">
        <div className="page-header">
          <div>
            <span className="page-label">Your Profile</span>
            <h1>Personalize your alumni profile.</h1>
            <p className="page-description">
              Keep your experience, skills, and professional story up to date for better connections.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="section-panel">
          <div className="profile-card">
            <div className="profile-header">
              <img
                src={user?.profilePicture}
                alt={user?.firstName}
                className="profile-picture"
              />
              <div className="profile-info">
                <h1>
                  {user?.firstName} {user?.lastName}
                </h1>
                <p className="headline">{user?.headline}</p>
                {user?.location && <p className="location">📍 {user.location}</p>}
              </div>
            </div>

            {isEditing ? (
              <div className="edit-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Profile Photo</label>
                    <input
                      type="file"
                      name="profilePicture"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    {filePreview ? (
                      <img src={filePreview} alt="Preview" className="preview-image" />
                    ) : (
                      user?.profilePicture && (
                        <img
                          src={user.profilePicture}
                          alt={user.firstName}
                          className="preview-image"
                        />
                      )
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Bio</label>
                    <textarea
                      name="bio"
                      value={formData.bio || ''}
                      onChange={handleChange}
                      placeholder="Tell us about yourself"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Headline</label>
                    <input
                      type="text"
                      name="headline"
                      value={formData.headline || ''}
                      onChange={handleChange}
                      placeholder="Your professional headline"
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location || ''}
                      onChange={handleChange}
                      placeholder="City, Country"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department || ''}
                      onChange={handleChange}
                      placeholder="Your department"
                    />
                  </div>
                  <div className="form-group">
                    <label>Graduation Year</label>
                    <input
                      type="number"
                      name="graduationYear"
                      value={formData.graduationYear || ''}
                      onChange={handleChange}
                      placeholder="YYYY"
                    />
                  </div>
                </div>

                <button className="save-btn" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            ) : (
              <div className="profile-details">
                {user?.bio && (
                  <div className="detail-section">
                    <h3>About</h3>
                    <p>{user.bio}</p>
                  </div>
                )}

                {user?.skills && user.skills.length > 0 && (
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

                {user?.experience && user.experience.length > 0 && (
                  <div className="detail-section">
                    <h3>Experience</h3>
                    {user.experience.map((exp, idx) => (
                      <div key={idx} className="experience-item">
                        <h4>{exp.title}</h4>
                        <p className="company">{exp.company}</p>
                        <p className="date">
                          {exp.startDate && new Date(exp.startDate).getFullYear()}{' '}
                          {!exp.currentlyWorking && exp.endDate &&
                            `- ${new Date(exp.endDate).getFullYear()}`}
                          {exp.currentlyWorking && ' - Present'}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
