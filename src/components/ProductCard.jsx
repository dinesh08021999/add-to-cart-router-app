function ProductCard({ product, addToCart, removeFromCart, inCart }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />
      <h3 className="font-semibold mt-2">{product.title}</h3>
      <p className="text-gray-600">${product.price}</p>
      <p className="text-sm line-clamp-2">{product.description}</p>
      {inCart ? (
        <button
          onClick={() => removeFromCart(product.id)}
          className="mt-2 bg-red-500 text-white px-4 py-2 rounded w-full"
        >
          Remove from Cart
        </button>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className="mt-2 bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default ProductCard;
