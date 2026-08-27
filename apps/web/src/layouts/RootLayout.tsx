import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";

function RootLayout() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;