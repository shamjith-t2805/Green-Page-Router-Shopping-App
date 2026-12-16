

import Link from "next/link";
import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span>100% Fresh & Organic</span>

        <h1>
          Fresh Products
          <br />
          Delivered To Your Door
        </h1>

        <p>
          Shop fresh fruits, vegetables and groceries
          at the best prices.
        </p>

        <Link href="/products" className={styles.button}>
          Shop Now →
        </Link>
      </div>

      <div className={styles.image}>
        <img
          src="./images/grocery-banner.jpg"
          alt="Fresh groceries"
        />
      </div>
    </section>
  );
}
