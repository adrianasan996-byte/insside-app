import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Clock, Users, DollarSign, Star, ChevronRight, Video, ChevronLeft } from "lucide-react";
import { MOCK_PRO_CLIENTS } from "@/lib/mock-data";

const CAL = Array.from({length:35},(_,i)=>{ const d=i-5; return {num:d>0&&d<=30?d:null,today:d===24,session:[5,10,12,17,19,24,26].includes(d)}; });

export default function ProDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">¡Hola, Gonzalo!</h1><p className="text-gray-500 text-sm mt-1">Es un placer verte. Mantente actualizado de tus próximas sesiones.</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{icon:Users,label:"Clientes activos",value:"12",change:"+2 este mes",bg:"bg-[#D4DBBB]",c:"text-[#5A634F]"},{icon:Calendar,label:"Sesiones este mes",value:"28",change:"+5 vs anterior",bg:"bg-[#FDE8D3]",c:"text-[#E8782A]"},{icon:DollarSign,label:"Ingresos",value:"$2,240",change:"USD · Stripe",bg:"bg-[#D4DBBB]",c:"text-[#5A634F]"},{icon:Star,label:"Calificación",value:"4.9",change:"127 reseñas",bg:"bg-[#FDE8D3]",c:"text-[#E8782A]"}].map(({icon:Icon,label,value,change,bg,c})=>(
          <Card key={label}><CardContent className="p-4">
            <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center mb-3`}><Icon size={17} className={c} /></div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            <p className="text-xs text-[#5A634F] mt-1 font-medium">{change}</p>
          </CardContent></Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between"><h2 className="text-lg font-bold text-gray-900">Próximas sesiones</h2><Link href="/pro/mis-clientes" className="text-sm text-[#5A634F] hover:underline flex items-center gap-1">Ver clientes <ChevronRight size={14} /></Link></div>
          {MOCK_PRO_CLIENTS.map((client)=>(
            <Card key={client.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <Avatar className="h-14 w-14"><AvatarFallback className="text-lg">{client.name.split(" ").map((n)=>n[0]).join("")}</AvatarFallback></Avatar>
                    {client.status==="online"&&<span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div><p className="font-bold text-gray-900">{client.name}</p><Badge variant={client.tagColor==="orange"?"orange":"secondary"} className="mt-1 text-xs">{client.tag}</Badge></div>
                      <div className="text-right text-xs text-gray-500"><p className="flex items-center gap-1"><Calendar size={11}/> {client.nextSession}</p><p className="flex items-center gap-1 mt-0.5"><Clock size={11}/> {client.time}</p></div>
                    </div>
                    <div className="flex gap-2 mt-3"><Button size="sm" className="text-xs flex items-center gap-1"><Video size={11}/> Ir a la sesión</Button><Button size="sm" variant="outline" className="text-xs">Contactar</Button></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between"><CardTitle className="text-sm">Tu Calendario</CardTitle><div className="flex gap-1"><button className="p-1 hover:bg-gray-100 rounded"><ChevronLeft size={14}/></button><button className="p-1 hover:bg-gray-100 rounded"><ChevronRight size={14}/></button></div></div>
              <p className="text-xs text-gray-500">Septiembre 2026</p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-7 mb-1">{["L","M","M","J","V","S","D"].map((d,i)=><div key={i} className="text-center text-[9px] font-medium text-gray-400 py-1">{d}</div>)}</div>
              <div className="grid grid-cols-7 gap-0.5">
                {CAL.map((day,i)=>(
                  <button key={i} className={`relative aspect-square flex items-center justify-center rounded-md text-[11px] transition-colors ${!day.num?"invisible":""} ${day.today?"bg-[#5A634F] text-white font-bold":"hover:bg-[#EDE7E1] text-gray-700"}`}>
                    {day.num}
                    {day.session&&!day.today&&<span className="absolute bottom-0.5 w-1 h-1 bg-[#E8782A] rounded-full" />}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="mt-4 space-y-2">
            <Link href="/pro/mis-servicios"><Button variant="outline" className="w-full text-sm justify-start gap-2"><Star size={14}/> Gestionar servicios</Button></Link>
            <Link href="/pro/mis-clientes"><Button variant="outline" className="w-full text-sm justify-start gap-2"><Users size={14}/> Ver todos los clientes</Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
