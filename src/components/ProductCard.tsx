import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.description} className="product-card-image" />
      <div className="product-card-content">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">R${product.price}</p>
        <div className="product-card-actions">
          <Link to="" className="btn btn-primary">
            Veja mais
          </Link>
          <button className="btn btn-secundary">+ carrinho</button>
        </div>
      </div>
    </div>
  );
}
