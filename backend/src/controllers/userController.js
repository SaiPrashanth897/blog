const prisma = require('../prismaClient');
const bcrypt = require('bcrypt');

const getProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: { id: true, name: true, email: true, role: true, createdAt: true },
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Admin only
const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, email: true, role: true },
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Admin only
const updateUserRole = async (req, res) => {
    const { userId } = req.params;
    const { role } = req.body;

    if (!['READER', 'WRITER', 'ADMIN'].includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
    }

    try {
        const user = await prisma.user.update({
            where: { id: parseInt(userId) },
            data: { role },
            select: { id: true, name: true, role: true },
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Admin only
const createUser = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role || 'READER'
            },
            select: { id: true, name: true, email: true, role: true }
        });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error or Email exists', error: error.message });
    }
};

module.exports = { getProfile, getAllUsers, updateUserRole, createUser };
