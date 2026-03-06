import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight, Video } from "lucide-react";
import { MOCK_SESSIONS } from "@/lib/mock-data";

const DAYS = ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
const CAL = Array.from({length:35},(_,i)=>{ const d=i-5; return {num:d>0&&d<=31?d:null,today:d===1,session:[5,12,19,26].includes(d)}; });

export default function CalendarioPage() {
  const upcoming = MOCK_SESSIONS.filter((s) => s.status === "scheduled");
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Mi Calendario</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Marzo 2026</CardTitle>
                <div className="flex gap-1"><button className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronLeft size={16} /></button><button className="p-1.5 hover:bg-gray-100 rounded-lg"><ChevronRight size={16} /></button></div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 mb-2">{DAYS.map((d)=><div key={d} className="text-center text-xs font-medium text-gray-400 py-1">{d}</div>)}</div>
              <div className="grid grid-cols-7 gap-1">
                {CAL.map((day,i)=>(
                  <button key={i} className={`relative aspect-square flex flex-col items-center justify-center rounded-lg text-sm transition-colors ${!day.num?"invisible":""} ${day.today?"bg-[#5A634F] text-white font-bold":"hover:bg-[#EDE7E1] text-gray-700"}`}>
                    {day.num}
                    {day.session&&!day.today&&<span className="absolute bottom-1 w-1 h-1 bg-[#E8782A] rounded-full" />}
                    {day.session&&day.today&&<span className="absolute bottom-1 w-1 h-1 bg-white rounded-full" />}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#5A634F] rounded-full" /> Hoy</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#E8782A] rounded-full" /> Sesión agendada</span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Próximas Citas</CardTitle></CardHeader>
            <CardContent className="space-y-3 pt-0">
              {upcoming.length===0 ? <p className="text-sm text-gray-400 py-4 text-center">No hay sesiones próximas</p> :
                upcoming.map((s)=>(
                  <div key={s.id} className="flex items-start gap-3 p-3 bg-[#FDFBF8] rounded-xl">
                    <Avatar className="h-9 w-9 shrink-0"><AvatarImage src={s.professionalImage} /><AvatarFallback>{s.professionalName[0]}</AvatarFallback></Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-xs">{s.professionalName}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{new Date(s.date).toLocaleDateString("es-AR",{day:"numeric",month:"short"})} · {s.time}</p>
                      <Badge variant="secondary" className="text-[9px] px-1.5 py-0 mt-1"><Video size={8} className="mr-0.5" />{s.modality}</Badge>
                    </div>
                    <Button size="sm" className="text-[10px] h-6 px-2 shrink-0">Ir</Button>
                  </div>
                ))
              }
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-[#5A634F] to-[#5A634F] text-white border-0">
            <CardContent className="p-4 text-center">
              <Video size={28} className="mx-auto mb-2 opacity-80" />
              <p className="font-semibold text-sm mb-1">Videollamadas incluidas</p>
              <p className="text-xs text-white/70 mb-3">Todas las sesiones online tienen sala integrada</p>
              <Button size="sm" className="bg-white text-[#5A634F] hover:bg-white/90 text-xs">Probar conexión</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
