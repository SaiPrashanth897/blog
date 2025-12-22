const express = require('express');
const { createPost, getPosts, getPostBySlug, updatePost, deletePost, getMyPosts } = require('../controllers/postController');
const verifyToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const router = express.Router();

// Public routes
router.get('/', getPosts);

// Protected routes (Dashboard) - Defined BEFORE generic slug to prevent shadowing
router.get('/dashboard/my-posts', verifyToken, authorizeRoles('WRITER', 'ADMIN'), getMyPosts);

// Public Post View (Generic Slug)
router.get('/:slug', getPostBySlug);

// Protected actions
router.post('/', verifyToken, authorizeRoles('WRITER', 'ADMIN'), createPost);
router.put('/:slug', verifyToken, authorizeRoles('WRITER', 'ADMIN'), updatePost);
router.delete('/:slug', verifyToken, authorizeRoles('WRITER', 'ADMIN'), deletePost);

module.exports = router;
