import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchProduct() {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
    }
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <img src={product.thumbnail} className="w-80 object-contain" />

      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-4">{product.description}</p>
        <p className="mt-4 text-blue-600 font-bold text-xl">₹{product.price}</p>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="bg-blue-600 text-white px-6 py-2 mt-4 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;