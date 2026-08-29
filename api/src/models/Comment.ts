import { Schema, model } from "mongoose";
import { CommentFields } from "../types.js";

const CommentSchema = new Schema<CommentFields>({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  post: {
    type: Schema.Types.ObjectId,
    ref: "Post",
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
});

export const Comment = model<CommentFields>("Comment", CommentSchema);
