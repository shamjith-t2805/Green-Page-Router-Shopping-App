
import "../styles/globals.css";
import { CartProvider } from "../context/CartContext";
import Footer from "../components/Footer";

export default function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <Component {...pageProps} />
      <Footer />
    </CartProvider>
  );
}
