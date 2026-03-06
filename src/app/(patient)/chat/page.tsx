import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Search, Paperclip, Smile, Phone, Video } from "lucide-react";
import { MOCK_CONVERSATIONS } from "@/lib/mock-data";

const MSGS = [
  { id:"1", from:"other", text:"¡Hola! ¿Cómo te fue con los ejercicios que te mandé?", time:"10:15 AM" },
  { id:"2", from:"me", text:"¡Muy bien! Los practiqué todos los días 😊", time:"10:18 AM" },
  { id:"3", from:"other", text:"¡Qué bueno! Se nota en tu energía. ¿Te pareció difícil alguno?", time:"10:20 AM" },
  { id:"4", from:"me", text:"El de respiración me costó al principio, pero ya me está saliendo mejor", time:"10:22 AM" },
  { id:"5", from:"other", text:"Perfecto, eso es normal. Nos vemos el jueves. ¡Cualquier cosa me avisás!", time:"10:25 AM" },
];

export default function ChatPage() {
  const sel = MOCK_CONVERSATIONS[0];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4 lg:hidden">Chat</h1>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" style={{height:"calc(100vh - 160px)"}}>
        <div className="flex h-full">
          <div className="w-80 border-r border-gray-100 flex-col shrink-0 hidden lg:flex">
            <div className="p-4 border-b border-gray-100">
              <div className="relative"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input placeholder="Buscar..." className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" /></div>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
              {MOCK_CONVERSATIONS.map((c) => (
                <div key={c.id} className={`p-4 flex items-start gap-3 cursor-pointer hover:bg-gray-50 ${c.id===sel.id?"bg-[#EDE7E1]":""}`}>
                  <div className="relative shrink-0">
                    <Avatar className="h-11 w-11"><AvatarImage src={c.participantImage} /><AvatarFallback>{c.participantName[0]}</AvatarFallback></Avatar>
                    {c.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between"><p className="font-semibold text-gray-900 text-sm truncate">{c.participantName}</p><p className="text-[10px] text-gray-400 shrink-0">{c.lastMessageTime}</p></div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{c.lastMessage}</p>
                  </div>
                  {c.unreadCount > 0 && <span className="shrink-0 w-5 h-5 bg-[#E8782A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{c.unreadCount}</span>}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex flex-col min-w-0">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-9 w-9"><AvatarImage src={sel.participantImage} /><AvatarFallback>{sel.participantName[0]}</AvatarFallback></Avatar>
                  {sel.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />}
                </div>
                <div><p className="font-semibold text-gray-900 text-sm">{sel.participantName}</p><p className="text-xs text-green-500">{sel.online ? "En línea" : "Desconectado"}</p></div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"><Phone size={16} /></button>
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"><Video size={16} /></button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FDFBF8]">
              <p className="text-center text-xs text-gray-400 py-2">Hoy, 10:15 AM</p>
              {MSGS.map((m) => (
                <div key={m.id} className={`flex ${m.from==="me"?"justify-end":"justify-start"}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${m.from==="me"?"bg-[#5A634F] text-white rounded-tr-sm":"bg-white text-gray-800 rounded-tl-sm shadow-sm"}`}>
                    <p>{m.text}</p>
                    <p className={`text-[10px] mt-1 ${m.from==="me"?"text-white/60":"text-gray-400"}`}>{m.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-gray-100 bg-white">
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-400 hover:text-gray-600"><Paperclip size={17} /></button>
                <button className="p-2 text-gray-400 hover:text-gray-600"><Smile size={17} /></button>
                <input placeholder="Escribí un mensaje..." className="flex-1 bg-[#EDE7E1] px-4 py-2.5 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
                <button className="p-2.5 bg-[#5A634F] text-white rounded-full hover:bg-[#2D3425]"><Send size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
