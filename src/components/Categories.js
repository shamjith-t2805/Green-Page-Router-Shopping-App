

import Link from "next/link";
import styles from "../styles/Categories.module.css";

const categories = [
  { name: "Fresh Fruits", emoji: "🍎", color: "#fff0e8", slug: "fruits" },
  { name: "Vegetables", emoji: "🥦", color: "#e8f5e9", slug: "vegetables" },
  { name: "Dairy Products", emoji: "🥛", color: "#e3f2fd", slug: "dairy" },
  { name: "Groceries", emoji: "🛒", color: "#fff8e1", slug: "groceries" },
  { name: "Bakery", emoji: "🍞", color: "#fce4ec", slug: "bakery" },
  { name: "Beverages", emoji: "🥤", color: "#ede7f6", slug: "beverages" },
];

export default function Categories() {
  return (
    <section className={styles.categories}>
      <h2>Shop By Category</h2>
      <p>Explore our fresh product collections</p>

      <div className={styles.grid}>
        {categories.map((category) => (
          <Link
            href={`/products?category=${category.slug}`}
            key={category.slug}
            className={styles.card}
            style={{ backgroundColor: category.color }}
          >
            <span className={styles.emoji}>{category.emoji}</span>
            <h3>{category.name}</h3>
            <span className={styles.shop}>Shop Now →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
