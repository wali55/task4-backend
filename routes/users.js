const {authenticateToken} = require("../middlewares/auth.js");
const { PrismaClient } = require('../generated/prisma');
const express = require('express');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        lastLogin: true,
        status: true,
        createdAt: true
      },
      orderBy: { lastLogin: 'desc' }
    });

    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.patch('/block', authenticateToken, async (req, res) => {
  try {
    const { userIds } = req.body;

    if (!userIds || !Array.isArray(userIds)) {
      return res.status(400).json({ error: 'User IDs array is required' });
    }

    await prisma.user.updateMany({
      where: { id: { in: userIds } },
      data: { status: 'blocked' }
    });

    res.json({ message: `${userIds.length} user(s) blocked successfully` });
  } catch (error) {
    console.error('Block users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.patch('/unblock', authenticateToken, async (req, res) => {
  try {
    const { userIds } = req.body;

    if (!userIds || !Array.isArray(userIds)) {
      return res.status(400).json({ error: 'User IDs array is required' });
    }

    await prisma.user.updateMany({
      where: { id: { in: userIds } },
      data: { status: 'active' }
    });

    res.json({ message: `${userIds.length} user(s) unblocked successfully` });
  } catch (error) {
    console.error('Unblock users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/', authenticateToken, async (req, res) => {
  try {
    const { userIds } = req.body;

    if (!userIds || !Array.isArray(userIds)) {
      return res.status(400).json({ error: 'User IDs array is required' });
    }

    await prisma.user.deleteMany({
      where: { id: { in: userIds } }
    });

    res.json({ message: `${userIds.length} user(s) deleted successfully` });
  } catch (error) {
    console.error('Delete users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;