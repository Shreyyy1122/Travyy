import { Outlet } from "react-router-dom";

import AppNavbar from "@/components/common/AppNavbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#020817] text-white">
      <AppNavbar />

      <main>
        <Outlet />
      </main>
    </div>
  );
}