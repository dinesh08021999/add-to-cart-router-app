import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <Link to="/" className="font-bold text-xl">
        🛍 Products
      </Link>
      <Link to="/cart" className="font-semibold">
        Cart ({cartCount})
      </Link>
    </nav>
  );
}

export default Navbar;
