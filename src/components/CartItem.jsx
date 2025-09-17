function CartItem({ item, removeFromCart, updateQuantity }) {
  return (
    <div className="flex justify-between items-center border p-4 rounded-lg bg-white shadow">
      <div className="flex items-center gap-4">
        <img src={item.image} alt={item.title} className="h-16 w-16 object-contain" />
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-gray-600">
            ${item.price} x {item.quantity} ={" "}
            <span className="font-bold">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, "dec")}
          className="px-2 bg-gray-300 rounded"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, "inc")}
          className="px-2 bg-gray-300 rounded"
        >
          +
        </button>
        <button
          onClick={() => removeFromCart(item.id)}
          className="ml-4 bg-red-500 text-white px-3 py-1 rounded"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
