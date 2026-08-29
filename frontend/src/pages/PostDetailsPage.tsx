import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosApi from "../axiosApi";
import Spinner from "../components/Spinner";
import CommentItem from "../components/CommentItem";
import ConfirmModal from "../components/ConfirmModal";
import { useStore } from "../features/useStore";
import dayjs from "dayjs";

interface Comment {
  _id: string;
  user: {
    _id: string;
    username: string;
  };
  post: string;
  text: string;
}

interface Post {
  _id: string;
  title: string;
  description: string | null;
  image: string | null;
  datetime: string;
  user: {
    _id: string;
    username: string;
  };
}

const PostDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useStore();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [error, setError] = useState("");

  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {},
  });

  const fetchPostDetails = async () => {
    setIsLoading(true);
    try {
      const response = await axiosApi.get(`/posts/${id}`);
      setPost(response.data.post);
      setComments(response.data.comments);
    } catch (e) {
      setError("Post not found or failed to load");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, [id]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim().length < 2) {
      alert("Comment must be at least 2 characters long.");
      return;
    }

    setIsSubmittingComment(true);
    try {
      const response = await axiosApi.post("/comments", {
        post: id,
        text: commentText,
      });

      const newComment = {
        ...response.data,
        user: { _id: user?._id, username: user?.username },
      };
      setComments((prev) => [...prev, newComment]);
      setCommentText("");
    } catch (e) {
      alert("Failed to add comment");
      console.error(e);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteComment = (commentId: string) => {
    setModalConfig({
      isOpen: true,
      title: "Delete Comment",
      message:
        "Are you sure you want to delete this comment? This action cannot be undone.",
      onConfirm: async () => {
        try {
          await axiosApi.delete(`/comments/${commentId}`);
          setComments((prev) => prev.filter((c) => c._id !== commentId));
        } catch (e) {
          alert("Failed to delete comment");
          console.error(e);
        }
      },
    });
  };

  const handleDeletePost = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete Post",
      message:
        "Are you sure you want to delete this post? All associated comments will also be removed.",
      onConfirm: async () => {
        try {
          await axiosApi.delete(`/posts/${id}`);
          navigate("/");
        } catch (e) {
          alert("Failed to delete post");
        }
      },
    });
  };

  if (isLoading) return <Spinner />;

  if (error || !post) {
    return (
      <div className="text-red-400 text-center py-12 text-lg">
        {error || "Post not found"}
      </div>
    );
  }

  const isPostAuthor = user ? post.user._id === user._id : false;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 shadow space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">{post.title}</h1>
            <p className="text-xs text-gray-400">
              Posted by{" "}
              <strong className="text-gray-300">{post.user.username}</strong> at{" "}
              {dayjs(post.datetime).format("DD.MM.YYYY HH:mm")}
            </p>
          </div>

          {isPostAuthor && (
            <button
              onClick={handleDeletePost}
              className="text-red-400 hover:text-red-300 text-sm px-3 py-1 bg-red-950/40 border border-red-900 rounded transition"
            >
              Delete Post
            </button>
          )}
        </div>

        {post.image ? (
          <div className="rounded overflow-hidden border border-gray-700 max-h-96 flex justify-center bg-black/40">
            <img
              src={`http://localhost:3000/uploads/${post.image}`}
              alt={post.title}
              className="object-contain max-h-96"
            />
          </div>
        ) : (
          <div className="bg-gray-700/50 p-4 rounded text-center text-xs uppercase tracking-widest text-gray-400 font-semibold border border-gray-600">
            Text Post
          </div>
        )}

        {post.description && (
          <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">
            {post.description}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">
          Comments ({comments.length})
        </h2>

        {user ? (
          <form
            onSubmit={handleAddComment}
            className="bg-gray-800 p-4 rounded-lg border border-gray-700 space-y-3"
          >
            <textarea
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
              rows={3}
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={isSubmittingComment}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1.5 px-4 rounded text-sm transition disabled:opacity-50"
            >
              {isSubmittingComment ? "Posting..." : "Add Comment"}
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-400 italic bg-gray-800/50 p-3 rounded border border-gray-800">
            Please sign in to leave a comment.
          </p>
        )}

        <div className="space-y-3">
          {comments.length === 0 ? (
            <p className="text-gray-500 text-sm">No comments yet.</p>
          ) : (
            comments.map((comment) => {
              const isCommentAuthor = user
                ? comment.user._id === user._id
                : false;

              const canDelete = Boolean(
                user && (isCommentAuthor || isPostAuthor),
              );

              return (
                <CommentItem
                  key={comment._id}
                  id={comment._id}
                  author={comment.user.username}
                  text={comment.text}
                  canDelete={canDelete}
                  onDelete={handleDeleteComment}
                />
              );
            })
          )}
        </div>
      </div>
      <ConfirmModal
        isOpen={modalConfig.isOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        onConfirm={modalConfig.onConfirm}
        onClose={() => setModalConfig((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};

export default PostDetailsPage;
