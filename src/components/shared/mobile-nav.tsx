"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, BookOpen, MessageCircle, User, LayoutDashboard, Users, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileNavProps { portal: "patient" | "professional"; }
const PATIENT_TABS = [
  { label: "Inicio", href: "/dashboard", icon: Home },
  { label: "Servicios", href: "/servicios", icon: Compass },
  { label: "Sesiones", href: "/mis-servicios", icon: BookOpen },
  { label: "Chat", href: "/chat", icon: MessageCircle },
  { label: "Perfil", href: "/perfil", icon: User },
];
const PRO_TABS = [
  { label: "Dashboard", href: "/pro/dashboard", icon: LayoutDashboard },
  { label: "Servicios", href: "/pro/mis-servicios", icon: BookOpen },
  { label: "Clientes", href: "/pro/mis-clientes", icon: Users },
  { label: "Chat", href: "/pro/chat", icon: MessageCircle },
  { label: "Perfil", href: "/pro/perfil", icon: User },
];

export function MobileNav({ portal }: MobileNavProps) {
  const pathname = usePathname();
  const tabs = portal === "professional" ? PRO_TABS : PATIENT_TABS;
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href || pathname.startsWith(tab.href + "/");
          return (
            <Link key={tab.href} href={tab.href} className={cn("flex flex-col items-center justify-center gap-0.5 px-2 py-1 flex-1 transition-colors", active ? "text-[#5A634F]" : "text-gray-400")}>
              <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
              <span className="text-[10px] font-medium truncate">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
