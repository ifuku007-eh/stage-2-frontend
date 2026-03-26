import React, { useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

const App: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: "Keyboard Gaming",
      price: 300000,
      image: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      name: "Mouse Gaming",
      price: 150000,
      image: "https://via.placeholder.com/150",
    },
    {
      id: 3,
      name: "Headset Gaming",
      price: 500000,
      image: "https://via.placeholder.com/150",
    },
  ];

  const [cart, setCart] = useState<number[]>([]);
  const [message, setMessage] = useState<string>("");

  const handleToggleCart = (id: number) => {
    if (cart.includes(id)) {
      setCart(cart.filter((item) => item !== id));
    } else {
      setCart([...cart, id]);
    }
  };

  const handleBuy = () => {
    if (cart.length === 0) {
      setMessage("Cart masih kosong!");
      return;
    }

    setMessage(
      "Selamat, akun anda terkena hack, terimakasih sudah membeli bersama kami 😈"
    );
    setCart([]);
  };

  return (
    <div className="app-container">
      <h1 className="title">Product List 🛒</h1>

      <h2 className="cart">Cart: {cart.length}</h2>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            isAdded={cart.includes(product.id)}
            onToggle={() => handleToggleCart(product.id)}
          />
        ))}
      </div>

      <button className="buy-button" onClick={handleBuy}>
        Beli Sekarang
      </button>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default App;