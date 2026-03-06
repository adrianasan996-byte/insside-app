import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, Video, MapPin, Star, Plus } from "lucide-react";
import { MOCK_SESSIONS } from "@/lib/mock-data";

const STATUS: Record<string, { label: string; variant: "secondary"|"success"|"destructive"|"orange" }> = {
  scheduled: { label: "Próxima", variant: "secondary" },
  completed: { label: "Completada", variant: "success" },
  cancelled: { label: "Cancelada", variant: "destructive" },
  pending: { label: "Pendiente", variant: "orange" },
};

export default function MisServiciosPage() {
  const upcoming = MOCK_SESSIONS.filter((s) => s.status === "scheduled");
  const past = MOCK_SESSIONS.filter((s) => s.status !== "scheduled");
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Mis Servicios</h1><p className="text-gray-500 text-sm mt-1">Todas tus sesiones agendadas</p></div>
        <Link href="/servicios"><Button size="sm" className="gap-1"><Plus size={14} /> Nueva sesión</Button></Link>
      </div>
      <div className="flex gap-1 bg-white rounded-xl p-1 border border-gray-100 mb-6 shadow-sm w-fit">
        {["Próximas","Historial"].map((t, i) => <button key={t} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${i===0 ? "bg-[#5A634F] text-white" : "text-gray-500 hover:text-gray-700"}`}>{t}</button>)}
      </div>
      {upcoming.length === 0 ? (
        <Card><CardContent className="py-16 text-center">
          <h3 className="font-semibold text-gray-700 mb-2">No tenés sesiones próximas</h3>
          <Link href="/servicios"><Button className="mt-3">Explorar especialistas</Button></Link>
        </CardContent></Card>
      ) : (
        <div className="space-y-4">
          {upcoming.map((s) => {
            const cfg = STATUS[s.status];
            return (
              <Card key={s.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14 shrink-0">
                      <AvatarImage src={s.professionalImage} />
                      <AvatarFallback className="text-lg">{s.professionalName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-gray-900">{s.professionalName}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant={cfg.variant}>{cfg.label}</Badge>
                            <Badge variant={s.modality === "online" ? "secondary" : "orange"} className="text-xs">
                              {s.modality === "online" ? <><Video size={10} className="mr-1" />Online</> : <><MapPin size={10} className="mr-1" />Presencial</>}
                            </Badge>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-[#E8782A] shrink-0">${s.price}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5"><Calendar size={13} />{new Date(s.date).toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"})}</span>
                        <span className="flex items-center gap-1.5"><Clock size={13} />{s.time}</span>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm">Ir a la sesión</Button>
                        <Button size="sm" variant="outline">Reagendar</Button>
                        <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50">Cancelar</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
      {past.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Historial</h2>
          <div className="space-y-3">
            {past.map((s) => {
              const cfg = STATUS[s.status];
              return (
                <Card key={s.id} className="opacity-80">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 shrink-0"><AvatarFallback>{s.professionalName[0]}</AvatarFallback></Avatar>
                      <div className="flex-1 min-w-0"><p className="font-semibold text-gray-800 text-sm">{s.professionalName}</p><p className="text-xs text-gray-500">{new Date(s.date).toLocaleDateString("es-AR")} · {s.time}</p></div>
                      <div className="flex items-center gap-3 shrink-0">
                        <Badge variant={cfg.variant} className="text-xs">{cfg.label}</Badge>
                        {s.status === "completed" && <button className="flex items-center gap-1 text-xs text-amber-500"><Star size={11} /> Calificar</button>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
