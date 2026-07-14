"use client";
import "./globals.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCart, getCartCount } from "@/lib/cart";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function update() { setCartCount(getCartCount(getCart())); }
    update();
    window.addEventListener("cart-updated", update);
    return () => window.removeEventListener("cart-updated", update);
  }, []);

  return (
    <html lang="en">
      <head><title>Craftly — Handmade & Unique</title></head>
      <body>
        <nav className="nav">
          <Link href="/" className="nav-logo">🛍️ Craftly</Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">Shop</Link>
            <Link href="/orders" className="nav-link">My Orders</Link>
            <Link href="/cart" className="nav-cart-btn">
              🛒 Cart {cartCount > 0 && <span>({cartCount})</span>}
            </Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
