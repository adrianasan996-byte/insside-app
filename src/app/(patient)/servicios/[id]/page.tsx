import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { MOCK_PROFESSIONALS } from "@/lib/mock-data";

const PLANS = [
  {
    id: 1, name: "Sesión Inicial", price: 20, period: "una vez",
    features: ["Sesión de 50 minutos", "Acceso al chat privado"],
    active: true,
  },
  {
    id: 2, name: "Cuponera", price: 130, period: "una vez",
    features: ["Sesión de 50 minutos", "Acceso al chat privado", "Plan de seguimiento", "Descuentos especiales"],
    active: false,
  },
  {
    id: 3, name: "Mensualidad", price: 50, period: "por mes",
    features: ["4 sesiones de 50 minutos", "Acceso al chat privado", "Plan de seguimiento", "Descuentos especiales"],
    active: false,
  },
  {
    id: 4, name: "Sesión Individual", price: 30, period: "por mes",
    features: ["4 sesiones de 50 minutos", "Acceso al chat privado", "Plan de seguimiento", "Descuentos especiales"],
    active: false,
  },
];

const REVIEWS = [
  { id: "r1", title: "Gran profesional", text: "At nobis accusantium eos doloremque eveniet doloribus sapiente. Pariatur quam quia eus. Illo laborum voluptatem velit iste modi quo dolore illo sint.", reviewer: "Wilson Fell", date: "Sep 16 2024", rating: 4, av: "WF" },
  { id: "r2", title: "Gran profesional", text: "At nobis accusantium eos doloremque eveniet doloribus sapiente. Pariatur quam quia eus. Illo laborum voluptatem velit iste modi quo dolore illo sint.", reviewer: "Delfina Adams", date: "Sep 17 2024", rating: 4, av: "DA" },
  { id: "r3", title: "Gran profesional", text: "At nobis accusantium eos doloremque eveniet doloribus sapiente. Pariatur quam quia eus. Illo laborum voluptatem velit iste modi quo dolore illo sint.", reviewer: "Sheila Douglas", date: "Aug 23 2024", rating: 4, av: "SD" },
  { id: "r4", title: "Gran profesional", text: "At nobis accusantium eos doloremque eveniet doloribus sapiente. Pariatur quam quia eus. Illo laborum voluptatem velit iste modi quo dolore illo sint.", reviewer: "David Chen", date: "Nov 5 2024", rating: 5, av: "DC" },
];

const TAGS = ["Valor a destacar 1", "Destacado 2", "Destacado 3"];

const Stars = ({ n, size = 13 }: { n: number; size?: number }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map(i => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24"
        fill={i <= Math.floor(n) ? "#F59E0B" : "#E5E7EB"}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
);

export default async function ProProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pro = MOCK_PROFESSIONALS.find(p => p.id === id) ?? MOCK_PROFESSIONALS[0];

  return (
    <div className="pb-20">

      {/* ── Hero banner ── */}
      <div className="relative h-52 bg-gradient-to-r from-[#64C1C4] via-[#B5BC8F] to-[#D9E5DB]">
        {/* Avatar overlapping banner */}
        <div className="absolute -bottom-12 left-6 sm:left-8">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-[#EDE7E1]">
            <Image src={pro.image ?? ""} alt={pro.name} width={96} height={96}
              className="object-cover w-full h-full" />
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Left column ── */}
          <div className="flex-1 min-w-0">

            {/* Name + rating */}
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-[#262525]">{pro.name}</h1>
              <div className="flex items-center gap-1.5">
                <Stars n={pro.rating} />
                <span className="text-sm font-semibold text-[#262525]">{pro.rating}</span>
              </div>
            </div>

            <p className="text-sm text-gray-500 mb-1">Psicóloga recibida de la Universidad Insside</p>
            <p className="text-sm text-gray-400 flex items-center gap-1 mb-4">
              <MapPin size={13} /> {pro.city}, {pro.country}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {TAGS.map(t => (
                <span key={t} className="text-xs bg-[#D9E5DB] text-[#5A634F] px-3 py-1.5 rounded-full font-medium">
                  {t}
                </span>
              ))}
            </div>

            {/* ── Descripción ── */}
            <section className="mb-8">
              <h2 className="text-base font-bold text-[#262525] mb-3">Descripción Personal</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                Consectetur dolor excepturi sed temporibus. Dolorum ab excepturi soluta at qui eum. Expedita omnis eveniet. Odit sit maxime ea fugit totam. Non sed recusandae fugiat eum et exercitationem quia. Nam hic fuglat atque labore voluptatem rerum voluptas. Molestiae odio totam voluptates consequatur totam harum ut. Recusandae repellendus ab odit laboriosam aspernatur.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Expedita vel ea aut itaque qui illum asperiores consectetur illo. Sunt porro harum quam asperiores architecto amet enim. Vitae eos ipsum eveniet porro commodi dolorem est iure. Sit non molestiae expedita culpa molestiae. Sin non similique doloribus nisi. Sint magni non expedita unde est odit id quis recusandas.
              </p>
            </section>

            {/* ── Planes de trabajo ── */}
            <section className="mb-8">
              <h2 className="text-base font-bold text-[#262525] mb-4">Planes de trabajo</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {PLANS.map(plan => (
                  <div key={plan.id}
                    className={`rounded-2xl p-4 border transition-all ${
                      plan.active
                        ? "bg-white border-gray-200 shadow-sm"
                        : "bg-white/60 border-gray-100"
                    }`}>
                    <p className="text-xs font-bold text-[#262525] mb-3">{plan.name}</p>
                    <div className="mb-4">
                      <span className={`text-2xl font-black ${plan.active ? "text-[#262525]" : "text-[#E3812F]/70"}`}>
                        ${plan.price}
                      </span>
                      <p className="text-[10px] text-gray-400 mt-0.5">/ {plan.period}</p>
                    </div>
                    <ul className="space-y-2 mb-5">
                      {plan.features.map((f, i) => (
                        <li key={i} className={`text-[11px] flex items-start gap-1.5 ${plan.active ? "text-gray-600" : "text-gray-400"}`}>
                          <span className="shrink-0 mt-0.5">•</span>{f}
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      plan.active
                        ? "bg-[#E3812F] text-white hover:bg-[#c96820]"
                        : "border-2 border-[#E3812F] text-[#E3812F] hover:bg-[#FDE8D3]"
                    }`}>
                      {plan.active ? "Agendar" : "Desbloquea"}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Opiniones ── */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-[#262525]">Opiniones dentro de Insside</h2>
                <div className="flex gap-1.5">
                  <button className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <ChevronLeft size={14} />
                  </button>
                  <button className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
                {REVIEWS.map(r => (
                  <div key={r.id} className="shrink-0 w-60 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                    <Stars n={r.rating} size={12} />
                    <p className="text-sm font-bold text-[#262525] mt-2 mb-1">{r.title}</p>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-4 line-clamp-3">{r.text}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#D9E5DB] flex items-center justify-center text-[9px] font-bold text-[#5A634F] shrink-0">
                        {r.av}
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-gray-700">{r.reviewer}</p>
                        <p className="text-[10px] text-gray-400">{r.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ── Right: Booking card (sticky) ── */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="sticky top-20 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="text-4xl mb-3">🙂</div>
              <h3 className="font-bold text-[#262525] mb-2">Agenda tu sesión inicial</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-6">
                {pro.name} tiene disponibilidad para esta semana! Agenda tu primera consulta para comenzar tu proceso.
              </p>
              <button className="w-full bg-[#E3812F] text-white font-bold py-3 rounded-xl text-sm hover:bg-[#c96820] transition-colors">
                Agenda sesión
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
