import express from "express";
import crypto from "crypto";
import { authMiddleware } from "../middleware/auth.js";
import { User } from "../models/user.js";
import { Content } from "../models/Content.js";

const router = express.Router();

router.post("/share", authMiddleware, async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    let user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (!user.shareLink) {
      user.shareLink = crypto.randomBytes(8).toString("hex");
      await user.save();
    }

    res.json({
      message: "Share link generated",
      shareLink: user.shareLink
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

router.get("/:shareLink", async (req, res) => {
  try {
    const shareLink = req.params.shareLink;

    const user = await User.findOne({
      shareLink
    });

    if (!user) {
      return res.status(404).json({
        message: "Invalid share link"
      });
    }

    const content = await Content.find({
      userId: user._id
    })
      .populate("userId", "username");

    res.json({
      username: user.username,
      content
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

export default router;