import React, { useState, useEffect } from 'react';
import { messageAPI } from '../services/api';
import { getRelativeTime } from '../utils/helpers';
import './Messages.css';

function Messages() {
  const [conversations, setConversations] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await messageAPI.getConversations();
      setConversations(response.data.conversations || []);
    } catch (err) {
      setError('Failed to load conversations');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectConversation = async (conversation) => {
    try {
      setSelectedUser(conversation);
      const response = await messageAPI.getMessages(conversation._id);
      setMessages(response.data.messages || []);
    } catch (err) {
      setError('Failed to load messages');
      console.error(err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    try {
      const response = await messageAPI.sendMessage({
        recipientId: selectedUser._id,
        text: newMessage,
      });
      setMessages([...messages, response.data.data]);
      setNewMessage('');
    } catch (err) {
      setError('Failed to send message');
      console.error(err);
    }
  };

  return (
    <div className="messages-container">
      <div className="container page-content">
        <div className="page-header">
          <div>
            <span className="page-label">Messages</span>
            <h1>Stay in touch with your alumni network.</h1>
            <p className="page-description">
              Keep conversations flowing with an organized messaging experience.
            </p>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="section-panel">
          <div className="messages-wrapper">
            <div className="conversations-list">
              <h2>Conversations</h2>
              {loading ? (
                <div className="loading">Loading conversations...</div>
              ) : conversations.length === 0 ? (
                <p className="no-data">No conversations yet</p>
              ) : (
                conversations.map((conv) => (
                  <div
                    key={conv._id}
                    className={`conversation-item ${
                      selectedUser?._id === conv._id ? 'active' : ''
                    }`}
                    onClick={() => handleSelectConversation(conv)}
                  >
                    <div className="conversation-name">
                      {conv.lastMessage?.substring(0, 50)}...
                    </div>
                    <div className="conversation-time">
                      {getRelativeTime(conv.lastMessageTime)}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="messages-view">
              {selectedUser ? (
                <>
                  <div className="messages-header">
                    <h2>{selectedUser.name || 'Conversation'}</h2>
                  </div>

                  <div className="messages-content">
                    {messages.length === 0 ? (
                      <p className="no-data">No messages yet</p>
                    ) : (
                      messages.map((msg) => (
                        <div
                          key={msg._id}
                          className={`message ${
                            msg.sender === user.id ? 'sent' : 'received'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span className="message-time">
                            {getRelativeTime(msg.createdAt)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={handleSendMessage} className="message-form">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                    />
                    <button type="submit" disabled={!newMessage.trim()}>
                      Send
                    </button>
                  </form>
                </>
              ) : (
                <div className="no-selection">
                  <p>Select a conversation to view messages</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Messages;
