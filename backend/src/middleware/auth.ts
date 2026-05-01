import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";

interface CustomJwtPayload {
  id: string;
}

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

if (!authHeader?.startsWith("Bearer ")) {
  return res.status(401).json({
    message: "Token missing"
  });
}

const token = authHeader.split(" ")[1];

if (!token) {
  return res.status(401).json({
    message: "Invalid token format"
  });
}

const decoded = jwt.verify(token, JWT_SECRET); 

    if (typeof decoded === "string" || !("id" in decoded)) {
      return res.status(401).json({
        message: "Invalid token"
      });
    }

    req.userId = decoded.id;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
};