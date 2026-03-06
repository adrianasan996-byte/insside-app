"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Star, Brain, Leaf, Moon, Smile, HeartHandshake, Wind, Stethoscope } from "lucide-react";
import { MOCK_PROFESSIONALS } from "@/lib/mock-data";

const CATS = [
  { label: "Psicología",  Icon: Brain },
  { label: "Nutrición",   Icon: Leaf },
  { label: "Astrología",  Icon: Moon },
  { label: "Life Coach",  Icon: Smile },
  { label: "Coaching",    Icon: HeartHandshake },
  { label: "Mindfulness", Icon: Wind },
  { label: "Psiquiatría", Icon: Stethoscope },
];

const QuizSquiggle = () => (
  <svg className="absolute right-0 top-0 h-full w-64 pointer-events-none"
    viewBox="0 0 260 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40,25 C55,8 75,42 90,25 C100,14 104,2 96,-6 C88,-14 76,-8 80,4 C84,16 96,24 110,12 C126,-2 142,32 162,16 C178,2 194,34 220,18 C234,8 248,-4 260,2"
      stroke="#B5BC8F" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.25"/>
    <path d="M20,65 C36,48 56,82 74,66 C86,54 88,40 80,32 C72,24 60,30 64,44 C68,58 82,66 98,52 C116,36 132,70 152,54 C168,40 186,72 210,56 C228,44 246,58 260,50"
      stroke="#B5BC8F" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.2"/>
  </svg>
);

export default function PatientDashboard() {
  const [activeCategory, setActiveCategory] = useState("Psicología");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">

      {/* ── Greeting ── */}
      <div>
        <h1 className="text-2xl font-bold text-[#262525]">¡Hola, María!</h1>
        <p className="text-gray-500 text-sm mt-0.5">Es un placer verte por aquí. Bienvenida a Insside.</p>
      </div>

      {/* ── Hero 2-col ── */}
      <div className="grid lg:grid-cols-2 gap-4" style={{ minHeight: "220px" }}>
        {/* Left: tagline */}
        <div className="bg-[#D9E5DB] rounded-2xl px-8 py-7 flex flex-col justify-center relative overflow-hidden">
          <h2 className="text-4xl lg:text-5xl font-black leading-[1.1] mb-3"
            style={{ color: "#64C1C4" }}>
            Encuentra tu espacio<br/>de crecimiento
          </h2>
          <p className="text-sm font-semibold text-[#262525]">
            En Insside tienes un lugar para potenciarte, crecer y ser vos mismo.
          </p>
        </div>

        {/* Right: blog card */}
        <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: "220px" }}>
          <Image
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&h=400&fit=crop"
            alt="Blog"
            fill
            className="object-cover"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"/>
          <div className="absolute top-4 left-4">
            <span className="bg-[#64C1C4] text-white text-xs font-bold px-3 py-1.5 rounded-full">
              Blog Mensual
            </span>
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-white font-bold text-base leading-tight mb-1.5">
              Title of the blog: title of the blog
            </p>
            <p className="text-white/60 text-[11px] font-semibold tracking-widest uppercase">
              By Author
            </p>
          </div>
        </div>
      </div>

      {/* ── Quiz banner ── */}
      <div className="bg-white rounded-2xl relative overflow-hidden shadow-sm">
        <QuizSquiggle />
        <div className="relative z-10 flex items-center justify-between px-6 py-5 gap-6">
          <div>
            <h3 className="font-bold text-[#262525] mb-0.5">¿No sabes por donde empezar?</h3>
            <p className="text-sm text-gray-500">
              Realiza nuestro test de 5 pasos para encontrar tu camino ideal dentro de Insside.
            </p>
          </div>
          <button className="shrink-0 bg-[#262525] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#5A634F] transition-colors">
            Tomar el Test
          </button>
        </div>
      </div>

      {/* ── Find professionals ── */}
      <div>
        <h2 className="font-bold text-[#262525] mb-0.5">Encuentra a tu nuevo profesional</h2>
        <p className="text-xs text-gray-500 mb-4">
          Selecciona el tipo de servicio que quieres explorar y conoce a nuestros profesionales.
        </p>

        {/* Category pills */}
        <div className="flex gap-3 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {CATS.map(({ label, Icon }) => {
            const active = activeCategory === label;
            return (
              <button key={label} onClick={() => setActiveCategory(label)}
                className={`shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-2xl border-2 bg-white transition-all font-medium text-sm ${
                  active
                    ? "border-[#E3812F] text-[#262525]"
                    : "border-gray-200 text-gray-600 hover:border-[#B5BC8F]"
                }`}>
                <Icon size={17}
                  className={active ? "text-[#E3812F]" : "text-gray-400"}
                  fill={active ? "#E3812F" : "none"} />
                {label}
              </button>
            );
          })}
        </div>

        {/* Professional cards — 3 columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {MOCK_PROFESSIONALS.map((pro) => (
            <Link key={pro.id} href={`/servicios/${pro.id}`}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all group">
              {/* Photo */}
              <div className="relative h-52 overflow-hidden">
                <Image src={pro.image || ""} alt={pro.name} fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width:768px) 50vw, 33vw" />
              </div>
              {/* Info */}
              <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] bg-[#EDE7E1] text-gray-600 px-2.5 py-1 rounded-lg font-medium">
                    {pro.title}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-gray-700">{pro.rating}</span>
                  </div>
                </div>
                <p className="font-bold text-sm text-[#262525]">{pro.name}</p>
                <p className="text-sm font-bold text-[#262525] mt-0.5">${pro.sessionPrice}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
