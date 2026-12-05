import Sidebar from "../component/sidebar";
import Header from "../component/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-black-12">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto p-6 pr-0 pb-1 pl-7">
          {children}
        </main>
      </div>
    </div>
  );
}