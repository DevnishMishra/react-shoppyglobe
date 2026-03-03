import { RouterProvider } from "react-router-dom";
import router from "./router";
function App() {
  return<>
  <RouterProvider router={router} />;
  <h1 className="text-3xl text-center mt-10">ShoppyGlobe</h1>
  
  </> 
}
export default App
