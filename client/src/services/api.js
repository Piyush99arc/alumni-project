import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  adminLogin: (data) =>
    api.post('/auth/admin/login', data).catch((err) => {
      if (err.response?.status === 404) {
        return api.post('/auth/admin-login', data);
      }
      throw err;
    }),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
};

// User API calls
export const userAPI = {
  createUser: (data) => api.post('/users', data),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getAllUsers: (page = 1, limit = 10) =>
    api.get(`/users/all?page=${page}&limit=${limit}`),
  getUserById: (userId) => api.get(`/users/${userId}`),
  searchUsers: (query) => api.get(`/users/search?query=${query}`),
  addExperience: (data) => api.post('/users/experience', data),
  addEducation: (data) => api.post('/users/education', data),
};

// Post API calls
export const postAPI = {
  createPost: (data) => api.post('/posts', data),
  getAllPosts: (page = 1, limit = 10) =>
    api.get(`/posts?page=${page}&limit=${limit}`),
  getPost: (postId) => api.get(`/posts/${postId}`),
  updatePost: (postId, data) => api.put(`/posts/${postId}`, data),
  deletePost: (postId) => api.delete(`/posts/${postId}`),
  likePost: (postId) => api.post(`/posts/${postId}/like`),
  addComment: (postId, data) => api.post(`/posts/${postId}/comment`, data),
  deleteComment: (postId, commentId) =>
    api.delete(`/posts/${postId}/comment/${commentId}`),
};

// Job API calls
export const jobAPI = {
  createJob: (data) => api.post('/jobs', data),
  getAllJobs: (page = 1, limit = 10, filters) =>
    api.get(`/jobs?page=${page}&limit=${limit}`, { params: filters }),
  getJob: (jobId) => api.get(`/jobs/${jobId}`),
  updateJob: (jobId, data) => api.put(`/jobs/${jobId}`, data),
  deleteJob: (jobId) => api.delete(`/jobs/${jobId}`),
  applyJob: (jobId) => api.post(`/jobs/${jobId}/apply`),
  searchJobs: (query) => api.get(`/jobs/search?query=${query}`),
};

// Connection API calls
export const connectionAPI = {
  sendRequest: (data) => api.post('/connections/send', data),
  acceptRequest: (data) => api.post('/connections/accept', data),
  rejectRequest: (data) => api.post('/connections/reject', data),
  removeConnection: (connectionId) =>
    api.delete(`/connections/${connectionId}`),
  getConnections: (userId, page = 1, limit = 10) =>
    api.get(`/connections/${userId}?page=${page}&limit=${limit}`),
  getConnectionRequests: () => api.get('/connections/requests'),
};

// Message API calls
export const messageAPI = {
  sendMessage: (data) => api.post('/messages/send', data),
  getMessages: (userId, page = 1, limit = 20) =>
    api.get(`/messages/${userId}?page=${page}&limit=${limit}`),
  getConversations: (page = 1, limit = 10) =>
    api.get(`/messages/conversations?page=${page}&limit=${limit}`),
  markAsRead: (messageId) => api.put(`/messages/${messageId}/read`),
  deleteMessage: (messageId) => api.delete(`/messages/${messageId}`),
};

// Notification API calls
export const notificationAPI = {
  getNotifications: (page = 1, limit = 10, unreadOnly = false) =>
    api.get(`/notifications?page=${page}&limit=${limit}&unreadOnly=${unreadOnly}`),
  markAsRead: (notificationId) =>
    api.put(`/notifications/${notificationId}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (notificationId) =>
    api.delete(`/notifications/${notificationId}`),
  deleteAllNotifications: () => api.delete('/notifications'),
};

export default api;
