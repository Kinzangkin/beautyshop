import { SidebarAdmin } from "@/components/layout/sidebar-admin";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FDF9F5] flex">
      <SidebarAdmin />
      <div className="flex-1 ml-64 flex flex-col">
        {/* Simple Header */}
        <header className="h-20 bg-white border-b border-border px-8 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-xl font-serif text-primary">Overview</h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-serif font-bold">
              A
            </div>
          </div>
        </header>
        
        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
