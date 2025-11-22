import express from 'express'
import bcrypt from 'bcryptjs';
const router = express.Router();
import User from '../models/User.js';

import { authMiddleware, role } from "../middleware/auth.js";


router.post('/seller', authMiddleware, role('admin'), async (req, res) => {
  try {
    const { name, email, mobile, country, state, skills, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Seller email already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const seller = await User.create({
      name, email, mobile, country, state, skills: skills || [], password: hashed, role: 'seller'
    });
    res.status(201).json({ message: 'Seller created', seller });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


router.get('/sellers', authMiddleware, role('admin'), async (req, res) => {
  const page = parseInt(req.query.page || '1');
  const limit = parseInt(req.query.limit || '10');
  const skip = (page - 1) * limit;
  const total = await User.countDocuments({ role: 'seller' });
  const sellers = await User.find({ role: 'seller' }).skip(skip).limit(limit).select('-password').sort({ createdAt: -1 });
  res.json({ sellers, page, pages: Math.ceil(total/limit), total });
});

export default router;