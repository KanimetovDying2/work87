import { useEffect, useState } from "react";
import axiosApi from "../axiosApi"
import PostItem from "../components/PostItem";
import Spinner from "../components/Spinner";
import { useStore } from "../features/useStore";

interface Post {
  _id: string;
  title: string;
  user: {
    _id: string;
    username: string;
  };
  datetime: string;
  image: string | null;
  description: string | null;
  commentsCount: number;
}

const MainPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useStore();

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const response = await axiosApi.get("/posts");
      setPosts(response.data);
    } catch (e) {
      setError("Failed to load posts");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDeletePost = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await axiosApi.delete(`/posts/${id}`);
      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (e) {
      alert("Failed to delete post");
      console.error(e);
    }
  };

  if (isLoading) {
    return <Spinner />;
  }

  if (error) {
    return <div className="text-red-400 text-center py-8">{error}</div>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-6">Recent Posts</h1>

      {posts.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No posts found.</p>
      ) : (
        posts.map((post) => {
          const isAuthor = user ? post.user._id === user._id : false;

          return (
            <PostItem
              key={post._id}
              id={post._id}
              title={post.title}
              author={post.user.username}
              datetime={post.datetime}
              image={post.image}
              description={post.description}
              commentsCount={post.commentsCount || 0}
              isAuthor={isAuthor}
              onDelete={handleDeletePost}
            />
          );
        })
      )}
    </div>
  );
};

export default MainPage;
