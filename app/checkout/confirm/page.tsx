"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type ConfirmOrder = {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  email: string;
  name: string;
};

export default function ConfirmPage() {
  const [order, setOrder] = useState<ConfirmOrder | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("buggy_confirm");
    if (data) setOrder(JSON.parse(data));
  }, []);

  if (!order) return (
    <div className="page" style={{ textAlign: "center", paddingTop: "4rem" }}>
      <p>No order found. <Link href="/">Go back to shop</Link></p>
    </div>
  );

  return (
    <div className="page">
      <div className="confirm-card">
        <div className="confirm-icon">🎉</div>
        <h1>Order Confirmed!</h1>
        <p>Thank you, <strong>{order.name}</strong>!</p>
        <p>A confirmation will be sent to <strong>{order.email || "your email"}</strong></p>
        <p className="confirm-order-id" style={{ marginTop: "0.5rem" }}>Order #{order.id}</p>

        <div className="confirm-items">
          {order.items.map((item, i) => (
            <div key={i} className="confirm-item">
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="confirm-total">
            <span>Total paid</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        <p style={{ color: "#aaa", fontSize: "0.85rem" }}>
          Estimated delivery: 5–7 business days
        </p>
        <Link href="/" className="back-btn">Continue Shopping</Link>
      </div>
    </div>
  );
}
