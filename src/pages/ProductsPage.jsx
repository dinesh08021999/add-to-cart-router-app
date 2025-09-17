import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function ProductsPage({ addToCart, cart, removeFromCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {products.map((product) => {
        const inCart = cart.some((item) => item.id === product.id);
        return (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            inCart={inCart}
          />
        );
      })}
    </div>
  );
}

export default ProductsPage;
