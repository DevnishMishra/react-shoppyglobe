import { useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleOrder() {
    dispatch(clearCart());
    alert("Order placed successfully!");
    navigate("/");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <button
        onClick={handleOrder}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;