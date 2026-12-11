import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import MobileNav from "../components/MobileNav";
import FAB from "../components/FAB";
import DashboardGuard from "../components/DashboardGuard";
import { ConnectAppsProvider } from "../components/apps/ConnectApps";

/**
 * Shared layout for all dashboard sub-routes.
 * Includes Sidebar, TopBar, MobileNav, and FAB so every page
 * gets consistent navigation chrome.
 * Step 5D-2: ConnectAppsProvider lets any page open the Connect Apps pop-up.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardGuard>
      <ConnectAppsProvider>
      <div className="min-h-screen relative" style={{ background: "var(--bg-body)" }}>
        {/* Ambient Background */}
        <div className="bg-ambient pointer-events-none z-0" />

        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="relative z-10 lg:pl-[72px]">
          {/* Top Bar */}
          <TopBar />

          {/* Page Content */}
          <main className="dash-main px-4 sm:px-6 space-y-4 lg:space-y-5">
            {children}
          </main>
        </div>

        {/* Mobile Bottom Nav */}
        <MobileNav />

        {/* Mobile FAB for Hybrid AI Assistant */}
        <FAB />
      </div>
      </ConnectAppsProvider>
    </DashboardGuard>
  );
}
