const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const messageController = require('../controllers/messageController');

router.post('/send', protect, messageController.sendMessage);
router.get('/conversations', protect, messageController.getConversations);
router.get('/:userId', protect, messageController.getMessages);
router.put('/:messageId/read', protect, messageController.markAsRead);
router.delete('/:messageId', protect, messageController.deleteMessage);

module.exports = router;
