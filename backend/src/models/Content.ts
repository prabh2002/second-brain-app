import mongoose from "mongoose";

interface IContent {
  title: string;
  link: string;
  type: string;
  tags: mongoose.Types.ObjectId[];
  userId: mongoose.Types.ObjectId;
}

const contentSchema = new mongoose.Schema<IContent>(
  {
    title: {
      type: String,
      required: true
    },

    link: {
      type: String,
      required: true
    },

    type: {
      type: String
    },

    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag"
      }
    ],

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export const Content = mongoose.model<IContent>(
  "Content",
  contentSchema
);