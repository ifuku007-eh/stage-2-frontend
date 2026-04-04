import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between">
      <h1 className="font-bold">MyApp</h1>

      <div className="flex gap-4">
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        {user && <Link to="/dashboard">Dashboard</Link>}

        {!user ? (
          <Link to="/login">Login</Link>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  )
}