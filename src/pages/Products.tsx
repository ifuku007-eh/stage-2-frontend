import { useEffect, useState } from "react"
import axios from "axios"

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProducts(res.data.products))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <h1 className="text-3xl font-bold text-center mb-10">
        Products
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl shadow hover:shadow-lg hover:scale-105 transition p-4"
          >
            <img
              src={p.thumbnail}
              className="h-40 w-full object-contain"
            />

            <h2 className="font-semibold mt-3 line-clamp-2">
              {p.title}
            </h2>

            <p className="text-green-600 font-bold mt-2">
              Rp {p.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}