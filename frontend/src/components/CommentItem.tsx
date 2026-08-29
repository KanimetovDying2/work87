import React from "react";

interface CommentItemProps {
  id: string;
  author: string;
  text: string;
  canDelete: boolean;
  onDelete: (id: string) => void;
}

const CommentItem: React.FC<CommentItemProps> = ({
  id,
  author,
  text,
  canDelete,
  onDelete,
}) => {
  return (
    <div className="bg-gray-800 border border-gray-700 p-4 rounded-lg flex justify-between items-start">
      <div>
        <div className="text-xs text-gray-400 mb-1">
          <strong className="text-gray-300">{author}</strong>
        </div>
        <p className="text-gray-200 text-sm whitespace-pre-wrap">{text}</p>
      </div>

      {canDelete && (
        <button
          onClick={() => onDelete(id)}
          className="text-red-400 hover:text-red-300 text-xs px-2 py-1 bg-red-950/40 border border-red-900 rounded transition ml-2 flex-shrink-0"
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default CommentItem;
