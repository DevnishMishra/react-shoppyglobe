import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/cart/cartSlice";

function Home() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.cart.searchTerm);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
      async function fetchProducts() {
       try {
        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  fetchProducts();
}, []);
   if (loading) return <Loader />;
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search product..."
        className="border p-2 mb-6 w-full rounded"
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default Home;