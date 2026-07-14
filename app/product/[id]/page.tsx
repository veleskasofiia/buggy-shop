"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { addToCart } from "@/lib/cart";

export default function ProductPage() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return (
    <div className="page">
      <p>Product not found. <Link href="/">Back to shop</Link></p>
    </div>
  );

  function handleAdd() {
    addToCart({ productId: product!.id, name: product!.name, price: product!.price, quantity: qty, image: product!.image });
    window.dispatchEvent(new Event("cart-updated"));
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="page">
      <div className="breadcrumb">
        <Link href="/">Shop</Link> / {product.category} / {product.name}
      </div>

      <div className="product-detail">
        <div className="product-detail-image">{product.image}</div>

        <div className="product-detail-info">
          <span className="product-detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="product-detail-seller">by {product.seller}</div>
          <div className="product-detail-rating">
            {"★".repeat(Math.round(product.rating))} {product.rating} · {product.reviews} reviews
          </div>
          <div className="product-detail-price">${product.price.toFixed(2)}</div>
          <p className="product-detail-desc">{product.description}</p>

          <div className="qty-row">
            <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>Quantity:</span>
            <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
            <span className="qty-value">{qty}</span>
            <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
          </div>

          <button className="add-to-cart-btn" onClick={handleAdd}>
            Add to Cart — ${(product.price * qty).toFixed(2)}
          </button>

          {added && <div className="add-toast">✓ Added to cart!</div>}
        </div>
      </div>
    </div>
  );
}
