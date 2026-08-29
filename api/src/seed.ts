import mongoose from "mongoose";
import { User } from "./models/User.js";
import { Post } from "./models/Post.js";
import { Comment } from "./models/Comment.js";
import { randomUUID } from "crypto";

const run = async () => {
  await mongoose.connect("mongodb://localhost/requformdb");
  const db = mongoose.connection;

  try {
    await db.dropCollection("users");
    await db.dropCollection("posts");
    await db.dropCollection("comments");
  } catch (e) {
    console.log("Collections are empty or not found, skipping drops.");
  }

  const user1 = new User({
    username: "baiteli",
    password: "kyro",
    token: randomUUID(),
  });
  await user1.save();

  const user2 = new User({
    username: "alice",
    password: "password123",
    token: randomUUID(),
  });
  await user2.save();

  const post1 = new Post({
    user: user1._id,
    title: "First Forum Post by Baiteli",
    description:
      "This is a detailed text description for the first post satisfying the validation criteria.",
    image: null,
    datetime: new Date().toISOString(),
  });
  await post1.save();

  const post2 = new Post({
    user: user2._id,
    title: "Second Post with Image by Alice",
    description: null,
    image: "thrillpill.jpg",
    datetime: new Date(Date.now() - 100000).toISOString(),
  });
  await post2.save();

  await Comment.create([
    {
      user: user2._id,
      post: post1._id,
      text: "Great introductory post, Baiteli!",
    },
    {
      user: user1._id,
      post: post1._id,
      text: "Thanks, Alice! Glad you liked it.",
    },
    {
      user: user1._id,
      post: post2._id,
      text: "Awesome image, where did you find it?",
    },
    {
      user: user2._id,
      post: post2._id,
      text: "Appreciate it! Took it myself.",
    },
  ]);

  console.log(
    "Full fixtures with 2 users, 2 posts, and 4 comments created successfully!",
  );
  await mongoose.connection.close();
};

run().catch((err) => {
  console.error("Error running fixtures:", err);
  mongoose.connection.close();
});
