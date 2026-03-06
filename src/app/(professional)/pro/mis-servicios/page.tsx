import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit2, Eye, DollarSign, Clock, Users, MoreVertical } from "lucide-react";

const SERVICES = [
  {id:"1",name:"Sesión individual de psicología",description:"Sesión 1 a 1 enfocada en el bienestar emocional y autoconocimiento.",price:80,duration:60,sessions:12,modality:"Online",active:true,image:"/ilustraciones/Pensamientos.png"},
  {id:"2",name:"Terapia de pareja",description:"Proceso terapéutico para parejas que buscan mejorar su comunicación.",price:120,duration:90,sessions:5,modality:"Presencial",active:true,image:"/ilustraciones/Corazon.png"},
  {id:"3",name:"Pack 6 sesiones",description:"Paquete mensual con seguimiento personalizado y material de apoyo.",price:420,duration:60,sessions:8,modality:"Online",active:false,image:"/ilustraciones/Estrella fugaz.png"},
];

export default function ProMisServiciosPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Mis Servicios</h1><p className="text-gray-500 text-sm mt-1">Gestión de todos tus servicios y clientes asignados.</p></div>
        <Button className="gap-2"><Plus size={15}/> Crear servicio</Button>
      </div>
      <div className="space-y-4">
        {SERVICES.map((s)=>(
          <Card key={s.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-48 h-36 sm:h-auto bg-gradient-to-br from-[#D4DBBB] to-[#EDE7E1] flex items-center justify-center shrink-0">
                  <Image src={s.image} alt={s.name} width={80} height={80} className="h-20 w-20 object-contain" />
                </div>
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1"><h3 className="font-bold text-gray-900">{s.name}</h3><Badge variant={s.active?"secondary":"gray"} className="text-xs">{s.active?"Activo":"Inactivo"}</Badge></div>
                      <p className="text-sm text-gray-500 line-clamp-2">{s.description}</p>
                    </div>
                    <button className="p-1 hover:bg-gray-100 rounded-lg shrink-0"><MoreVertical size={16} className="text-gray-400"/></button>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                    <span className="flex items-center gap-1.5 text-[#E8782A] font-bold"><DollarSign size={14}/>${s.price} USD</span>
                    <span className="flex items-center gap-1.5 text-gray-500"><Clock size={13}/>{s.duration} min</span>
                    <span className="flex items-center gap-1.5 text-gray-500"><Users size={13}/>{s.sessions} clientes</span>
                    <Badge variant="outline" className="text-xs">{s.modality}</Badge>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="text-xs gap-1"><Edit2 size={11}/> Editar</Button>
                    <Button size="sm" variant="ghost" className="text-xs gap-1"><Eye size={11}/> Ver perfil público</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
