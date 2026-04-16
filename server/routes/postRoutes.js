const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const postController = require('../controllers/postController');

router.post('/', protect, postController.createPost);
router.get('/', protect, postController.getAllPosts);
router.get('/:postId', protect, postController.getPost);
router.put('/:postId', protect, postController.updatePost);
router.delete('/:postId', protect, postController.deletePost);
router.post('/:postId/like', protect, postController.likePost);
router.post('/:postId/comment', protect, postController.addComment);
router.delete('/:postId/comment/:commentId', protect, postController.deleteComment);

module.exports = router;
