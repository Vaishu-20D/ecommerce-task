import express from "express";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

const { JWT_SECRET, TOKEN_EXPIRES_IN } = process.env;


router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, role: "admin" });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const valid = await bcryptjs.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRES_IN }
    );

    res.json({ token, role: user.role });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/seller/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, role: "seller" });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const valid = await bcryptjs.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRES_IN }
    );

    res.json({
      token,
      role: user.role,
      sellerId: user._id,
      sellerName: user.name,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
