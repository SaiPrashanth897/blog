const express = require('express');
const { getProfile, getAllUsers, updateUserRole, createUser } = require('../controllers/userController');
const verifyToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/profile', verifyToken, getProfile);

// Admin routes
router.get('/', verifyToken, authorizeRoles('ADMIN'), getAllUsers);
router.post('/', verifyToken, authorizeRoles('ADMIN'), createUser);
router.put('/:userId/role', verifyToken, authorizeRoles('ADMIN'), updateUserRole);

module.exports = router;
