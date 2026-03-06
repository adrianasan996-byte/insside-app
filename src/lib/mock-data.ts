import type { Professional, Session, Conversation, Notification } from "@/types";

export const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: "1", name: "Dra. Amalia López", title: "Psicóloga Clínica",
    specialties: ["Ansiedad", "Depresión", "Terapia de pareja"],
    rating: 4.9, reviewCount: 127, sessionPrice: 30, currency: "USD",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=faces",
    bio: "Psicóloga clínica con más de 10 años de experiencia en bienestar emocional.",
    city: "Bogotá", country: "Colombia", modalities: ["online", "presencial"], languages: ["Español"],
  },
  {
    id: "2", name: "Leah Rice", title: "Psicoanalista",
    specialties: ["Psicoanálisis", "Desarrollo personal", "Autoconocimiento"],
    rating: 4.5, reviewCount: 89, sessionPrice: 30, currency: "USD",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=faces",
    bio: "Especialista en psicoanálisis y acompañamiento en procesos de crecimiento personal.",
    city: "Bogotá", country: "Colombia", modalities: ["online"], languages: ["Español", "Inglés"],
  },
  {
    id: "3", name: "Beatrice Haley", title: "Conductual",
    specialties: ["Terapia cognitiva", "Comportamiento", "Mindfulness"],
    rating: 4.5, reviewCount: 64, sessionPrice: 35, currency: "USD",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop&crop=faces",
    bio: "Terapeuta cognitivo-conductual con enfoque en mindfulness y regulación emocional.",
    city: "Ciudad de México", country: "México", modalities: ["online", "presencial"], languages: ["Español"],
  },
  {
    id: "4", name: "Dr. Rodrigo Silva", title: "Psicoterapeuta",
    specialties: ["Trauma", "EMDR", "Mindfulness"],
    rating: 4.9, reviewCount: 203, sessionPrice: 45, currency: "USD",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=faces",
    bio: "Especializado en trauma y técnicas EMDR para el procesamiento emocional profundo.",
    city: "Santiago", country: "Chile", modalities: ["online", "presencial"], languages: ["Español", "Portugués"],
  },
  {
    id: "5", name: "Sofía Castro", title: "Coach de Bienestar",
    specialties: ["Yoga", "Meditación", "Bienestar corporativo"],
    rating: 4.6, reviewCount: 45, sessionPrice: 25, currency: "USD",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop&crop=faces",
    bio: "Instructora de yoga y coach de bienestar con formación en meditación y mindfulness.",
    city: "Lima", country: "Perú", modalities: ["online"], languages: ["Español"],
  },
  {
    id: "6", name: "Dra. Laura Pérez", title: "Psiquiatra",
    specialties: ["Trastornos del sueño", "Ansiedad", "TDAH"],
    rating: 4.8, reviewCount: 156, sessionPrice: 60, currency: "USD",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop&crop=faces",
    bio: "Psiquiatra especializada en neuropsicología y tratamiento de trastornos del sueño.",
    city: "Madrid", country: "España", modalities: ["online", "presencial"], languages: ["Español", "Inglés"],
  },
];

export const MOCK_SESSIONS: Session[] = [
  { id: "s1", professionalId: "1", professionalName: "Dra. Amalia López", professionalImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=faces", patientId: "p1", patientName: "María García", date: "2026-03-10", time: "10:00 AM", duration: 60, modality: "online", status: "scheduled", price: 30, currency: "USD" },
  { id: "s2", professionalId: "2", professionalName: "Leah Rice", professionalImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces", patientId: "p1", patientName: "María García", date: "2026-02-20", time: "3:00 PM", duration: 60, modality: "online", status: "completed", price: 30, currency: "USD" },
  { id: "s3", professionalId: "3", professionalName: "Beatrice Haley", professionalImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=faces", patientId: "p1", patientName: "María García", date: "2026-03-15", time: "11:00 AM", duration: 45, modality: "online", status: "scheduled", price: 35, currency: "USD" },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  { id: "c1", participantId: "1", participantName: "Dra. Amalia López", participantImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=faces", lastMessage: "Nos vemos el jueves, cualquier cosa me avisás.", lastMessageTime: "10:30 AM", unreadCount: 2, online: true },
  { id: "c2", participantId: "2", participantName: "Leah Rice", participantImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces", lastMessage: "¡Excelente sesión hoy! Recuerda los ejercicios.", lastMessageTime: "Ayer", unreadCount: 0, online: false },
  { id: "c3", participantId: "3", participantName: "Beatrice Haley", participantImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=faces", lastMessage: "Te envié el plan de seguimiento personalizado.", lastMessageTime: "Lun", unreadCount: 1, online: true },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "message", title: "Nuevo mensaje", description: "Dra. Amalia López te envió un mensaje", time: "hace 5 min", read: false },
  { id: "n2", type: "session", title: "Sesión agendada", description: "Tenés una sesión el 10 de marzo a las 10:00 AM", time: "hace 1 hora", read: false },
  { id: "n3", type: "session", title: "Recordatorio", description: "Tu sesión con Leah Rice es mañana a las 3:00 PM", time: "hace 3 horas", read: true },
];

export const MOCK_PRO_CLIENTS = [
  { id: "p1", name: "María Gómez", tag: "Primera sesión", tagColor: "orange", status: "online", nextSession: "Jueves 5 de Marzo", time: "10:00 hs", sessionsUsed: 2, sessionsTotal: 6 },
  { id: "p2", name: "Flavio Mendoza", tag: "Primera sesión", tagColor: "orange", status: "online", nextSession: "Jueves 5 de Marzo", time: "14:00 hs", sessionsUsed: 1, sessionsTotal: 6 },
  { id: "p3", name: "Patricia Moiss", tag: "Activo", tagColor: "green", status: "offline", nextSession: "12 de Marzo", time: "11:00 hs", sessionsUsed: 4, sessionsTotal: 6 },
];
