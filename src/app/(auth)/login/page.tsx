"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

/* ── Tiling squiggly SVG pattern ───────────────────────────────── */
const SquigglyPattern = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="absolute inset-0 w-full h-full"
  >
    <defs>
      <pattern id="sq" x="0" y="0" width="280" height="185"
        patternUnits="userSpaceOnUse">
        <rect width="280" height="185" fill="#FDFBF8"/>
        {/* Row 1 – wave with loop at ~x55 */}
        <path
          d="M0,55 C14,28 32,82 50,62
             C62,48 68,28 57,15
             C46,2 30,10 34,30
             C38,50 56,62 74,48
             C94,32 112,78 132,58
             C152,38 170,78 192,58
             C208,44 210,24 198,12
             C186,0 170,8 174,28
             C178,48 196,60 218,46
             C238,32 258,74 280,56"
          stroke="#B5BC8F" strokeWidth="9" fill="none"
          strokeLinecap="round" strokeLinejoin="round"/>
        {/* Row 2 – wave with loop at ~x175 */}
        <path
          d="M0,130 C14,104 32,156 52,138
             C66,124 72,106 60,94
             C48,82 32,90 36,108
             C40,126 56,138 76,124
             C96,108 114,152 136,134
             C154,118 166,100 155,88
             C144,76 128,84 132,102
             C136,120 152,132 172,118
             C194,102 214,148 238,130
             C254,116 268,100 280,108"
          stroke="#B5BC8F" strokeWidth="9" fill="none"
          strokeLinecap="round" strokeLinejoin="round"/>
        {/* Small connector squiggle between rows */}
        <path
          d="M140,88 C150,72 166,100 182,86
             C190,78 192,64 184,56
             C176,48 164,54 168,68
             C172,82 186,88 200,78"
          stroke="#B5BC8F" strokeWidth="9" fill="none"
          strokeLinecap="round" strokeLinejoin="round"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#sq)"/>
  </svg>
);

/* ── Form ───────────────────────────────────────────────────────── */
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "patient";

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [ageOk,    setAgeOk]    = useState(true);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (email === "hello@insside.co" && password === "hello1234") {
        if (typeof window !== "undefined") {
          localStorage.setItem("insside_role", role);
          localStorage.setItem("insside_user",
            role === "professional" ? "Gonzalo Echagüe" : "María García");
        }
        router.push(role === "professional" ? "/pro/dashboard" : "/dashboard");
      } else {
        setError("Email o contraseña incorrectos.");
        setLoading(false);
      }
    }, 700);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: "#FDFBF8" }}>
      {/* Full-page squiggly background */}
      <SquigglyPattern />

      {/* Content layer */}
      <div className="relative z-10 min-h-screen flex items-center px-8 py-12 lg:px-20">

        {/* Form card — left side */}
        <div className="w-full max-w-xs bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-xl font-bold text-[#262525] mb-2">
            Bienvenido a Insside!
          </h1>
          <p className="text-xs text-gray-500 mb-6 leading-relaxed">
            Por favor, ingresa tus credenciales para acceder a tu cuenta.
            Para utilizar nuestros servicios en Insside, debes tener al menos
            18 años de edad.
          </p>

          <form onSubmit={submit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#262525] mb-1">
                Email
              </label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Value"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#5A634F] bg-[#FDFBF8]
                           placeholder:text-gray-400"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#262525] mb-1">
                Contraseña
              </label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Value"
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[#5A634F] bg-[#FDFBF8]
                           placeholder:text-gray-400"
              />
              <button type="button"
                className="text-xs text-[#E3812F] hover:underline mt-1">
                Olvidé mi contraseña
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
            )}

            {/* Checkboxes */}
            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-[#5A634F]"/>
                <span className="text-sm text-[#262525]">Recordar mi información</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" checked={ageOk}
                  onChange={e => setAgeOk(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 accent-[#5A634F]"/>
                <span className="text-sm text-[#262525]">Soy mayor de 18 años</span>
              </label>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[#262525] text-white font-semibold py-3 rounded-xl
                         hover:bg-[#5A634F] transition-colors disabled:opacity-60 text-sm mt-1">
              {loading ? "Iniciando..." : "Inicia Sesión"}
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-5">
            Aún no tengo cuenta.{" "}
            <Link href={`/register?role=${role}`}
              className="text-[#5A634F] font-semibold hover:underline">
              Registrarse
            </Link>
          </p>
        </div>

        {/* insside logo — right side (large) */}
        <div className="hidden lg:flex flex-1 items-center justify-center ml-12">
          <Image
            src="/logos/LogoPrincipal-Negro.png"
            alt="insside"
            width={380}
            height={140}
            className="w-80 h-auto opacity-80"
          />
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{background:"#FDFBF8"}}>
        <div className="w-8 h-8 border-2 border-[#5A634F] border-t-transparent rounded-full animate-spin"/>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
