import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const cartItems = useSelector((state) => state.cart.items);

  const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center sticky top-0 shadow-md z-50">
      <Link to="/" className="text-xl font-bold hover:text-gray-200 transition">ShoppyGlobe</Link>

      <nav className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({totalQty})</Link>
      </nav>
    </header>
  );
}

export default Header;