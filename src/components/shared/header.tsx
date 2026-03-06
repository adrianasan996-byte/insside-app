"use client";
import Link from "next/link";
import Image from "next/image";
import { Bell, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";

interface HeaderProps { portal: "patient" | "professional" | "admin"; userName?: string; authenticated?: boolean; }

const PATIENT_NAV = [
  { label: "Inicio", href: "/dashboard" },
  { label: "Servicios", href: "/servicios" },
  { label: "Mis Servicios", href: "/mis-servicios" },
  { label: "Calendario", href: "/calendario" },
  { label: "Chat", href: "/chat" },
  { label: "Soporte", href: "/soporte" },
];
const PRO_NAV = [
  { label: "Dashboard", href: "/pro/dashboard" },
  { label: "Mis Servicios", href: "/pro/mis-servicios" },
  { label: "Clientes", href: "/pro/mis-clientes" },
  { label: "Calendario", href: "/pro/calendario" },
  { label: "Chat", href: "/pro/chat" },
];

export function Header({ portal, userName = "María", authenticated = true }: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const unread = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
  const nav = portal === "professional" ? PRO_NAV : PATIENT_NAV;
  const initials = userName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const isActive = (href: string) => {
    if (href === "/dashboard" || href === "/pro/dashboard") return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 bg-[#5A634F] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link href={portal === "professional" ? "/pro/dashboard" : "/dashboard"} className="shrink-0">
          <Image src="/logos/logo-blanco.png" alt="Insside" width={110} height={32} className="h-7 w-auto object-contain" priority />
        </Link>
        {authenticated && (
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-full transition-colors font-medium",
                  isActive(item.href)
                    ? "bg-white text-[#5A634F]"
                    : "text-white/80 hover:text-white hover:bg-white/15"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="flex items-center gap-2">
          {!authenticated ? (
            <>
              <Link href="/login" className="text-sm text-white/80 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/10 transition-colors">Iniciar sesión</Link>
              <Link href="/register" className="text-sm bg-[#E8782A] text-white px-4 py-1.5 rounded-lg hover:bg-[#C45E18] transition-colors font-medium">Registrarse</Link>
            </>
          ) : (
            <>
              <div className="relative">
                <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <Bell size={18} />
                  {unread > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-[#E8782A] rounded-full text-[10px] flex items-center justify-center font-bold">{unread}</span>}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    <div className="px-4 py-3 bg-[#5A634F] text-white flex items-center justify-between">
                      <span className="font-semibold text-sm">Notificaciones</span>
                      <button onClick={() => setNotifOpen(false)}><X size={14} /></button>
                    </div>
                    <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
                      {MOCK_NOTIFICATIONS.map((n) => (
                        <div key={n.id} className={cn("px-4 py-3 flex gap-3 hover:bg-gray-50 cursor-pointer", !n.read && "bg-[#EDE7E1]")}>
                          <div className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", n.type === "message" ? "bg-[#E8782A]" : "bg-[#5A634F]", n.read && "opacity-30")} />
                          <div>
                            <p className="text-xs font-semibold text-gray-800">{n.title}</p>
                            <p className="text-xs text-gray-500">{n.description}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 rounded-lg px-2 py-1 transition-colors">
                <Avatar className="h-7 w-7"><AvatarFallback className="text-xs">{initials}</AvatarFallback></Avatar>
                <span className="text-sm hidden sm:block">{userName}</span>
                <ChevronDown size={14} className="hidden sm:block text-white/70" />
              </div>
            </>
          )}
          {authenticated && (
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </div>
      {menuOpen && authenticated && (
        <div className="lg:hidden bg-[#2D3425] border-t border-white/10">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "block px-4 py-3 text-sm transition-colors border-b border-white/5",
                isActive(item.href)
                  ? "text-white font-semibold bg-white/10"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
