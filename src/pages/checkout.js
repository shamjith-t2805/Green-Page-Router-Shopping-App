
import { useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import styles from "../styles/Checkout.module.css";

export default function Checkout() {
  const { cart, cartTotal } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
  };

  return (
    <>
      <Header />
      <Navbar />

      <main className={styles.checkout}>
        <h1>Checkout</h1>

        {cart.length === 0 ? (
          <h2>Your cart is empty!</h2>
        ) : (
          <div className={styles.container}>
            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >
              <h2>Delivery Information</h2>

              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <textarea
                name="address"
                placeholder="Delivery Address"
                value={form.address}
                onChange={handleChange}
                required
              />

              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                required
              />

              <input
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
                required
              />

              <button className={styles.submit} type="submit">
                Place Order
              </button>
            </form>

            <div className={styles.summary}>
              <h2>Order Summary</h2>

              {cart.map((item) => (
                <div
                  key={item.id}
                  className={styles.summaryItem}
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>
                </div>
              ))}

              <div className={styles.total}>
                <span>Total Amount</span>
                <strong>₹{cartTotal}</strong>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
