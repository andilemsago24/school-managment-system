import Link from "next/link";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/students">
          School Management
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/students">Students</Link>
        </nav>
      </header>
      <main className="main-content">{children}</main>
    </div>
  );
}
