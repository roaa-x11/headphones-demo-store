import { Container } from "react-bootstrap";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Features from "../components/sections/Features";
import Colors from "../components/sections/Colors";
import Design from "../components/sections/Design";
import Reviews from "../components/sections/Reviews";
import ProductList from "../components/products/ProductList";
import { products } from "../data/products";

const Landing = () => (
  <>
    <Hero />
    <About />
    <Features />
    <Colors />
    <Design />
    <Reviews />

    <section id="product" className="py-5 my-5">
      <Container>
        <ProductList products={products} />
      </Container>
    </section>
  </>
);

export default Landing;