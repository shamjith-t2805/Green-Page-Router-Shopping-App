import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Products from "../components/Products";

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <Hero />
      <Categories />
      <Products />
    </>
  );
}