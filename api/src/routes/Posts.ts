import { Router } from "express";
import { Post } from "../models/Post.js";
import { Comment } from "../models/Comment.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../multer.js";
import { RequestWithUser } from "../types.js";

const postsRouter = Router();

postsRouter.get("/posts", async (req, res, next) => {
  try {
    const posts = await Post.find()
      .sort({ datetime: -1 })
      .populate("user", "username")
      .lean();

    const postsWithCommentsCount = await Promise.all(
      posts.map(async (post) => {
        const commentsCount = await Comment.countDocuments({ post: post._id });
        return { ...post, commentsCount };
      }),
    );

    return res.send(postsWithCommentsCount);
  } catch (e) {
    return next(e);
  }
});

postsRouter.get("/posts/:id", async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "user",
      "username",
    );
    if (!post) {
      return res.status(404).send({ error: "Post not found" });
    }

    const comments = await Comment.find({ post: req.params.id }).populate(
      "user",
      "username",
    );

    return res.send({ post, comments });
  } catch (e) {
    return next(e);
  }
});

postsRouter.post(
  "/posts",
  auth,
  upload.single("image"),
  async (req: RequestWithUser, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).send({ error: "Unauthorized" });
      }

      const postData = {
        user: req.user._id,
        title: req.body.title,
        description: req.body.description || null,
        image: req.file ? req.file.filename : null,
        datetime: new Date().toISOString(),
      };

      const post = new Post(postData);
      await post.save();

      return res.status(201).send(post);
    } catch (e) {
      return next(e);
    }
  },
);

postsRouter.delete(
  "/posts/:id",
  auth,
  async (req: RequestWithUser, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).send({ error: "Unauthorized" });
      }

      const post = await Post.findById(req.params.id);
      if (!post) {
        return res.status(404).send({ error: "Post not found" });
      }

      if (post.user.toString() !== req.user._id.toString()) {
        return res
          .status(403)
          .send({ error: "Access denied: you are not the author" });
      }

      await Post.deleteOne({ _id: req.params.id });
      await Comment.deleteMany({ post: req.params.id });

      return res.send({ message: "Post and its comments deleted" });
    } catch (e) {
      return next(e);
    }
  },
);

export default postsRouter;
