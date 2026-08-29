import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import MainPage from "./pages/MainPage";
// import PostDetailsPage from "./pages/PostDetailsPage";
// import NewPostPage from "./pages/NewPostPage";
// import LoginPage from "./pages/LoginPage";
// import RegisterPage from "./pages/RegisterPage;

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MainPage />} />
        {/* <Route path="/posts/:id" element={<PostDetailsPage />} />
        <Route path="/add-post" element={<NewPostPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} /> */}
      </Route>
    </Routes>
  );
};

export default App;
