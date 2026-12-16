
import Link from "next/link";
import { useCart } from "../context/CartContext";
import styles from "../styles/Header.module.css";

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">🥬 Greens</Link>
      </div>

      <div className={styles.search}>
        <input
          type="text"
          placeholder="Search fruits, vegetables..."
        />
        <button>Search</button>
      </div>

      <div className={styles.actions}>
        <Link href="/login">Login</Link>

        <Link href="/cart">
          🛒 Cart ({cartCount})
        </Link>
      </div>
    </header>
  );
}
