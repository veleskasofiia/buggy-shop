"use client";
import "./globals.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCart, getCartCount } from "@/lib/cart";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    function updateCart() { setCartCount(getCartCount(getCart())); }
    function updateAuth() {
      const s = localStorage.getItem("craftly_session");
      setUser(s ? JSON.parse(s) : null);
    }
    updateCart();
    updateAuth();
    window.addEventListener("cart-updated", updateCart);
    window.addEventListener("auth-updated", updateAuth);
    return () => {
      window.removeEventListener("cart-updated", updateCart);
      window.removeEventListener("auth-updated", updateAuth);
    };
  }, []);

  function signOut() {
    localStorage.removeItem("craftly_session");
    window.dispatchEvent(new Event("auth-updated"));
  }

  return (
    <html lang="en">
      <head><title>Craftly — Handmade & Unique</title></head>
      <body>
        <nav className="nav">
          <Link href="/" className="nav-logo">🛍️ Craftly</Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">Shop</Link>
            <Link href="/orders" className="nav-link">My Orders</Link>
            {user ? (
              <>
                <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
                <button className="nav-link nav-signout" onClick={signOut}>Sign Out</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="nav-link">Sign In</Link>
                <Link href="/auth/signup" className="nav-link nav-signup-btn">Sign Up</Link>
              </>
            )}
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
