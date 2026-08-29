import { Schema, model } from "mongoose";
import { PostFields } from "../types.js";

const PostSchema = new Schema<PostFields>({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: null,
  },
  image: {
    type: String,
    default: null,
  },
  datetime: {
    type: String,
    required: true,
  },
});

PostSchema.pre("validate", function () {
  if (!this.description && !this.image) {
    this.invalidate(
      "description",
      "you need filled at least description or image",
    );
    this.invalidate("image", "you need filled at least description or image");
  }
});

export const Post = model<PostFields>("Post", PostSchema);
