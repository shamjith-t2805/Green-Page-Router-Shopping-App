
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import Link from "next/link";

export default function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  return (
    <>
      <Header />
      <Navbar />

      <main style={{ padding: "40px 7%", minHeight: "70vh" }}>
        <h1>Shopping Cart 🛒</h1>

        {cart.length === 0 ? (
          <div style={{ marginTop: "30px" }}>
            <h2>Your Cart is Empty!</h2>
            <Link href="/products">Continue Shopping</Link>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  padding: "20px",
                  marginTop: "20px",
                  background: "#fff",
                  borderRadius: "10px",
                }}
              >
                
                <img
                  src={item.image}
                  alt={item.name}
                  width="100"
                  height="100"
                  style={{ objectFit: "cover" }}
                />

                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span style={{ margin: "0 15px" }}>
                    {item.quantity}
                  </span>

                  <button onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>

                  <br /><br />

                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{ color: "red" }}
                  >
                    Remove
                  </button>
                </div>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <h2 style={{ marginTop: "30px", color: "#16803c" }}>
              Total: ₹{cartTotal}
            </h2>

            <Link
              href="/checkout"
              style={{
                display: "inline-block",
                marginTop: "20px",
                padding: "14px 25px",
                background: "#16803c",
                color: "white",
                textDecoration: "none",
                borderRadius: "6px",
              }}
            >
              Proceed to Checkout
            </Link>
          </>
        )}
      </main>
    </>
  );
}
