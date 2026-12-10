import Link from "next/link";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/students" aria-label="Cedar Grove home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z" />
              <path d="M6.5 9.2v5.1c3.4 2.7 7.6 2.7 11 0V9.2M21 8v6" />
            </svg>
          </span>
          <span className="brand-copy">
            <strong>Cedar Grove</strong>
            <small>SCHOOL PORTAL</small>
          </span>
        </Link>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <Link className="nav-link nav-link-active" href="/students">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
            </svg>
            Students
          </Link>
          <Link className="nav-link" href="/students/new">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M16 20v-1.6a3.4 3.4 0 0 0-3.4-3.4H7.4A3.4 3.4 0 0 0 4 18.4V20" />
              <circle cx="10" cy="7.5" r="3.5" />
              <path d="M19 8v6m-3-3h6" />
            </svg>
            Add student
          </Link>
        </nav>
        <span className="header-caption">SCHOOL ADMINISTRATION</span>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}
