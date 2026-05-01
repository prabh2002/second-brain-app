import mongoose from "mongoose";

interface IUser {
  username: string;
  password: string;
  shareLink?: string;
}

const userSchema = new mongoose.Schema<IUser>({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  shareLink: { type: String }
});

export const User = mongoose.model<IUser>("User", userSchema);