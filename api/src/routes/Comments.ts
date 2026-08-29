import { Router } from "express";
import { Comment } from "../models/Comment.js";
import { Post } from "../models/Post.js";
import { auth } from "../middleware/auth.js";
import { RequestWithUser } from "../types.js";

const commentsRouter = Router();

commentsRouter.post(
  "/comments",
  auth,
  async (req: RequestWithUser, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).send({ error: "Unauthorized" });
      }

      const { post, text } = req.body;

      if (!post || !text) {
        return res.status(400).send({ error: "Post and text are required" });
      }

      const comment = new Comment({
        user: req.user._id,
        post,
        text,
      });

      await comment.save();
      return res.status(201).send(comment);
    } catch (e) {
      return next(e);
    }
  },
);

commentsRouter.delete(
  "/comments/:id",
  auth,
  async (req: RequestWithUser, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).send({ error: "Unauthorized" });
      }

      const comment = await Comment.findById(req.params.id);
      if (!comment) {
        return res.status(404).send({ error: "Comment not found" });
      }

      const post = await Post.findById(comment.post);

      const isCommentAuthor =
        comment.user.toString() === req.user._id.toString();
      const isPostAuthor =
        post && post.user.toString() === req.user._id.toString();

      if (!isCommentAuthor && !isPostAuthor) {
        return res.status(403).send({ error: "Access denied" });
      }

      await Comment.deleteOne({ _id: req.params.id });
      return res.send({ message: "Comment deleted" });
    } catch (e) {
      return next(e);
    }
  },
);

export default commentsRouter;
