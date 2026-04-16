import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const initializeSocket = (userId) => {
  if (socket) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    auth: {
      userId,
    },
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id);
    socket.emit('user_online', userId);
  });

  return socket;
};

export const getSocket = () => {
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const sendMessage = (recipientId, message, senderId) => {
  if (socket) {
    socket.emit('send_message', {
      recipientId,
      message,
      senderId,
    });
  }
};

export const emitTyping = (recipientId, senderName) => {
  if (socket) {
    socket.emit('typing', { recipientId, senderName });
  }
};

export const sendConnectionRequest = (recipientId, senderName) => {
  if (socket) {
    socket.emit('connection_request', { recipientId, senderName });
  }
};

export const onReceiveMessage = (callback) => {
  if (socket) {
    socket.on('receive_message', callback);
  }
};

export const onUserTyping = (callback) => {
  if (socket) {
    socket.on('user_typing', callback);
  }
};

export const onNewConnectionRequest = (callback) => {
  if (socket) {
    socket.on('new_connection_request', callback);
  }
};
