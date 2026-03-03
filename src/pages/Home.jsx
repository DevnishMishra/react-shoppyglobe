import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/cart/cartSlice";
import Loader from "../components/Loader";

function Home() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.cart.searchTerm);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState("");
  const[error,setError]=useState(null);
    


    //Debounce logic
     useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchTerm(input));
    }, 500);

    return () => clearTimeout(timer);
  }, [input, dispatch]);

    //Fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);
  //Loading and error states
   if (loading) return <Loader />;
    //Error state
      if (error)
    return (
      <div className="text-center mt-20">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
    //Filter products based on search term
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search product..."
        value={input}
        className="border p-2 mb-6 w-full rounded"
        onChange={(e) => setInput(e.target.value)}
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