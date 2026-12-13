import {
  ArrowUpRight,
  FileText,
  LayoutDashboard,
  Mail,
  Menu,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/cv-builder", label: "CV Builder", icon: FileText },
  { to: "/ats-optimizer", label: "ATS Optimizer", icon: ScanSearch },
  { to: "/cover-letter", label: "Cover Letter", icon: Sparkles },
  { to: "/professional-email", label: "Professional Email", icon: Mail },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [navigationOpen, setNavigationOpen] = useState(false);
  const currentPage = navigation.find((item) => item.to === pathname)?.label ?? "Workspace";

  return (
    <div className="app-shell">
      <aside className={`sidebar ${navigationOpen ? "sidebar-open" : ""}`} aria-label="CareerCraft navigation">
        <Link to="/" className="brand" onClick={() => setNavigationOpen(false)}>
          <span className="brand-emblem" aria-hidden="true">C</span>
          <span className="brand-name">CareerCraft<span className="brand-ai">AI</span></span>
        </Link>

        <div className="nav-caption">WORKSPACE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <Link
                to={item.to}
                key={item.to}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setNavigationOpen(false)}
              >
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{item.label}</span>
                {active && <span className="nav-active-mark" aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-shield"><ShieldCheck size={17} aria-hidden="true" /></div>
          <p className="sidebar-note-title">Your work stays yours</p>
          <p className="sidebar-note-copy">CareerCraft doesn’t save your applicant details. Review every AI draft before using it.</p>
          <div className="sidebar-program">CAPACITI · AI Skills Acceleration</div>
        </div>
      </aside>

      {navigationOpen && (
        <button type="button" className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setNavigationOpen(false)} />
      )}

      <div className="main-panel">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={navigationOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={navigationOpen}
            onClick={() => setNavigationOpen((open) => !open)}
          >
            {navigationOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <div className="topbar-location"><span>Career workspace</span><span className="crumb-separator">/</span><strong>{currentPage}</strong></div>
          <div className="session-badge"><span className="session-dot" /><span>Session only</span><ArrowUpRight size={13} aria-hidden="true" /></div>
        </header>

        <main className="main-content">{children}</main>
        <footer className="site-footer">
          <span>CareerCraft AI <span className="footer-separator">·</span> CAPACITI AI Skills Acceleration Programme</span>
          <span>Clear drafts. Honest applications.</span>
        </footer>
      </div>
    </div>
  );
}