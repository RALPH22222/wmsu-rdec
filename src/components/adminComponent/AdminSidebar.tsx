import { useState } from 'react';
import {
  Archive,
  Calendar,
  CalendarCheck,
  ClipboardCheck,
  ClipboardList,
  DollarSign,
  FileSignature,
  FileText,
  FileUp,
  Gavel,
  FolderArchive,
  Handshake,
  History,
  LayoutDashboard,
  LogOut,
  Mail,
  Receipt,
  ScrollText,
  User,
  Users,
  X,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { formatUserFullName } from '../../utils/userUtils';
import { LogoutModal } from './LogoutModal';

export type AdminSidebarProps = { mobileOpen?: boolean; onCloseMobile?: () => void };

// Admin is the superset of every role. The RPDU section links to the admin-mounted
// RPDU pages (/admin/*); the Evaluator and Proponent sections link to those roles'
// existing trees, which the admin may act in with its own account.
const navGroups = [
  {
    id: 'rpdu-pipeline',
    label: 'Proposal Pipeline',
    items: [
      { name: 'Call for Proposals', path: '/admin', icon: Calendar },
      { name: 'Preliminary Screening', path: '/admin/screening', icon: ClipboardCheck },
      { name: 'Technical Evaluations', path: '/admin/evaluations', icon: Users },
      { name: 'AIHR Invitations', path: '/admin/aihr-invitations', icon: Mail },
      { name: 'AIHR & En Banc', path: '/admin/aihr', icon: Gavel },
      { name: 'Outsourced Projects', path: '/admin/outsourced-projects', icon: FolderArchive },
      // These two have no admin-specific page; they reuse the RPDU routes (admin is
      // admitted by the route guard and keeps the unified sidebar there).
      { name: 'External Funding Requests', path: '/rpdu/external-funding', icon: Handshake },
      { name: 'Budget Allocations', path: '/rpdu/budgets', icon: Receipt },
      { name: 'Inception Scheduling', path: '/admin/scheduling', icon: CalendarCheck },
      { name: 'Official Memorandums', path: '/admin/memos', icon: ScrollText },
      { name: 'Official Letters & Contracts', path: '/admin/letters', icon: Mail },
      { name: 'Issued Documents Archive', path: '/admin/archive', icon: Archive },
    ],
  },
  {
    id: 'evaluator-desk',
    label: 'Evaluator Desk',
    items: [
      { name: 'Evaluator Dashboard', path: '/evaluator', icon: LayoutDashboard },
      { name: 'Assigned Reviews', path: '/evaluator/reviews', icon: ClipboardList },
      { name: 'Invitation Letters', path: '/evaluator/letters', icon: FileText },
    ],
  },
  {
    id: 'proponent-portal',
    label: 'Proponent Portal',
    items: [
      { name: 'Concept Proposal', path: '/proponent', icon: FileText },
      { name: 'Detailed Proposal', path: '/proponent/detailed-proposals', icon: FileUp },
      { name: 'AIHR Invitations', path: '/proponent/aihr-invitations', icon: Mail },
      { name: 'External Funding', path: '/proponent/external-funding', icon: Handshake },
      { name: 'Evaluation & Revisions', path: '/proponent/revisions', icon: History },
      { name: 'Budget Allocation', path: '/proponent/budget', icon: DollarSign },
      { name: 'Documents & Contracts', path: '/proponent/documents', icon: FileSignature },
      { name: 'Memorandums', path: '/proponent/memos', icon: ScrollText },
    ],
  },
];

// Root paths must not match every sub-route via prefix; they get explicit extras.
const ROOT_PATHS = new Set(['/admin', '/evaluator', '/proponent']);
const EXTRA_ACTIVE: Record<string, (p: string) => boolean> = {
  '/admin': (p) => p.startsWith('/admin/calls/'),
  '/admin/memos': (p) => p.startsWith('/admin/aihr-memos'),
  '/admin/archive': (p) => p.startsWith('/admin/issued-documents'),
  '/proponent': (p) =>
    p === '/proponent/submit' ||
    p === '/proponent/tracker' ||
    p === '/dashboard' ||
    p.startsWith('/proponent/proposals/'),
  '/proponent/documents': (p) => p.startsWith('/proponent/letters') || p.startsWith('/proponent/contracts'),
};

const isActivePath = (pathname: string, path: string) => {
  if (pathname === path) return true;
  if (EXTRA_ACTIVE[path]?.(pathname)) return true;
  if (!ROOT_PATHS.has(path) && pathname.startsWith(`${path}/`)) return true;
  return false;
};

export function AdminSidebar({ mobileOpen = false, onCloseMobile }: AdminSidebarProps) {
  const { user, profile, loadingProfile, signOut } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const fullName = formatUserFullName(profile, user, 'Administrator');

  const logout = async () => {
    setLoggingOut(true);
    try {
      await signOut();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoggingOut(false);
      setLogoutOpen(false);
    }
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close admin menu"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-xs lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col overflow-hidden border-r border-slate-300 bg-slate-100 text-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Top Header / Branding */}
          <div className="shrink-0 border-b border-slate-200/90 bg-white/70 p-5">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="flex shrink-0 items-center -space-x-2">
                  <div className="relative z-10 h-9 w-9 overflow-hidden rounded-full bg-white p-0.5 shadow-2xs ring-2 ring-slate-300">
                    <img src="/WMSU.png" alt="WMSU" className="h-full w-full rounded-full object-contain" />
                  </div>
                  <div className="relative h-9 w-9 overflow-hidden rounded-full bg-white p-0.5 shadow-2xs ring-2 ring-slate-300">
                    <img src="/RDEC-WMSU.png" alt="RDEC" className="h-full w-full rounded-full object-contain" />
                  </div>
                </div>
                <div className="leading-tight">
                  <span className="block text-base font-extrabold uppercase tracking-tight text-slate-900 sm:text-lg">
                    WMSU <span className="text-brand">RDEC</span>
                  </span>
                  <span className="inline-block rounded-xs border border-brand-dark bg-brand-dark px-1.5 py-0.2 text-[9px] font-black uppercase tracking-wider text-white">
                    Admin Console
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close Sidebar"
                className="cursor-pointer rounded-sm p-1.5 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700 lg:hidden"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Navigation Section */}
          <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3.5 py-4" aria-label="Admin navigation">
            {navGroups.map((group, groupIndex) => (
              <div
                key={group.id}
                role="group"
                aria-labelledby={`admin-nav-group-${group.id}`}
                className={groupIndex > 0 ? 'border-t border-slate-200 pt-3.5' : undefined}
              >
                <p
                  id={`admin-nav-group-${group.id}`}
                  className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500"
                >
                  {group.label}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const active = isActivePath(pathname, item.path);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={onCloseMobile}
                        aria-current={active ? 'page' : undefined}
                        className={`group flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-xs font-semibold transition-all border ${
                          active
                            ? 'border-brand-dark bg-brand-dark text-white shadow-2xs'
                            : 'border-transparent text-slate-700 hover:border-slate-300 hover:bg-white/80 hover:text-slate-900'
                        }`}
                      >
                        <Icon
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            active ? 'text-white' : 'text-slate-500 group-hover:text-slate-800'
                          }`}
                        />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom User Profile Section */}
        <div className="shrink-0 border-t border-slate-200 bg-slate-200/60 p-3.5">
          <div className="flex items-center justify-between gap-3 rounded-sm border border-slate-300 bg-white p-3 shadow-2xs">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-brand-dark bg-brand-dark text-white">
                <User className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                {loadingProfile && !profile ? (
                  <div className="space-y-1.5 py-0.5">
                    <div className="h-3.5 w-28 animate-pulse rounded-xs bg-slate-100" />
                    <div className="h-2.5 w-20 animate-pulse rounded-xs bg-slate-100" />
                  </div>
                ) : (
                  <>
                    <p className="truncate text-sm font-bold leading-snug text-slate-900" title={fullName}>
                      {fullName}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-slate-600">
                      System Administrator
                    </p>
                  </>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLogoutOpen(true)}
              title="Sign Out"
              aria-label="Sign Out"
              className="shrink-0 cursor-pointer rounded-sm p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-brand"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </aside>
      <LogoutModal
        isOpen={logoutOpen}
        onClose={() => {
          if (!loggingOut) setLogoutOpen(false);
        }}
        onConfirm={logout}
        loading={loggingOut}
      />
    </>
  );
}
