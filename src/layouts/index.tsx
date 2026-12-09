import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="bg-[#f6fbf7]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
