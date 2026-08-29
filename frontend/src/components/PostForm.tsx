import React, { useState } from "react";

interface PostFormProps {
  onSubmit: (data: {
    title: string;
    description: string;
    image: File | null;
  }) => void;
  isLoading: boolean;
}

const PostForm: React.FC<PostFormProps> = ({ onSubmit, isLoading }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (!description.trim() && !image) {
      setError("You need to provide at least a description or an image");
      return;
    }

    setError("");
    onSubmit({ title, description, image });
  };

  return (
    <form
      onSubmit={submitForm}
      className="max-w-xl mx-auto bg-gray-800 border border-gray-700 p-6 rounded-lg shadow space-y-4"
    >
      <h2 className="text-2xl font-bold text-white mb-2">New Post</h2>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Title *
        </label>
        <input
          type="text"
          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Description
        </label>
        <textarea
          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional if image is provided..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Image
        </label>
        <input
          type="file"
          className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
          onChange={handleFileChange}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition duration-200 disabled:opacity-50 flex justify-center items-center"
      >
        {isLoading ? (
          <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
        ) : (
          "Create Post"
        )}
      </button>
    </form>
  );
};

export default PostForm;
