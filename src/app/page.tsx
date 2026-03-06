"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Star, ChevronRight } from "lucide-react";
import { MOCK_PROFESSIONALS } from "@/lib/mock-data";

const CATEGORIES = [
  { label: "Psicología",   icon: "🧠" },
  { label: "Nutrición",    icon: "🌿" },
  { label: "Coaching",     icon: "✨" },
  { label: "Astrología",   icon: "🌙" },
  { label: "Mindfulness",  icon: "☯️" },
  { label: "Yoga",         icon: "🧘" },
  { label: "Psiquiatría",  icon: "💊" },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("Psicología");

  return (
    <div className="min-h-screen" style={{ background: "#FDFBF8" }}>

      {/* ─── Header ─── */}
      <header className="bg-[#5A634F] h-14 flex items-center px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link href="/">
            <Image src="/logos/logo-blanco.png" alt="Insside" width={110} height={32} className="h-7 w-auto" priority />
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#profesionales" className="text-sm text-white/80 hover:text-white transition-colors">Servicios</Link>
            <Link href="/soporte" className="text-sm text-white/80 hover:text-white transition-colors">Soporte</Link>
          </nav>
          <Link href="/login"
            className="text-sm font-semibold bg-white text-[#5A634F] px-4 py-1.5 rounded-lg hover:bg-[#EDE7E1] transition-colors">
            Iniciar Sesión
          </Link>
        </div>
      </header>

      {/* ─── Hero: role selection ─── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-14 text-center">
          <h1 className="text-4xl font-bold text-[#262525] mb-3 leading-tight">
            Encontrá tu espacio<br/>de crecimiento
          </h1>
          <p className="text-gray-500 text-lg mb-10">
            En Insside tenés un lugar para potenciarte, crecer y ser vos mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">
            <Link href="/login?role=patient"
              className="flex-1 bg-[#5A634F] text-white rounded-2xl p-6 text-left hover:bg-[#2D3425] transition-colors group">
              <div className="text-3xl mb-3">🌱</div>
              <p className="font-bold text-base mb-1">Soy Paciente</p>
              <p className="text-white/70 text-sm">Encontrá el especialista ideal para tu proceso</p>
              <div className="flex items-center gap-1 mt-4 text-white/60 text-xs font-medium group-hover:text-white/90 transition-colors">
                Comenzar <ChevronRight size={13}/>
              </div>
            </Link>
            <Link href="/login?role=professional"
              className="flex-1 border-2 border-[#5A634F] text-[#5A634F] rounded-2xl p-6 text-left hover:bg-[#EDE7E1] transition-colors group bg-white">
              <div className="text-3xl mb-3">🩺</div>
              <p className="font-bold text-base mb-1">Soy Especialista</p>
              <p className="text-gray-500 text-sm">Gestioná tus sesiones y conectá con pacientes</p>
              <div className="flex items-center gap-1 mt-4 text-[#5A634F]/60 text-xs font-medium group-hover:text-[#5A634F] transition-colors">
                Comenzar <ChevronRight size={13}/>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* ─── Quiz Banner ─── */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <h3 className="font-semibold text-[#262525] text-base mb-1">¿No sabes por dónde empezar?</h3>
            <p className="text-sm text-gray-500">Realizá nuestro test de 5 pasos para encontrar tu camino ideal dentro de Insside.</p>
          </div>
          <Link href="/login?role=patient"
            className="shrink-0 bg-[#262525] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#5A634F] transition-colors">
            Tomar el Test
          </Link>
        </div>

        {/* ─── Professionals ─── */}
        <div id="profesionales">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#262525] mb-1">Encuentra a tu nuevo profesional</h2>
            <p className="text-sm text-gray-500">Seleccioná el tipo de servicio que querés explorar y conocé a nuestros profesionales.</p>
          </div>

          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button key={cat.label} onClick={() => setActiveCategory(cat.label)}
                className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                  activeCategory === cat.label
                    ? "bg-white border-[#E3812F] text-[#E3812F] shadow-sm"
                    : "bg-white border-gray-200 text-gray-600 hover:border-[#B5BC8F] hover:text-[#5A634F]"
                }`}>
                <span className="text-base leading-none">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {MOCK_PROFESSIONALS.map((pro) => (
              <Link key={pro.id} href="/login?role=patient"
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-0.5 transition-all group cursor-pointer">
                <div className="relative h-52 overflow-hidden bg-[#EDE7E1]">
                  <Image src={pro.image || ""} alt={pro.name} fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
                <div className="p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] bg-[#EDE7E1] text-gray-600 px-2.5 py-0.5 rounded-lg font-medium">
                      {pro.title.split(" ")[0]}
                    </span>
                    <div className="flex items-center gap-0.5">
                      <Star size={11} className="fill-amber-400 text-amber-400"/>
                      <span className="text-xs font-semibold text-gray-700">{pro.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-sm text-[#262525] leading-tight">{pro.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{pro.bio}</p>
                  <p className="text-sm font-bold text-[#262525] mt-2">${pro.sessionPrice}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* ─── Footer ─── */}
      <footer className="bg-[#5A634F] text-white/60 text-xs text-center py-6 mt-12">
        © 2026 Insside · <Link href="#" className="hover:text-white transition-colors">Términos</Link> · <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
      </footer>
    </div>
  );
}
