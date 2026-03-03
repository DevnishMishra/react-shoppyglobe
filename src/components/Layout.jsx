import Header from "./Header";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header />
      <main className="p-6 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;