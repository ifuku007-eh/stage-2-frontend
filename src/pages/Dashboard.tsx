import { useAuth } from "../context/AuthContext"

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">
        Welcome, {user}
      </h1>

      <p className="text-gray-600">
        Ini halaman dashboard private 🔒
      </p>
    </div>
  )
}