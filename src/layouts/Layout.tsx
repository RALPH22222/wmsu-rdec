import { NotificationBell } from '../components/NotificationBell';
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, ChevronRight } from 'lucide-react';
import { ProponentSidebar } from '../components/proponentComponent/ProponentSidebar';
import { AdminSidebar } from '../components/adminComponent/AdminSidebar';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const { profile } = useAuth();
  // Admin is the superset of every role: keep the unified admin sidebar in every tree.
  const Sidebar = profile?.role === 'ADMIN' ? AdminSidebar : ProponentSidebar;

  const getPageTitle = () => {
    if (location.pathname === '/proponent/tracker') return 'Proposal Progress Tracker';
    if (location.pathname.startsWith('/proponent/proposals/')) return 'Concept Proposal Details & Feedback';
    if (location.pathname === '/proponent/profile') return 'Institutional Profile & Affiliation';
    if (location.pathname === '/proponent/detailed-proposals') return 'Detailed Proposal Submission Hub';
    if (location.pathname === '/proponent/aihr-invitations') return 'AIHR Invitations';
    if (location.pathname === '/proponent/external-funding') return 'External Funding Endorsement Request';
    if (location.pathname === '/proponent/budget') return 'Line-Item Budget Allocation';
    if (location.pathname.startsWith('/proponent/memos/preview') || location.pathname.includes('/memos/') && location.pathname.includes('/preview')) {
      return 'Official Document Preview';
    }
    if (location.pathname.startsWith('/proponent/memos')) return 'Official Memoranda Desk';
    if (
      location.pathname === '/proponent/documents' ||
      location.pathname === '/proponent/letters' ||
      location.pathname === '/proponent/contracts'
    ) {
      return 'Documents';
    }
    if (location.pathname.includes('/contract-preview')) {
      return 'Professional Service Contract (PSC) Preview';
    }
    if (location.pathname.includes('/letter-preview') || location.pathname.includes('/preview')) {
      return 'Official Document Preview';
    }
    if (location.pathname === '/proponent/revisions') return 'Technical Review Feedback & Revision History';
    return 'Concept Proposal Submission';
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row text-slate-800 font-sans selection:bg-[#C8102E] selection:text-white">
      {/* Shared Proponent Sidebar (w-72 matching RPDU); admin sees the unified sidebar */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        {/* Scoped Arrow Animation */}
        <style>{`
          @keyframes arrowMove {
            0%, 100% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(6px);
            }
          }
          .animate-arrow-move {
            animation: arrowMove 1.1s ease-in-out infinite;
          }
        `}</style>

        {/* Proponent Header / Navbar matching RPDU */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1 mr-2">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              aria-label="Open Sidebar Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Current Page Indicator with Animated Moving Arrow ">" */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <ChevronRight className="w-6 h-6 sm:w-6.5 sm:h-6.5 text-[#C8102E] animate-arrow-move shrink-0" strokeWidth={2.5} />
              <h1 className="text-sm sm:text-base lg:text-lg font-semibold text-slate-800 tracking-tight truncate">
                {getPageTitle()}
              </h1>
            </div>
          </div>

          {/* Right Header: Notifications matching RPDU */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <NotificationBell />
          </div>
        </header>

        {/* Proponent Main Workspace */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 w-full max-w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
