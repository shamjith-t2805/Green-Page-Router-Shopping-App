

import { useState } from "react";
import Header from "../../components/Header";
import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard";
import products from "../../data/products";
import styles from "../../styles/ProductList.module.css";

export default function ProductList() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <Header />
      <Navbar />

      <main className={styles.page}>
        <h1>Our Products</h1>

        <p className={styles.subtitle}>
          Explore our fresh and quality products
        </p>

        <div className={styles.filters}>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="fruits">Fruits</option>
            <option value="vegetables">Vegetables</option>
            <option value="dairy">Dairy</option>
            <option value="groceries">Groceries</option>
            <option value="bakery">Bakery</option>
            <option value="beverages">Beverages</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        <p className={styles.count}>
          Showing {filteredProducts.length} products
        </p>

        {filteredProducts.length > 0 ? (
          <div className={styles.grid}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2>No Products Found!</h2>
            <p>Try another search or category.</p>
          </div>
        )}
      </main>
    </>
  );
}
