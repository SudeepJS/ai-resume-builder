import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between bg-white shadow px-6 py-3">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        AI Resume Builder
      </Link>
      <div className="space-x-4">
        {!token && (
          <>
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Register
            </Link>
          </>
        )}
        {token && (
          <>
            <Link
              to="/preview"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              My Resume
            </Link>
            {role === "admin" && (
              <Link
                to="/admin"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Admin
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="text-red-500 hover:text-red-600 font-medium"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
