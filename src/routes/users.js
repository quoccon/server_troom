const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
router.get('/', protect, async (req, res) => {
  const users = await User.find();
  res.json({ success: true, data: users });
});

module.exports = router;