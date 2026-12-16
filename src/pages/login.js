

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import styles from "../styles/Auth.module.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login form submitted!");
  };

  return (
    <>
      <Header />
      <Navbar />

      <div className={styles.authPage}>
        <form className={styles.authBox} onSubmit={handleSubmit}>
          <h1>Welcome Back!</h1>
          <p>Login to your Greens account</p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <p>
            Don't have an account?{" "}
            <Link href="/register">Register</Link>
          </p>
        </form>
      </div>
    </>
  );
}
