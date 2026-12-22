import React from 'react';
import {
  LayoutDashboard,
  FileSpreadsheet,
  CalendarClock,
  BellRing,
  Palette,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  LogIn,
} from 'lucide-react';

interface PublicLandingProps {
  onGoToLogin: () => void;
  enableDemoMode?: boolean;
  onEnterDemo?: () => void;
}

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: 'Formularios Dinámicos',
    desc: 'Crea y edita formularios de Google Forms con campos personalizados desde un solo panel.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: FileSpreadsheet,
    title: 'Registros & Excel (.xls)',
    desc: 'Consulta respuestas en vivo, filtra participantes y exporta reportes estructurados en 1 clic.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: CalendarClock,
    title: 'Agenda & Google Calendar',
    desc: 'Programa reuniones con tus registrados y envía invitaciones sincronizadas con Google Calendar.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: BellRing,
    title: 'Recordatorios & Marca Propia',
    desc: 'Gestiona recordatorios por correo y personaliza logo, colores e identidad institucional.',
    color: 'bg-violet-50 text-violet-600',
  },
];

export const PublicLanding: React.FC<PublicLandingProps> = ({
  onGoToLogin,
  enableDemoMode = false,
  onEnterDemo,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xs sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="block text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                Gestor de Formularios Pro
              </span>
              <span className="block text-[11px] text-slate-500 font-medium">
                Formularios, Registros y Agenda Google Workspace
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" /> Google Workspace OAuth
            </span>
            <button
              type="button"
              onClick={onGoToLogin}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Ingresar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero & Features */}
      <main className="flex-1 flex flex-col justify-center max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 mb-5">
            <Palette className="w-3.5 h-3.5" /> Plataforma Autoadministrable sin Base de Datos Externa
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Centraliza tus <span className="text-indigo-600">Formularios, Registros</span> y Agenda Institucional
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Conecta tu cuenta de Google Workspace para crear formularios dinámicos, consultar respuestas en tiempo real, exportar reportes a Excel y agendar reuniones sin costos de servidor ni base de datos.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            {enableDemoMode && onEnterDemo && (
              <button
                type="button"
                onClick={onEnterDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-indigo-600/20 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Probar Demo Interactiva</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onGoToLogin}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base transition cursor-pointer ${
                enableDemoMode
                  ? 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-xs'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Acceder con Google Workspace</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bottom Copyright Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} <strong className="text-slate-700">Gestor de Formularios Pro</strong> · Todos los derechos reservados
          </span>
          <div className="flex items-center gap-4">
            <a href="/privacy-policy.html" className="hover:text-slate-800 hover:underline transition-colors">
              Política de Privacidad
            </a>
            <a
              href="https://dev-jojama.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition-colors"
            >
              Developer Jojama — Visite mi página web
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
