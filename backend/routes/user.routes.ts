import express from "express";
import { protect } from "../middleware/auth.middleware";
import { getProfile, updateProfile } from "../controllers/user.controller";
import User from "../models/User";

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protect);

// Get user profile
router.get("/me", getProfile);

// Update user profile via controller
router.put("/me", updateProfile);

// Update profile inline (redundant if using updateProfile controller)
router.put("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById((req as any).user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.email = req.body.email || user.email;

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();
    res.json({ message: "Profile updated" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
