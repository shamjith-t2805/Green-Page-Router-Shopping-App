
import Link from "next/link";
import { useCart } from "../context/CartContext";
import styles from "../styles/ProductCard.module.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <span className={styles.discount}>
        {product.discount}
      </span>

      <Link href={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
        />
      </Link>

      <div className={styles.details}>
        <Link
          href={`/products/${product.id}`}
          className={styles.productName}
        >
          <h3>{product.name}</h3>
        </Link>

        <div className={styles.price}>
          <strong>₹{product.price}</strong>
          <del>₹{product.oldPrice}</del>
        </div>

        <button onClick={() => addToCart(product)}>
          Add to Cart +
        </button>
      </div>
    </div>
  );
}
