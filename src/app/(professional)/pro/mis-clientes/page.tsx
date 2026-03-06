import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Calendar, MessageCircle, Clock } from "lucide-react";
import { MOCK_PRO_CLIENTS } from "@/lib/mock-data";

export default function MisClientesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Mis Clientes</h1><p className="text-gray-500 text-sm mt-1">Aquí encontrarás todos tus clientes.</p></div>
      <div className="relative mb-5"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input placeholder="Buscar cliente..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5A634F]" /></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {MOCK_PRO_CLIENTS.map((client)=>(
          <Card key={client.id} className="hover:shadow-lg transition-all cursor-pointer">
            <div className="h-20 bg-gradient-to-br from-[#D4DBBB] to-[#EDE7E1] rounded-t-xl relative">
              <div className="absolute bottom-0 left-4 translate-y-1/2">
                <Avatar className="h-14 w-14 border-4 border-white shadow-sm">
                  <AvatarFallback className="text-lg bg-[#5A634F] text-white">{client.name.split(" ").map((n)=>n[0]).join("").slice(0,2)}</AvatarFallback>
                </Avatar>
                {client.status==="online"&&<span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white" />}
              </div>
            </div>
            <CardContent className="pt-9 pb-4 px-4">
              <div className="flex items-start justify-between mb-3">
                <div><h3 className="font-bold text-gray-900">{client.name}</h3><Badge variant={client.tagColor==="orange"?"orange":"secondary"} className="mt-1 text-xs">{client.tag}</Badge></div>
                {client.status==="online"&&<span className="text-xs text-green-500 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> En línea</span>}
              </div>
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1"><span>Sesiones</span><span className="font-medium">{client.sessionsUsed}/{client.sessionsTotal}</span></div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-[#5A634F] rounded-full" style={{width:`${(client.sessionsUsed/client.sessionsTotal)*100}%`}} /></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center gap-1.5 mb-3"><Calendar size={11}/> {client.nextSession} · {client.time}</p>
              <div className="flex gap-2"><Button size="sm" className="flex-1 text-xs">Agendar sesión</Button><Button size="sm" variant="outline" className="text-xs flex items-center gap-1"><MessageCircle size={11}/> Mensaje</Button></div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Historial de Sesiones</h2>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-100 bg-[#FDFBF8]">{["Cliente","Servicio","Fecha","Horario","Estado",""].map((h)=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-gray-50">
                {[{client:"María Gómez",service:"Psicología",date:"05/03/2026",time:"10:00 hs",status:"Próxima"},{client:"Flavio Mendoza",service:"Coaching",date:"05/03/2026",time:"14:00 hs",status:"Próxima"},{client:"Patricia Moiss",service:"Psicología",date:"20/02/2026",time:"11:00 hs",status:"Completada"},{client:"Carlos Ruiz",service:"Coaching",date:"15/02/2026",time:"16:00 hs",status:"Completada"}].map((row,i)=>(
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{row.client}</td>
                    <td className="px-4 py-3 text-gray-600">{row.service}</td>
                    <td className="px-4 py-3 text-gray-600">{row.date}</td>
                    <td className="px-4 py-3 text-gray-600"><span className="flex items-center gap-1"><Clock size={11}/>{row.time}</span></td>
                    <td className="px-4 py-3"><Badge variant={row.status==="Próxima"?"secondary":"success"} className="text-xs">{row.status}</Badge></td>
                    <td className="px-4 py-3"><button className="text-xs text-[#5A634F] hover:underline">Ver detalle</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
