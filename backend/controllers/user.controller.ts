import { Request, Response } from "express";
import { UserDocument } from "../models/User"; // Adjust path/type as needed

// Extend Express Request to include user
interface AuthenticatedRequest extends Request {
  user?: UserDocument;
}

export const getProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  res.json(req.user);
};

export const updateProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const user = req.user;
  if (!user) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const { name, email } = req.body;

  try {
    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();
    res.json({ message: "Profile updated", user });
  } catch (error: any) {
    // 11000 = MongoDB duplicate key (email already in use)
    if (error.code === 11000) {
      res.status(400).json({ message: "Email already in use" });
      return;
    }
    res.status(500).json({ message: "Server error" });
  }
};
