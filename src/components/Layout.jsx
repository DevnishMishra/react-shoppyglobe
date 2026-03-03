import Header from "./Header";
import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import Loader from "./Loader";

function Layout() {
  return (
    <>
      <Header />
<Suspense fallback={<Loader />}>
  <Outlet />
</Suspense>
    </>
  );
}

export default Layout;