import { PortalNav } from "@/components/portal/PortalNav";

export default function PortalAuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/30">
      <PortalNav />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
