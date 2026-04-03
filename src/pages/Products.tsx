import { useEffect, useState } from "react";
import api from "../lib/axios";
import { Card, CardContent } from "@/components/ui/card";

type Product = {
  id: number;
  name: string;
  price: number;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map((p) => (
        <Card key={p.id} className="hover:scale-105 transition">
          <CardContent className="p-4">
            <h2 className="font-bold text-lg">{p.name}</h2>
            <p className="text-gray-500">${p.price}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}