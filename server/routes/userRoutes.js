const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const userController = require('../controllers/userController');

const uploadDir = path.join(__dirname, '..', 'uploads', 'profilePictures');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${req.userId}-${Date.now()}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'), false);
    }
    cb(null, true);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post('/', protect, authorize('admin'), userController.createUser);
router.get('/profile', protect, userController.getUserProfile);
router.put('/profile', protect, upload.single('profilePicture'), userController.updateUserProfile);
router.get('/search', protect, userController.searchUsers);
router.get('/all', protect, userController.getAllUsers);
router.get('/:userId', protect, userController.getUserById);
router.post('/experience', protect, userController.addExperience);
router.post('/education', protect, userController.addEducation);

module.exports = router;
