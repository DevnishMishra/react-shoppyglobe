import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="border rounded-xl shadow hover:shadow-lg hover:scale-105 p-4 transition duration-300">
      <img src={product.thumbnail} className="h-40 mx-auto object-contain" />

      <h2 className="font-semibold mt-3 line-clamp-1">{product.title}</h2>
      <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>

      <div className="flex gap-2 mt-4">
        <Link
          to={`/product/${product.id}`}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          View
        </Link>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object.isRequired
};

export default ProductCard;