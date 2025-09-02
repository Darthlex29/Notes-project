import { Link } from "react-router-dom";
import { useAuth } from "../hooks/AuthHooks";

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();

  const userInPage = user ? user.username : "Guest";

  return (
    <nav className="bg-zinc-900 text-white px-6 md:px-10 py-4 flex justify-between items-center shadow-lg border-b border-zinc-700">
      <Link to={isAuthenticated ? "/notes" : "/login"}>
        <h1 className="text-xl md:text-2xl font-bold hover:text-blue-400 transition-colors duration-300">
          NotesApp 📝
        </h1>
      </Link>

      <ul className="flex items-center gap-x-4 md:gap-x-6">
        {isAuthenticated ? (
          <>
            <li className="hidden md:block">
              <span className="font-semibold text-gray-300">
                Welcome, {userInPage} 👋
              </span>
            </li>
            
            <li>
              <Link
                to="/notes"
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
              >
                My notes
              </Link>
            </li>
            
            <li>
              <Link
                to="/notes/new"
                className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-md"
              >
                Create Note
              </Link>
            </li>
            
            <li>
              <Link
                to="/"
                onClick={() => logout()}
                className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
              >
                Logout
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link
                to="/register"
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                Register
              </Link>
            </li>
            
            <li>
              <Link
                to="/login"
                className="bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-600 transition-colors duration-300 shadow-md"
              >
                Login
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;