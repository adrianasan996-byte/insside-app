import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, MessageCircle, Mail, Phone, HelpCircle } from "lucide-react";

const FAQS = [
  {q:"¿Cómo agendo una sesión?",a:"Explorá los especialistas en Servicios, seleccioná uno, elegí fecha y horario y confirmá tu reserva."},
  {q:"¿Cómo funciona el pago?",a:"Los pagos se procesan de forma segura vía Stripe. Podés pagar con tarjeta de crédito o débito."},
  {q:"¿Puedo cancelar o reagendar?",a:"Sí, podés cancelar o reagendar con al menos 24 horas de anticipación sin cargo."},
  {q:"¿Cómo funciona la videollamada?",a:"Hacé click en 'Ir a la sesión' y se abrirá la sala de videollamada automáticamente."},
  {q:"¿Es segura mi información?",a:"Tu privacidad es nuestra prioridad. Todo se maneja con cifrado y cumplimos normativas de protección de datos."},
];

export default function SoportePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="text-center py-6">
        <div className="w-16 h-16 bg-[#D4DBBB] rounded-2xl flex items-center justify-center mx-auto mb-4"><HelpCircle size={28} className="text-[#5A634F]" /></div>
        <h1 className="text-2xl font-bold text-gray-900">Centro de Soporte</h1>
        <p className="text-gray-500 text-sm mt-2">¿En qué podemos ayudarte?</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        {[{icon:MessageCircle,title:"Chat en vivo",desc:"Lun a Vie 9-18hs",color:"text-[#5A634F]",bg:"bg-[#D4DBBB]",action:"Abrir chat"},{icon:Mail,title:"Email",desc:"Respuesta en 24hs",color:"text-[#E8782A]",bg:"bg-[#FDE8D3]",action:"Enviar email"},{icon:Phone,title:"Teléfono",desc:"+54 11 0000-0000",color:"text-[#5A634F]",bg:"bg-[#D4DBBB]",action:"Llamar"}].map(({icon:Icon,title,desc,color,bg,action})=>(
          <Card key={title} className="text-center hover:shadow-md transition-shadow">
            <CardContent className="pt-6 pb-5">
              <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mx-auto mb-3`}><Icon size={22} className={color} /></div>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{title}</h3>
              <p className="text-xs text-gray-500 mb-3">{desc}</p>
              <Button size="sm" variant="outline" className="text-xs">{action}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><HelpCircle size={18} className="text-[#5A634F]" /> Preguntas frecuentes</CardTitle></CardHeader>
        <CardContent className="pt-0 space-y-2">
          {FAQS.map(({q,a},i)=>(
            <details key={i} className="group">
              <summary className="flex items-center justify-between cursor-pointer py-3 px-3 rounded-lg hover:bg-[#EDE7E1] transition-colors list-none">
                <span className="text-sm font-medium text-gray-800">{q}</span>
                <ChevronDown size={15} className="text-gray-400 group-open:rotate-180 transition-transform shrink-0 ml-2" />
              </summary>
              <div className="px-3 pb-3"><p className="text-sm text-gray-500">{a}</p></div>
            </details>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-base">Enviar consulta</CardTitle></CardHeader>
        <CardContent className="pt-0 space-y-4">
          <div><label className="block text-xs font-medium text-gray-700 mb-1.5">Asunto</label><select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F] bg-white"><option>Problema con una sesión</option><option>Consulta de pago</option><option>Problema técnico</option><option>Otro</option></select></div>
          <div><label className="block text-xs font-medium text-gray-700 mb-1.5">Descripción</label><textarea rows={4} placeholder="Describí tu consulta..." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F] resize-none" /></div>
          <Button className="w-full">Enviar consulta</Button>
        </CardContent>
      </Card>
    </div>
  );
}
