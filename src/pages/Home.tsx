import { getProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const products = getProducts();
  return (
    <div className="page">
      <div className="home-hero">
        <h1>Bem vindo ao Showping</h1>
        <p className="home-subtitle">Descubra produtos incríveis por preços baixos</p>
      </div>
      <div className="container">
        <h2 className="page-title">Nossos produtos</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
