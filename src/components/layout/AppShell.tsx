// ==========================================
// App Shell - Production Layout (Desktop + Mobile)
// ==========================================

import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useSOSContext } from "../../contexts/SOSContext";
import { SOSMode } from "../sos/SOSMode";
import { BottomNav } from "./BottomNav";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppShell() {
  const { isSOSActive } = useSOSContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // When SOS is active, show full-screen SOS mode
  if (isSOSActive) {
    return <SOSMode />;
  }

  return (
    <div className="min-h-screen bg-[#030712] text-white flex relative">
      {/* Desktop Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        <main className="flex-1 pb-20 lg:pb-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>

        {/* Mobile Bottom Nav only */}
        <div className="lg:hidden">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
