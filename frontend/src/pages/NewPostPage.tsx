import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import axiosApi from "../axiosApi";

const NewPostPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreatePost = async (data: {
    title: string;
    description: string;
    image: File | null;
  }) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      if (data.description) formData.append("description", data.description);
      if (data.image) formData.append("image", data.image);

      await axiosApi.post("/posts", formData);
      navigate("/");
    } catch (e: any) {
      alert(e.response?.data?.error || "Failed to create post");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-4">
      <PostForm onSubmit={handleCreatePost} isLoading={isLoading} />
    </div>
  );
};

export default NewPostPage;
