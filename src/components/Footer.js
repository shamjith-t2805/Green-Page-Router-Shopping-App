

import Link from "next/link";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* Company */}
        <div className={styles.column}>
          <h2 className={styles.logo}>🥬 Greens</h2>

          <p>
            Freshness delivered to your doorstep.
            Shop fresh fruits, vegetables and daily
            essentials at the best prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.column}>
          <h3>Quick Links</h3>

          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/cart">Shopping Cart</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>

        {/* Categories */}
        <div className={styles.column}>
          <h3>Categories</h3>

          <Link href="/products">Fruits</Link>
          <Link href="/products">Vegetables</Link>
          <Link href="/products">Dairy Products</Link>
          <Link href="/products">Groceries</Link>
          <Link href="/products">Bakery</Link>
        </div>

        {/* Customer Support */}
        <div className={styles.column}>
          <h3>Customer Support</h3>

          <Link href="/contact">Contact Us</Link>
          <Link href="/about">About Us</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
        </div>

        {/* Contact */}
        <div className={styles.column}>
          <h3>Contact Information</h3>

          <p>📍 Kerala, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@greens.com</p>

          <div className={styles.social}>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} Greens Shopping App.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
