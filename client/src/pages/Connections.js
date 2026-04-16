import React, { useState, useEffect, useCallback } from 'react';
import { connectionAPI, userAPI } from '../services/api';
import {
  FaSearch,
  FaTimes,
  FaFilter,
  FaChevronDown,
  FaUserCheck,
  FaUserPlus,
} from 'react-icons/fa';
import './Connections.css';

function Connections() {
  const [connections, setConnections] = useState([]);
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('connections');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  const fetchAllData = useCallback(async () => {
    try {
      setLoading(true);
      const [connectionsRes, requestsRes, usersRes] = await Promise.all([
        connectionAPI.getConnections(user.id),
        connectionAPI.getConnectionRequests(),
        userAPI.getAllUsers(),
      ]);
      setConnections(connectionsRes.data.connections || []);
      setRequests(requestsRes.data.requests || []);
      setUsers(usersRes.data.users || []);
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const handleSendRequest = async (userId) => {
    try {
      await connectionAPI.sendRequest({
        recipientId: userId,
        message: 'I would like to connect with you.',
      });
      alert('Connection request sent!');
      fetchAllData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  const handleAcceptRequest = async (requesterId) => {
    try {
      await connectionAPI.acceptRequest({ requesterId });
      fetchAllData();
    } catch (err) {
      alert('Failed to accept request');
    }
  };

  const handleRejectRequest = async (requesterId) => {
    try {
      await connectionAPI.rejectRequest({ requesterId });
      fetchAllData();
    } catch (err) {
      alert('Failed to reject request');
    }
  };

  const handleRemoveConnection = async (connectionId) => {
    try {
      await connectionAPI.removeConnection(connectionId);
      fetchAllData();
    } catch (err) {
      alert('Failed to remove connection');
    }
  };

  // Filter and sort data
  const filterAndSort = (data, isRequests = false) => {
    let filtered = data.filter((item) => {
      const searchStr =
        search(item, isRequests).toLowerCase();
      return searchStr.includes(searchQuery.toLowerCase());
    });

    // Apply department filter
    if (departmentFilter !== 'all') {
      filtered = filtered.filter((item) => {
        const dept = isRequests ? item.department : item.department;
        return dept === departmentFilter;
      });
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      if (sortBy === 'name') {
        const aName = isRequests
          ? `${a.firstName} ${a.lastName}`
          : `${a.firstName} ${a.lastName}`;
        const bName = isRequests
          ? `${b.firstName} ${b.lastName}`
          : `${b.firstName} ${b.lastName}`;
        return aName.localeCompare(bName);
      }
      return 0;
    });
  };

  const search = (item, isRequests = false) => {
    if (isRequests) {
      return `${item.firstName} ${item.lastName} ${item.headline || ''} ${
        item.department || ''
      }`;
    }
    return `${item.firstName} ${item.lastName} ${item.headline || ''} ${
      item.department || ''
    }`;
  };

  const filteredConnections = filterAndSort(connections);
  const filteredRequests = filterAndSort(requests, true);
  const filteredUsers = filterAndSort(users);

  const uniqueDepartments = [
    'all',
    ...new Set(users.map((u) => u.department).filter(Boolean)),
  ];

  return (
    <div className="connections-container">
      <div className="container page-content">
        <div className="page-header">
          <div>
            <span className="page-label">Alumni Directory</span>
            <h1>Connect with alumni across the globe.</h1>
            <p className="page-description">
              Explore your network, manage requests, and discover new connections in one polished alumni directory.
            </p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={() => setActiveTab('discover')}>
              <FaUserPlus /> Discover Alumni
            </button>
          </div>
        </div>

        <div className="section-panel">
          {/* Search and Filters */}
          <div className="search-filter-bar">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by name, headline, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button
                  className="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
              title="Toggle filters"
            >
              <FaFilter /> {showFilters ? 'Hide' : 'Show'} Filters
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="filters-panel">
              <div className="filter-group">
                <label>Department</label>
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="filter-select"
                >
                  {uniqueDepartments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="recent">Recent</option>
                </select>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'connections' ? 'active' : ''}`}
              onClick={() => setActiveTab('connections')}
            >
              <FaUserCheck className="tab-icon" />
              My Connections ({filteredConnections.length})
            </button>
            <button
              className={`tab ${activeTab === 'requests' ? 'active' : ''}`}
              onClick={() => setActiveTab('requests')}
            >
              <FaUserPlus className="tab-icon" />
              Requests ({filteredRequests.length})
            </button>
            <button
              className={`tab ${activeTab === 'discover' ? 'active' : ''}`}
              onClick={() => setActiveTab('discover')}
            >
              Discover ({filteredUsers.length})
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading-animation">
              <div className="spinner"></div>
              <p>Loading amazing connections...</p>
            </div>
          ) : (
            <>
              {activeTab === 'connections' && (
                <div className="users-grid">
                  {filteredConnections.length === 0 ? (
                    <div className="no-data">
                      <div className="empty-state-icon">👥</div>
                      <p>You haven't connected with anyone yet</p>
                      <button
                        className="btn btn-primary"
                        onClick={() => setActiveTab('discover')}
                      >
                        Start Connecting
                      </button>
                    </div>
                  ) : (
                    filteredConnections.map((conn, idx) => {
                      const otherUser =
                        conn.user1._id === user.id ? conn.user2 : conn.user1;
                      return (
                        <div
                          key={conn._id}
                          className="user-card"
                          style={{
                            animationDelay: `${idx * 0.05}s`,
                          }}
                        >
                          <div className="card-header">
                            <img
                              src={otherUser.profilePicture}
                              alt={otherUser.firstName}
                              className="user-pic"
                            />
                            <span className="connection-badge">Connected</span>
                          </div>
                          <h4>
                            {otherUser.firstName} {otherUser.lastName}
                          </h4>
                          <p className="headline">{otherUser.headline}</p>
                          <p className="department">{otherUser.department}</p>
                          <button
                            className="remove-btn"
                            onClick={() => handleRemoveConnection(conn._id)}
                          >
                            Remove Connection
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {activeTab === 'requests' && (
                <div className="users-grid">
                  {filteredRequests.length === 0 ? (
                    <div className="no-data">
                      <div className="empty-state-icon">📨</div>
                      <p>No pending requests</p>
                    </div>
                  ) : (
                    filteredRequests.map((req, idx) => (
                      <div
                        key={req._id}
                        className="user-card request-card"
                        style={{
                          animationDelay: `${idx * 0.05}s`,
                        }}
                      >
                        <div className="card-header">
                          <img
                            src={req.profilePicture}
                            alt={req.firstName}
                            className="user-pic"
                          />
                          <span className="request-badge">Pending</span>
                        </div>
                        <h4>
                          {req.firstName} {req.lastName}
                        </h4>
                        <p className="headline">{req.headline}</p>
                        <p className="department">{req.department}</p>
                        <div className="request-actions">
                          <button
                            className="accept-btn"
                            onClick={() => handleAcceptRequest(req._id)}
                          >
                            Accept
                          </button>
                          <button
                            className="reject-btn"
                            onClick={() => handleRejectRequest(req._id)}
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'discover' && (
                <div className="users-grid">
                  {filteredUsers.length === 0 ? (
                    <div className="no-data">
                      <div className="empty-state-icon">🔍</div>
                      <p>No users match your search</p>
                    </div>
                  ) : (
                    filteredUsers.map((u, idx) => (
                      <div
                        key={u._id}
                        className="user-card discover-card"
                        style={{
                          animationDelay: `${idx * 0.05}s`,
                        }}
                      >
                        <div className="card-header">
                          <img
                            src={u.profilePicture}
                            alt={u.firstName}
                            className="user-pic"
                          />
                        </div>
                        <h4>
                          {u.firstName} {u.lastName}
                        </h4>
                        <p className="headline">{u.headline}</p>
                        <p className="department">{u.department}</p>
                        <button
                          className="connect-btn"
                          onClick={() => handleSendRequest(u._id)}
                        >
                          <FaUserPlus /> Connect
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Connections;
