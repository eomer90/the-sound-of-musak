import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./home/Home";
import Admin from "./admin/Admin";
import AdminLogin from "./admin/AdminLogin";
import Details from "./album/Details";
import Cart from "./home/Cart";
import Checkout from "./home/Checkout";

function App() {
  const [cart, setCart] = useState<string[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const itemsInCart = cart.length;

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home itemsInCart={itemsInCart} />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/albums/:id"
          element={
            <Details itemsInCart={itemsInCart} cart={cart} setCart={setCart} />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart itemsInCart={itemsInCart} cart={cart} setCart={setCart} />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout cart={cart} setCart={setCart} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
