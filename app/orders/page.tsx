"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Order = {
  id: string;
  date: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("buggy_orders");
    if (data) setOrders(JSON.parse(data));
  }, []);

  if (orders.length === 0) return (
    <div className="page">
      <h1 className="page-title">My Orders</h1>
      <div className="empty-cart" style={{ paddingTop: "3rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📦</div>
        <h2>No orders yet</h2>
        <p style={{ marginBottom: "1.5rem" }}>Your completed orders will appear here.</p>
        <Link href="/" className="btn-secondary">Start Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="page">
      <h1 className="page-title">My Orders</h1>
      <p className="page-subtitle">{orders.length} order{orders.length !== 1 ? "s" : ""}</p>

      {orders.map(order => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <div>
              <div className="order-id">#{order.id}</div>
              <div className="order-date">
                {new Date(order.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </div>
            </div>
            <span className="order-status">Confirmed</span>
          </div>
          {order.items.map((item, i) => (
            <div key={i} className="order-item-row">
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="order-total">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
