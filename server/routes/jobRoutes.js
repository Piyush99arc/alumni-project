const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const jobController = require('../controllers/jobController');

router.post('/', protect, jobController.createJob);
router.get('/search', protect, jobController.searchJobs);
router.get('/', protect, jobController.getAllJobs);
router.get('/:jobId', protect, jobController.getJob);
router.put('/:jobId', protect, jobController.updateJob);
router.delete('/:jobId', protect, jobController.deleteJob);
router.post('/:jobId/apply', protect, jobController.applyJob);

module.exports = router;
