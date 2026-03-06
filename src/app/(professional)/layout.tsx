import { Header } from "@/components/shared/header";
import { MobileNav } from "@/components/shared/mobile-nav";

export default function ProfessionalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF8]">
      <Header portal="professional" userName="Gonzalo Arriaga" authenticated={true} />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <MobileNav portal="professional" />
    </div>
  );
}
