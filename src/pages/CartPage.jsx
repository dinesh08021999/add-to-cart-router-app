import CartItem from "../components/CartItem";

function CartPage({ cart, removeFromCart, setCart }) {
  // Update quantity function
  const updateQuantity = (id, type) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === "inc"
                  ? item.quantity + 1
                  : Math.max(item.quantity - 1, 1),
            }
          : item
      )
    );
  };

  // Total Price
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Apply 10% discount
  const discountedPrice = totalPrice * 0.9;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          ))}

          <div className="mt-6 text-xl font-semibold bg-gray-100 p-4 rounded-lg">
            <p>Total: ${totalPrice.toFixed(2)}</p>
            <p className="text-green-600">
              After 10% Discount: ${discountedPrice.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
