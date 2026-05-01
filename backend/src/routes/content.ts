import express from "express";
import { Content } from "../models/Content.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const { title, link, type, tags } = req.body;

    await Content.create({
      title,
      link,
      type,
      tags,
      userId: req.userId
    });

    res.json({
      message: "Content added"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const content = await Content.find({
      userId: req.userId
    })
      .populate("userId", "username");

    res.status(200).json({
      message: "Content fetched successfully",
      content
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const contentId = req.params.id;

    const deletedContent = await Content.deleteOne({
      _id: contentId,
      userId: req.userId
    });

    if (deletedContent.deletedCount === 0) {
      return res.status(404).json({
        message: "Content not found or not authorized"
      });
    }

    res.status(200).json({
      message: "Content deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});

export default router;