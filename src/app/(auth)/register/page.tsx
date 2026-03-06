"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { Eye, EyeOff, Mail, User, Lock, Phone } from "lucide-react";

const SwirlyBg = () => (
  <svg viewBox="0 0 600 900" fill="none" xmlns="http://www.w3.org/2000/svg"
    className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
    <rect width="600" height="900" fill="#D9E5DB"/>
    <path d="M-150 200 C100 20 280 380 520 260 C720 170 880 40 1100 180" stroke="#B5BC8F" strokeWidth="90" strokeLinecap="round" fill="none" opacity="0.8"/>
    <path d="M-80 450 C160 280 340 560 600 440 C800 350 970 180 1200 320" stroke="#B5BC8F" strokeWidth="80" strokeLinecap="round" fill="none" opacity="0.7"/>
    <path d="M-50 680 C180 520 380 720 640 610 C850 520 1010 340 1220 480" stroke="#B5BC8F" strokeWidth="75" strokeLinecap="round" fill="none" opacity="0.6"/>
    <path d="M100 880 C300 720 500 880 720 780 C920 690 1080 500 1280 630" stroke="#EDE7E1" strokeWidth="60" strokeLinecap="round" fill="none" opacity="0.6"/>
    <path d="M300 -80 C200 180 500 160 440 460 C400 660 260 780 420 960" stroke="#EDE7E1" strokeWidth="55" strokeLinecap="round" fill="none" opacity="0.5"/>
  </svg>
);

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"patient" | "professional">(
    (searchParams.get("role") as "patient" | "professional") || "patient"
  );
  const [step, setStep] = useState(1);
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "", terms: false, age: false });
  const [loading, setLoading] = useState(false);

  const set = (k: string, v: string | boolean) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (typeof window !== "undefined") {
        localStorage.setItem("insside_role", role);
        localStorage.setItem("insside_user", `${form.firstName} ${form.lastName}`);
      }
      router.push(role === "professional" ? "/pro/dashboard" : "/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: swirly pattern */}
      <div className="hidden lg:flex w-[45%] relative overflow-hidden items-center justify-center">
        <SwirlyBg />
        <div className="relative z-10 text-center px-10">
          <Image src="/logos/LogoPrincipal-Negro.png" alt="insside" width={200} height={72} className="h-16 w-auto opacity-80 mx-auto mb-6" />
          <p className="text-[#5A634F] font-semibold text-lg leading-snug">
            {role === "patient"
              ? "Encontrá el especialista ideal para tu proceso"
              : "Conectá con pacientes y gestioná tu práctica"}
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex flex-col justify-center px-8 py-12 bg-white overflow-y-auto">
        <div className="w-full max-w-sm mx-auto">
          <Link href="/login" className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 mb-8">
            ← Ya tengo cuenta
          </Link>

          <h1 className="text-2xl font-bold text-[#262525] mb-2">Crear tu cuenta</h1>
          <p className="text-sm text-gray-500 mb-6">Accedé a todos los especialistas de Insside</p>

          {/* Role toggle */}
          <div className="flex gap-1 bg-[#EDE7E1] p-1 rounded-xl mb-6">
            {(["patient", "professional"] as const).map((r) => (
              <button key={r} onClick={() => setRole(r)}
                className={`flex-1 flex items-center justify-center gap-1.5 text-sm font-medium py-2 rounded-lg transition-all ${role === r ? "bg-white text-[#5A634F] shadow-sm font-semibold" : "text-gray-500 hover:text-gray-700"}`}>
                <span>{r === "patient" ? "🌱" : "🩺"}</span>
                {r === "patient" ? "Soy Paciente" : "Soy Especialista"}
              </button>
            ))}
          </div>

          {/* Google sign up */}
          <button className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors mb-4">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
              <path d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continuar con Google
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"/></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-gray-400">o con email</span></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#262525] mb-1.5">Nombre</label>
                <div className="relative">
                  <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                  <input type="text" value={form.firstName} onChange={e => set("firstName", e.target.value)}
                    placeholder="María" required
                    className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#262525] mb-1.5">Apellido</label>
                <input type="text" value={form.lastName} onChange={e => set("lastName", e.target.value)}
                  placeholder="García" required
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#262525] mb-1.5">Email</label>
              <div className="relative">
                <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input type="email" value={form.email} onChange={e => set("email", e.target.value)}
                  placeholder="tu@email.com" required
                  className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#262525] mb-1.5">Teléfono</label>
              <div className="relative">
                <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)}
                  placeholder="+54 11 0000-0000"
                  className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#262525] mb-1.5">Contraseña</label>
              <div className="relative">
                <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input type={showPwd ? "text" : "password"} value={form.password} onChange={e => set("password", e.target.value)}
                  placeholder="Mínimo 8 caracteres" required
                  className="w-full pl-8 pr-10 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5A634F]" />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPwd ? <EyeOff size={14}/> : <Eye size={14}/>}
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={form.age} onChange={e => set("age", e.target.checked)} required
                  className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-[#5A634F] shrink-0" />
                <span className="text-xs text-gray-600">Confirmo que soy mayor de 18 años</span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={form.terms} onChange={e => set("terms", e.target.checked)} required
                  className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-[#5A634F] shrink-0" />
                <span className="text-xs text-gray-600">
                  Acepto los <Link href="#" className="text-[#5A634F] underline">Términos de uso</Link> y la{" "}
                  <Link href="#" className="text-[#5A634F] underline">Política de privacidad</Link>
                </span>
              </label>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[#E3812F] text-white font-semibold py-3 rounded-xl hover:bg-[#c96820] transition-colors disabled:opacity-60 text-sm mt-2">
              {loading ? "Creando cuenta..." : "Crear cuenta gratis"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            ¿Ya tenés cuenta?{" "}
            <Link href={`/login?role=${role}`} className="text-[#5A634F] font-semibold hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-2 border-[#5A634F] border-t-transparent rounded-full animate-spin"/></div>}>
      <RegisterForm />
    </Suspense>
  );
}
