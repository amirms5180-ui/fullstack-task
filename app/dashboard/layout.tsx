import Sidebar from "../component/sidebar";
import Header from "../component/header";
import { ClientsProvider } from "../component/_context/clientContext";
import { ProjectProvider } from "../component/_context/projectContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProjectProvider>
      <ClientsProvider>
        <div className="bg-black-12 flex h-screen w-full overflow-hidden">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <Header />
            <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6">
              {children}
            </main>
          </div>
        </div>
      </ClientsProvider>
    </ProjectProvider>
  );
}
