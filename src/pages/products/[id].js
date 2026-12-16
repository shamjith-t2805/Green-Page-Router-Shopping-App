
import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

import Header from "../../components/Header";
import Navbar from "../../components/Navbar";
import { useCart } from "../../context/CartContext";
import products from "../../data/products";

import styles from "../../styles/ProductDetails.module.css";

export default function ProductDetails() {
  const router = useRouter();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  if (!router.isReady) {
    return <p>Loading product...</p>;
  }

  const product = products.find(
    (item) => item.id === Number(router.query.id)
  );

  if (!product) {
    return (
      <>
        <Header />
        <Navbar />
        <div className={styles.notFound}>
          <h1>Product Not Found!</h1>
          <Link href="/products">Back to Products</Link>
        </div>
      </>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    alert("Product added to cart!");
  };

  return (
    <>
      <Header />
      <Navbar />

      <main className={styles.detailsPage}>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> /{" "}
          <Link href="/products">Products</Link> / {product.name}
        </div>

        <div className={styles.detailsContainer}>
          <div className={styles.imageBox}>
            <img src={product.image} alt={product.name} />
            <span className={styles.discount}>
              {product.discount}
            </span>
          </div>

          <div className={styles.info}>
            <p className={styles.category}>
              {product.category}
            </p>

            <h1>{product.name}</h1>

            <div className={styles.price}>
              <span>₹{product.price}</span>
              <del>₹{product.oldPrice}</del>
            </div>

            <p className={styles.description}>
              Enjoy fresh and quality {product.name.toLowerCase()}.
              Carefully selected to bring freshness and quality
              to your home.
            </p>

            <p className={styles.stock}>
              ✓ In Stock
            </p>

            <div className={styles.quantity}>
              <span>Quantity:</span>

              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
              >
                −
              </button>

              <strong>{quantity}</strong>

              <button
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <h2 className={styles.total}>
              Total: ₹{product.price * quantity}
            </h2>

            <button
              className={styles.addButton}
              onClick={handleAddToCart}
            >
              🛒 Add to Cart
            </button>

            <Link
              href="/products"
              className={styles.continue}
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
