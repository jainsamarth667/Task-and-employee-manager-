import { ProtectedTopBar } from "@/components/home/protected-top-bar";
import { Footer } from "@/components/footer";
import { Sidebar } from "@/components/sidebar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col p-3 sm:p-6 lg:p-10">
        {/* Top bar - protected variant with logout */}
        <ProtectedTopBar />

        {/* Protected layout with sidebar */}
        <div className="mt-6 sm:mt-8 flex flex-1 gap-4 sm:gap-6">
          {/* Left responsive sidebar - hidden on very small screens */}
          <div className="hidden xs:block flex-shrink-0">
            <Sidebar />
          </div>

          {/* Main protected content */}
          <section className="flex-1 w-full flex flex-col gap-6 sm:gap-10 min-w-0">
            {children}
          </section>
        </div>

        {/* Footer with theme switcher */}
        <Footer />
      </div>
    </main>
  );
}
