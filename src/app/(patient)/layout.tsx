import { Header } from "@/components/shared/header";
import { MobileNav } from "@/components/shared/mobile-nav";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#EDE7E1" }}>
      <Header portal="patient" userName="María Alfonso" authenticated={true} />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <MobileNav portal="patient" />
    </div>
  );
}
