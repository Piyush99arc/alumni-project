import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import './Admin.css';

function Admin() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalJobs: 0,
    totalConnections: 0,
  });
  const [users, setUsers] = useState([]);
  const [newStats, setNewStats] = useState({
    totalUsers: '',
    totalPosts: '',
    totalJobs: '',
    totalConnections: '',
  });
  const [statusMessage, setStatusMessage] = useState('');
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'user',
    bio: '',
    headline: '',
    location: '',
    department: '',
    graduationYear: '',
    skills: '',
    profilePicture: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    const savedStats = localStorage.getItem('adminStats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (error) {
        console.error('Error parsing saved admin stats:', error);
      }
    }

    // Fetch all users
    const fetchUsers = async () => {
      try {
        const response = await userAPI.getAllUsers();
        if (response.data.success) {
          setUsers(response.data.users.map(u => ({
            id: u._id,
            name: `${u.firstName} ${u.lastName}`,
            email: u.email,
            role: u.role,
          })));
        }
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    fetchUsers();
  }, [navigate]);

  const handleStatChange = (e) => {
    setNewStats({
      ...newStats,
      [e.target.name]: e.target.value,
    });
  };

  const handleStatsSubmit = (e) => {
    e.preventDefault();

    const updatedStats = {
      totalUsers: Number(newStats.totalUsers) || 0,
      totalPosts: Number(newStats.totalPosts) || 0,
      totalJobs: Number(newStats.totalJobs) || 0,
      totalConnections: Number(newStats.totalConnections) || 0,
    };

    setStats(updatedStats);
    localStorage.setItem('adminStats', JSON.stringify(updatedStats));
    setStatusMessage('Dashboard totals saved successfully.');

    setNewStats({
      totalUsers: '',
      totalPosts: '',
      totalJobs: '',
      totalConnections: '',
    });
  };

  const handleNewUserChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const response = await userAPI.createUser(newUser);
      if (response.data.success) {
        alert('User created successfully');
        const newUserData = response.data.user;
        setUsers(prev => [...prev, {
          id: newUserData.id,
          name: `${newUserData.firstName} ${newUserData.lastName}`,
          email: newUserData.email,
          role: newUserData.role,
        }]);
        setNewUser({ firstName: '', lastName: '', email: '', password: '', role: 'user' });
      }
    } catch (error) {
      alert('Error creating user: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="admin-section">
        <h2>Set Dashboard Totals</h2>
        <p>
          No pre-filled numbers. Enter your own data below and click Save to
          load it.
        </p>
        <form onSubmit={handleStatsSubmit} className="admin-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Total Users</label>
              <input
                type="number"
                name="totalUsers"
                value={newStats.totalUsers}
                onChange={handleStatChange}
                placeholder="e.g. 0"
              />
            </div>
            <div className="form-group">
              <label>Total Posts</label>
              <input
                type="number"
                name="totalPosts"
                value={newStats.totalPosts}
                onChange={handleStatChange}
                placeholder="e.g. 0"
              />
            </div>
            <div className="form-group">
              <label>Total Jobs</label>
              <input
                type="number"
                name="totalJobs"
                value={newStats.totalJobs}
                onChange={handleStatChange}
                placeholder="e.g. 0"
              />
            </div>
            <div className="form-group">
              <label>Total Connections</label>
              <input
                type="number"
                name="totalConnections"
                value={newStats.totalConnections}
                onChange={handleStatChange}
                placeholder="e.g. 0"
              />
            </div>
          </div>
          <button type="submit" className="auth-button">
            Save Stats
          </button>
          {statusMessage && (
            <div className="status-message">{statusMessage}</div>
          )}
        </form>

        <div className="admin-stats">
          <div className="stat-card">
            <h3>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalPosts}</h3>
            <p>Total Posts</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalJobs}</h3>
            <p>Total Jobs</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalConnections}</h3>
            <p>Total Connections</p>
          </div>
        </div>
      </div>

      <div className="admin-section">
        <h2>Add Users Manually</h2>
        <p>Use this form to add users from scratch.</p>
        <form onSubmit={handleAddUser} className="admin-form">
          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={newUser.firstName}
                onChange={handleNewUserChange}
                placeholder="First name"
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={newUser.lastName}
                onChange={handleNewUserChange}
                placeholder="Last name"
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={newUser.email}
                onChange={handleNewUserChange}
                placeholder="user@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={newUser.password}
                onChange={handleNewUserChange}
                placeholder="Password"
                required
              />
            </div>
            <div className="form-group">
              <label>Headline</label>
              <input
                type="text"
                name="headline"
                value={newUser.headline}
                onChange={handleNewUserChange}
                placeholder="Job title or headline"
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                value={newUser.department}
                onChange={handleNewUserChange}
                placeholder="Department"
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={newUser.location}
                onChange={handleNewUserChange}
                placeholder="Location"
              />
            </div>
            <div className="form-group">
              <label>Graduation Year</label>
              <input
                type="number"
                name="graduationYear"
                value={newUser.graduationYear}
                onChange={handleNewUserChange}
                placeholder="2025"
              />
            </div>
            <div className="form-group">
              <label>Skills</label>
              <input
                type="text"
                name="skills"
                value={newUser.skills}
                onChange={handleNewUserChange}
                placeholder="Comma separated skills"
              />
            </div>
            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={newUser.bio}
                onChange={handleNewUserChange}
                placeholder="Short profile summary"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Profile Picture URL</label>
              <input
                type="text"
                name="profilePicture"
                value={newUser.profilePicture}
                onChange={handleNewUserChange}
                placeholder="https://..."
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select
                name="role"
                value={newUser.role}
                onChange={handleNewUserChange}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          <button type="submit" className="auth-button">
            Add Alumni
          </button>
        </form>

        <div className="user-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} style={{ textAlign: 'center', padding: '1rem' }}>
                    No users added yet. Use the form above to start.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Admin;