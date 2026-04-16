import React, { useState, useEffect, useRef } from 'react';
import {
  FaBell,
  FaTimes,
  FaUserCheck,
  FaEnvelope,
  FaBriefcase,
  FaHeart,
  FaComment,
} from 'react-icons/fa';
import { messageAPI, connectionAPI } from '../services/api';
import './Notifications.css';

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef(null);

  // Fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const requestsRes = await connectionAPI.getConnectionRequests();
        const requests = requestsRes.data.requests || [];

        const notificationsList = requests.map((req) => ({
          id: req._id,
          type: 'connection_request',
          title: `${req.firstName} ${req.lastName}`,
          message: 'sent you a connection request',
          icon: 'FaUserCheck',
          timestamp: req.createdAt || new Date(),
          data: req,
        }));

        setNotifications(notificationsList);
        setUnreadCount(notificationsList.length);
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen) {
      fetchNotifications();
    }

    // Refresh every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIconComponent = (iconName) => {
    const icons = {
      FaUserCheck: <FaUserCheck />,
      FaEnvelope: <FaEnvelope />,
      FaBriefcase: <FaBriefcase />,
      FaHeart: <FaHeart />,
      FaComment: <FaComment />,
    };
    return icons[iconName] || <FaBell />;
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  const handleDismissNotification = (notificationId) => {
    setNotifications(
      notifications.filter((notif) => notif.id !== notificationId)
    );
    setUnreadCount(Math.max(0, unreadCount - 1));
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="notifications-container" ref={dropdownRef}>
      <button
        className="notification-bell"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
      >
        <FaBell />
        {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button
                className="clear-btn"
                onClick={handleClearNotifications}
                title="Clear all"
              >
                <FaTimes />
              </button>
            )}
          </div>

          <div className="notification-list">
            {loading ? (
              <div className="notification-empty">Loading...</div>
            ) : notifications.length === 0 ? (
              <div className="notification-empty">
                <FaBell className="empty-icon" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div key={notif.id} className="notification-item">
                  <div className="notification-icon">
                    {getIconComponent(notif.icon)}
                  </div>
                  <div className="notification-content">
                    <p className="notification-title">{notif.title}</p>
                    <p className="notification-message">{notif.message}</p>
                    <span className="notification-time">
                      {formatTime(notif.timestamp)}
                    </span>
                  </div>
                  <button
                    className="dismiss-btn"
                    onClick={() => handleDismissNotification(notif.id)}
                    aria-label="Dismiss"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))
            )}
          </div>

          {notifications.length > 0 && (
            <div className="notification-footer">
              <button className="view-all-btn">View All Notifications</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Notifications;
