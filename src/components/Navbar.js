
import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      padding: "15px",
      background: "#174d2b",
    }}>
      <Link href="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>

      <Link href="/products" style={{ color: "white", textDecoration: "none" }}>
        Products
      </Link>

      <Link href="/cart" style={{ color: "white", textDecoration: "none" }}>
        Cart
      </Link>

      <Link href="/login" style={{ color: "white", textDecoration: "none" }}>
        Login
      </Link>
    </nav>
  );
}
