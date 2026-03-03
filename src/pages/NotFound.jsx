import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-4">Page Not Found</p>
      <Link to="/" className="text-blue-600 mt-4 block">
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;