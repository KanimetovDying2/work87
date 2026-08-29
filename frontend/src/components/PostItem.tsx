import React from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";

interface PostItemProps {
  id: string;
  title: string;
  author: string;
  datetime: string;
  image: string | null;
  description?: string | null;
  commentsCount?: number;
  isAuthor: boolean;
  onDelete?: (id: string) => void;
}

const PostItem: React.FC<PostItemProps> = ({
  id,
  title,
  author,
  datetime,
  image,
  commentsCount = 0,
  isAuthor,
  onDelete,
}) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow hover:border-gray-600 transition flex gap-4 items-start">
      <div className="w-24 h-24 bg-gray-700 rounded flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-600">
        {image ? (
          <img
            src={`http://localhost:3000/uploads/${image}`}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
            Text
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
          <span>
            Posted by <strong className="text-gray-300">{author}</strong> at{" "}
            {dayjs(datetime).format("DD.MM.YYYY HH:mm")}
          </span>
          <span className="bg-gray-700 px-2 py-0.5 rounded text-gray-300">
            {commentsCount} comments
          </span>
        </div>

        <Link
          to={`/posts/${id}`}
          className="text-lg font-bold text-white hover:text-blue-400 transition block truncate"
        >
          {title}
        </Link>
      </div>

      {isAuthor && onDelete && (
        <button
          onClick={() => onDelete(id)}
          className="text-red-400 hover:text-red-300 text-sm px-2 py-1 bg-red-950/40 border border-red-900 rounded transition"
          title="Delete post"
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default PostItem;
