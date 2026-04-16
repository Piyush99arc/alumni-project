const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const connectionController = require('../controllers/connectionController');

router.post('/send', protect, connectionController.sendConnectionRequest);
router.post('/accept', protect, connectionController.acceptConnectionRequest);
router.post('/reject', protect, connectionController.rejectConnectionRequest);
router.get('/requests', protect, connectionController.getConnectionRequests);
router.delete('/:connectionId', protect, connectionController.removeConnection);
router.get('/:userId', protect, connectionController.getConnections);

module.exports = router;
