

import products from "../data/products";
import ProductCard from "./ProductCard";
import styles from "../styles/Products.module.css";

export default function Products() {
  return (
    <section className={styles.products}>
      <h2>Featured Products</h2>
      <p>Fresh and quality products at the best prices</p>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
