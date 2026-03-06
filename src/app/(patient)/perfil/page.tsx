import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Mail, Phone, MapPin, Lock, Bell, CreditCard, Shield, LogOut, ChevronRight, Edit2 } from "lucide-react";

export default function PerfilPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20"><AvatarFallback className="text-2xl bg-[#D4DBBB] text-[#5A634F]">MG</AvatarFallback></Avatar>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#5A634F] text-white rounded-full flex items-center justify-center hover:bg-[#2D3425]"><Edit2 size={12} /></button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">María García</h2>
              <p className="text-gray-500 text-sm">Paciente · Miembro desde Feb 2025</p>
              <span className="inline-block mt-1 text-xs bg-[#D4DBBB] text-[#5A634F] px-2 py-0.5 rounded-full font-medium">Plan Básico</span>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between"><CardTitle className="text-base">Información personal</CardTitle><Button size="sm" variant="outline" className="text-xs h-7 gap-1"><Edit2 size={11} /> Editar</Button></div>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          {[{icon:User,label:"Nombre completo",value:"María García"},{icon:Mail,label:"Email",value:"maria.garcia@email.com"},{icon:Phone,label:"Teléfono",value:"+54 11 4567-8901"},{icon:MapPin,label:"Ubicación",value:"Buenos Aires, Argentina"}].map(({icon:Icon,label,value})=>(
            <div key={label} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <div className="w-8 h-8 bg-[#EDE7E1] rounded-lg flex items-center justify-center shrink-0"><Icon size={14} className="text-[#5A634F]" /></div>
              <div><p className="text-xs text-gray-400">{label}</p><p className="text-sm font-medium text-gray-800">{value}</p></div>
            </div>
          ))}
        </CardContent>
      </Card>
      {[{title:"Seguridad",items:[{icon:Lock,label:"Cambiar contraseña",desc:"Última actualización hace 3 meses"},{icon:Shield,label:"Verificación en 2 pasos",desc:"Desactivado"}]},{title:"Notificaciones",items:[{icon:Bell,label:"Recordatorios de sesión",desc:"Activado · 1 hora antes"},{icon:Mail,label:"Novedades por email",desc:"Activado"}]},{title:"Pagos",items:[{icon:CreditCard,label:"Métodos de pago",desc:"Visa ···· 4242"}]}].map((section)=>(
        <Card key={section.title}>
          <CardHeader className="pb-2"><CardTitle className="text-base">{section.title}</CardTitle></CardHeader>
          <CardContent className="pt-0 space-y-1">
            {section.items.map(({icon:Icon,label,desc})=>(
              <button key={label} className="w-full flex items-center gap-3 py-3 px-2 rounded-lg hover:bg-[#EDE7E1] transition-colors text-left">
                <div className="w-8 h-8 bg-[#EDE7E1] rounded-lg flex items-center justify-center shrink-0"><Icon size={14} className="text-[#5A634F]" /></div>
                <div className="flex-1"><p className="text-sm font-medium text-gray-800">{label}</p><p className="text-xs text-gray-400">{desc}</p></div>
                <ChevronRight size={14} className="text-gray-300" />
              </button>
            ))}
          </CardContent>
        </Card>
      ))}
      <button className="w-full flex items-center justify-center gap-2 py-3 text-red-500 hover:text-red-600 text-sm font-medium hover:bg-red-50 rounded-xl transition-colors"><LogOut size={15} /> Cerrar sesión</button>
    </div>
  );
}
