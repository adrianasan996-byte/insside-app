import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Star, MapPin, SlidersHorizontal } from "lucide-react";
import { MOCK_PROFESSIONALS } from "@/lib/mock-data";

const CATS = ["Todos","Psicología","Coaching","Nutrición","Mindfulness","Yoga","Psiquiatría"];

export default function ServiciosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Servicios & Especialistas</h1><p className="text-gray-500 text-sm mt-1">Encontrá el especialista ideal para tu proceso</p></div>
      <div className="bg-white rounded-xl border border-gray-100 p-4 mb-6 shadow-sm">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar por nombre, especialidad..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"><SlidersHorizontal size={15} /> Filtros</button>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {CATS.map((cat, i) => (
            <button key={cat} className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium ${i === 0 ? "bg-[#5A634F] text-white" : "bg-[#EDE7E1] text-gray-600 hover:bg-[#D4DBBB]"}`}>{cat}</button>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_PROFESSIONALS.map((pro) => (
          <Card key={pro.id} className="overflow-hidden hover:shadow-lg transition-all group">
            <div className="h-36 bg-gradient-to-br from-[#D4DBBB] to-[#EDE7E1] relative flex items-center justify-center">
              <Image src={pro.image || ""} alt={pro.name} width={80} height={80} className="h-20 w-20 object-contain group-hover:scale-105 transition-transform" />
              <div className="absolute top-3 left-3 flex gap-1">
                {pro.modalities.map((m) => (
                  <Badge key={m} variant={m === "online" ? "secondary" : "orange"} className="text-[10px] px-2 py-0">{m === "online" ? "🖥 Online" : "📍 Presencial"}</Badge>
                ))}
              </div>
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2 mb-1">
                <div><h3 className="font-bold text-gray-900 text-sm">{pro.name}</h3><p className="text-[#5A634F] text-xs font-medium">{pro.title}</p></div>
                <div className="text-right shrink-0"><p className="text-[#E8782A] font-bold text-sm">${pro.sessionPrice}</p><p className="text-gray-400 text-[10px]">/ sesión</p></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-1 mb-2"><MapPin size={10} /> {pro.city}, {pro.country}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {pro.specialties.slice(0,3).map((s) => <span key={s} className="text-[10px] bg-[#EDE7E1] text-gray-600 px-2 py-0.5 rounded-full">{s}</span>)}
              </div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1"><Star size={12} className="fill-amber-400 text-amber-400" /><span className="text-xs font-semibold">{pro.rating}</span><span className="text-[10px] text-gray-400">({pro.reviewCount})</span></div>
              </div>
              <div className="flex gap-2">
                <Link href={`/servicios/${pro.id}`} className="flex-1"><Button size="sm" className="w-full text-xs">Ver perfil</Button></Link>
                <Button size="sm" variant="outline" className="text-xs">Contactar</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
