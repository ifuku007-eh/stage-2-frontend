import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-6">
        <span className="font-bold text-lg text-blue-600">DevBlog</span>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/posts"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800"
          }
        >
          Posts
        </NavLink>
      </nav>

      {/* Outlet: merender child route yang aktif */}
      <main className="max-w-3xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}