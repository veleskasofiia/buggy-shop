"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { PRODUCTS, CATEGORIES } from "@/lib/products";

function StarRating({ rating }: { rating: number }) {
  // BUG #4: always renders 5 full stars regardless of actual rating
  return <span>{"★★★★★"} ({rating})</span>;
}

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = PRODUCTS;

    // BUG #5: search is case-sensitive — "ring" works but "Ring" finds nothing
    if (search) list = list.filter(p => p.name.includes(search) || p.description.includes(search));

    if (category !== "All") list = list.filter(p => p.category === category);

    if (sort === "price-asc") {
      // BUG #6: sorts alphabetically by price string instead of numerically
      list = [...list].sort((a, b) => String(a.price).localeCompare(String(b.price)));
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [search, category, sort]);

  return (
    <div className="page">
      <div className="hero-banner">
        <h1>Discover Handmade Treasures</h1>
        <p>Shop unique, handcrafted items from independent creators around the world.</p>
      </div>

      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Search for anything..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="filter-select" value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">No products found for &quot;{search}&quot;</div>
      ) : (
        <div className="product-grid">
          {filtered.map(product => (
            <Link key={product.id} href={`/product/${product.id}`} className="product-card">
              <div className="product-image">{product.image}</div>
              <div className="product-info">
                <div className="product-name">{product.name}</div>
                <div className="product-seller">{product.seller}</div>
                <div className="product-rating"><StarRating rating={product.rating} /></div>
                <div className="product-price">${product.price.toFixed(2)}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
