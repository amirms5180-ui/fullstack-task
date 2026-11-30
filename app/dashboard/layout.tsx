import Sidebar from "../component/sidebar";
import Header from "../component/Header";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1">
        <Header/>
      <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}