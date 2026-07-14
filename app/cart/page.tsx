"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCart, saveCart, removeFromCart, updateQuantity, getCartTotal, CartItem } from "@/lib/cart";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  function handleRemove(productId: number) {
    removeFromCart(productId);
    setCart(getCart());
    window.dispatchEvent(new Event("cart-updated"));
  }

  function handleQty(productId: number, qty: number) {
    if (qty < 1) return;
    updateQuantity(productId, qty);
    setCart(getCart());
  }

  const subtotal = getCartTotal(cart);
  const shipping = cart.length > 0 ? 4.99 : 0;
  // BUG #7: total shows subtotal only, ignores shipping cost
  const total = subtotal;

  if (cart.length === 0) return (
    <div className="page">
      <div className="empty-cart">
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🛒</div>
        <h2>Your cart is empty</h2>
        <p style={{ marginBottom: "1.5rem" }}>Browse our handmade collection and find something you love.</p>
        <Link href="/" className="btn-secondary">Continue Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="page">
      <h1 className="page-title">Your Cart</h1>
      <p className="page-subtitle">{cart.length} item{cart.length !== 1 ? "s" : ""}</p>

      <div className="cart-layout">
        <div>
          {cart.map((item, idx) => (
            <div key={idx} className="cart-item">
              <div className="cart-item-image">{item.image}</div>
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                <div className="cart-qty-row">
                  <button className="cart-qty-btn" onClick={() => handleQty(item.productId, item.quantity - 1)}>−</button>
                  <span className="cart-qty-val">{item.quantity}</span>
                  <button className="cart-qty-btn" onClick={() => handleQty(item.productId, item.quantity + 1)}>+</button>
                </div>
              </div>
              <button className="cart-item-remove" onClick={() => handleRemove(item.productId)}>✕</button>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
          <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          <Link href="/checkout" className="checkout-btn">Proceed to Checkout</Link>
          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            <Link href="/" style={{ fontSize: "0.85rem", color: "#999" }}>Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
