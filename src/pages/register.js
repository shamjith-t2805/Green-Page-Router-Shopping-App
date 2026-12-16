

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import styles from "../styles/Auth.module.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration successful!");
  };

  return (
    <>
      <Header />
      <Navbar />

      <div className={styles.authPage}>
        <form className={styles.authBox} onSubmit={handleSubmit}>
          <h1>Create Account</h1>
          <p>Join Greens Shopping today!</p>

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
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>

          <p>
            Already have an account?{" "}
            <Link href="/login">Login</Link>
          </p>
        </form>
      </div>
    </>
  );
}
