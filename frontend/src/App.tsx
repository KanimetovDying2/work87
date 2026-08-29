import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import MainPage from "./pages/MainPage";
import PostDetailsPage from "./pages/PostDetailsPage";
// import NewPostPage from "./pages/NewPostPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MainPage />} />
        <Route path="/posts/:id" element={<PostDetailsPage />} />
        {/* <Route path="/add-post" element={<NewPostPage />} /> */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="*"
          element={
            <div className="text-center py-20">
              <h1 className="text-4xl font-bold text-red-500 mb-4">404</h1>
              <p className="text-gray-400">Page not found</p>
            </div>
          }
        />
      </Route>
    </Routes>
  );
};

export default App;
