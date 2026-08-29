import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../features/useStore";

const Header = () => {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700 shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-bold text-blue-400 hover:text-blue-300"
        >
          RequForm
        </Link>

        <nav className="flex items-center space-x-4">
          <Link to="/" className="text-gray-300 hover:text-white transition">
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/add-post"
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-medium transition"
              >
                Add Post
              </Link>
              <span className="text-gray-400 text-sm">
                Hello,{" "}
                <strong className="text-gray-200">{user.username}</strong>
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600/80 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm font-medium transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white px-3 py-1.5 rounded text-sm font-medium transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-medium transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
