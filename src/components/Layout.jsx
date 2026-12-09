import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen lg:flex">
      <Navbar />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}