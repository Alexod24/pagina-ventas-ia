'use client';

import { useState } from 'react';
import {
  Flame,
  Clock,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Camera,
  Heart,
  ShieldCheck,
  Star,
  Truck,
  ArrowRight,
  Gift,
} from 'lucide-react';

const FLOWER_OCCASIONS = [
  {
    id: 'amor',
    tag: 'Más pedido · Amor y Cumpleaños',
    title: 'Ramo 12 Rosas Importadas + Dedicatoria',
    price: 'S/ 110.00',
    desc: 'Rosas frescas seleccionadas en papel coreano mate, lazo satinado y tarjeta impresa gratis.',
    waText: 'Hola! Quiero pedir el Ramo de 12 Rosas (S/ 110) con delivery hoy en Huancayo.',
    accent: 'border-rose-200 bg-rose-50/50',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  {
    id: 'amarillas',
    tag: 'Tendencia · Detalles y Amistad',
    title: 'Box Tulipanes o Girasoles + Chocolates',
    price: 'S/ 135.00',
    desc: 'Arreglo en caja cilíndrica de lujo con follaje fino, chocolates Ferrero y dedicatoria.',
    waText: 'Hola! Quiero pedir el Box de Tulipanes/Girasoles (S/ 135) para entregar hoy en Huancayo.',
    accent: 'border-amber-200 bg-amber-50/50',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    id: 'condolencias',
    tag: 'Entrega Prioritaria · 90 min',
    title: 'Lágrima Floral o Corona de Condolencias',
    price: 'S/ 160.00',
    desc: 'Atención inmediata con cinta impresa personalizada y entrega directa en velatorio o domicilio.',
    waText: 'Hola! Necesito una Lágrima/Corona de Condolencias urgente hoy en Huancayo.',
    accent: 'border-slate-200 bg-slate-50',
    badgeClass: 'bg-slate-200 text-slate-800 border-slate-300',
  },
];

export default function FlowerLandingTab({ stageMode }) {
  const [heatmapOn, setHeatmapOn] = useState(false);

  return (
    <section className="space-y-6">
      {/* Presenter Control Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#16A34A]">
              <Heart className="h-3.5 w-3.5" />
              Caso Real Huancayo · Optimizado con Attention Insight
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight text-slate-900 ${
                stageMode ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              Página de Ventas de Flores Diseñada Según el Mapa de Calor
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Corregimos las 4 fugas detectadas en el análisis de florerías locales: eliminamos el menú pegajoso, subimos la promesa de 2 horas al primer pantallazo y guiamos la mirada al WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHeatmapOn((prev) => !prev)}
            className={`group flex w-full items-center justify-between gap-4 rounded-2xl border-2 px-5 py-3.5 text-left transition-all duration-300 lg:w-auto lg:min-w-[320px] ${
              heatmapOn
                ? 'border-rose-500 bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-lg shadow-rose-500/25'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                  heatmapOn ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-600'
                }`}
              >
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider opacity-85">
                  Orden de Mirada (1° → 4°)
                </div>
                <div className="text-base font-extrabold">
                  Mapa de Calor: {heatmapOn ? 'ON' : 'OFF'}
                </div>
              </div>
            </div>

            <div
              className={`relative h-7 w-14 shrink-0 rounded-full p-1 transition-colors ${
                heatmapOn ? 'bg-white/30' : 'bg-slate-300'
              }`}
            >
              <div
                className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                  heatmapOn ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </div>
          </button>
        </div>

        {/* 4 Fixes Pills */}
        <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            '1. Sin menú pegajoso de 9 enlaces',
            '2. Promesa "Delivery 2h" arriba',
            '3. 3 Ocasiones en vez de 16 fotos',
            '4. WhatsApp protagonista (no oculto)',
          ].map((fix) => (
            <div
              key={fix}
              className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-xs font-bold text-emerald-900"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
              <span>{fix}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FULL-WIDTH OPTIMIZED FLOWER SALES WEBSITE */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md">
        {/* Subtle Non-Distracting Local Trust Bar (NO 9-link sticky menu!) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 bg-[#3B0D16] px-4 py-2.5 text-xs text-rose-50 sm:px-8">
          <div className="flex items-center gap-2 font-bold">
            <Clock className="h-3.5 w-3.5 text-amber-300" />
            <span>Delivery en menos de 2 horas en Huancayo · Hoy atendemos 6:00 a.m. - 11:00 p.m.</span>
          </div>
          <div className="hidden items-center gap-1.5 text-rose-200 sm:flex">
            <MapPin className="h-3.5 w-3.5" />
            <span>Jr. Ayacucho 282, Galería Las Torres · Huancayo</span>
          </div>
        </div>

        {/* HERO SECTION (1° & 2° Fijación: Headline + Photo + Immediate WhatsApp CTA) */}
        <div className="bg-gradient-to-br from-[#FFF9FA] via-white to-[#FFF5F6] px-5 py-8 sm:px-10 sm:py-12">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800">
                <Truck className="h-3.5 w-3.5 text-rose-600" />
                Envío Express en Huancayo, El Tambo y Chilca
              </span>

              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
                Sorprende Hoy en Huancayo con Flores Frescas{' '}
                <span className="text-rose-700">en Menos de 2 Horas</span>
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Olvídate de buscar entre decenas de fotos confusas. Elige la ocasión abajo, te enviamos foto real de tu ramo antes de salir y entregamos puntual con dedicatoria gratis.
              </p>

              {/* Primary CTA right above the fold */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#ocasiones-flores"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 sm:text-base"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <span>Pedir mi Ramo Ahora por WhatsApp</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Camera className="h-4 w-4 text-rose-600" />
                  Foto real antes de enviar
                </span>
              </div>

              {/* Micro trust row */}
              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-rose-100 pt-4 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <Gift className="h-4 w-4 text-rose-600" /> Dedicatoria impresa gratis
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-rose-600" /> Yape, Plin o transferencia
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.9/5 en Huancayo
                </span>
              </div>
            </div>

            {/* Hero Studio Bouquet Image */}
            <div className="relative lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-rose-200 bg-white shadow-xl">
                <img
                  src="/images/ramo-rosas-huancayo.jpg"
                  alt="Ramo de rosas rojas frescas en Huancayo"
                  className="h-72 w-full object-cover sm:h-80 lg:h-[360px]"
                />
              </div>
              <div className="absolute -bottom-3 left-4 rounded-2xl border border-rose-200 bg-white/95 px-4 py-2.5 shadow-lg">
                <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                  Ramo Estrella Hoy
                </div>
                <div className="text-sm font-extrabold text-slate-900">
                  12 Rosas + Dedicatoria · S/ 110
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: 3 CLEAR OCCASIONS (Replaces 16+ scattered grid items) */}
        <div id="ocasiones-flores" className="mx-auto max-w-6xl px-5 py-10 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-wider text-rose-700">
              Decisión rápida en 1 clic
            </span>
            <h4 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
              ¿Para qué ocasión buscas tus flores hoy?
            </h4>
            <p className="mt-1.5 text-sm text-slate-600">
              Toca tu ocasión y te atendemos al instante por WhatsApp con fotos reales del stock del día.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FLOWER_OCCASIONS.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition hover:shadow-md ${item.accent}`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${item.badgeClass}`}
                  >
                    {item.tag}
                  </span>
                  <h5 className="mt-3 text-lg font-extrabold text-slate-900">{item.title}</h5>
                  <div className="mt-1 text-xl font-black text-rose-700">{item.price}</div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>

                <a
                  href={`https://wa.me/51954625024?text=${encodeURIComponent(item.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Pedir esta Ocasión</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: FEATURED BOX + REAL PROOF */}
        <div className="border-y border-slate-200 bg-slate-50 px-5 py-10 sm:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-md">
                <img
                  src="/images/tulipanes-amarillos.jpg"
                  alt="Box de tulipanes y girasoles amarillos"
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                Garantía Cero Sorpresas · Florería Física en Huancayo
              </span>
              <h4 className="mt-2.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                Ves la foto real de tu arreglo antes de que salga a reparto
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                A diferencia de páginas donde pagas sin saber cómo quedará, te enviamos foto real de tu ramo terminado y te confirmamos por WhatsApp en el minuto exacto de la entrega.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="text-xs font-extrabold text-slate-900">
                    “Llegó en 1 hora a El Tambo”
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Pedí un box de girasoles desde Lima para mi mamá en Huancayo y me mandaron foto al entregar. — Carlos M.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="text-xs font-extrabold text-slate-900">
                    Tienda física verificada
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Jr. Ayacucho 282 (esq. con Áncash), Galería Las Torres, Stand 3 · Huancayo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: FINAL UNMISTAKABLE WHATSAPP CONVERSION BLOCK */}
        <div className="bg-white px-5 py-10 text-center sm:px-10">
          <div className="mx-auto max-w-2xl">
            <h4 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              ¿Necesitas un ramo personalizado o entrega urgente hoy?
            </h4>
            <p className="mt-2 text-sm text-slate-600">
              Escríbenos directo y te enviamos el catálogo del día con disponibilidad inmediata.
            </p>
            <a
              href="https://wa.me/51954625024?text=Hola!%20Vi%20su%20p%C3%A1gina%20y%20quiero%20enviar%20flores%20hoy%20en%20Huancayo."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-emerald-600/25 transition hover:bg-emerald-700 sm:w-auto sm:px-10"
            >
              <MessageCircle className="h-6 w-6 shrink-0" />
              <span>Escribir al WhatsApp Ahora (Atención 6 a.m. - 11 p.m.)</span>
            </a>
          </div>
        </div>

        {/* ATTENTION INSIGHT HEATMAP + GAZE SEQUENCE (1° -> 2° -> 3° -> 4°) OVERLAY */}
        <div
          aria-hidden={!heatmapOn}
          className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-out ${
            heatmapOn ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
          }`}
        >
          <div className="absolute inset-0 bg-slate-900/25 backdrop-blur-[1px]" />

          {/* Gaze Path SVG connecting 1° -> 2° -> 3° -> 4° */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <polyline
              points="30,15 70,18 32,27 50,53 50,91"
              fill="none"
              stroke="#F97316"
              strokeWidth="0.65"
              strokeDasharray="1.8 1.2"
              strokeOpacity="0.95"
            />
          </svg>

          {/* Thermal Hotspots */}
          <div className="heatmap-spot-red animate-gaze absolute left-[30%] top-[15%] h-36 w-72 rounded-full" />
          <div className="heatmap-spot-yellow absolute left-[70%] top-[18%] h-36 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-red absolute left-[32%] top-[27%] h-24 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-yellow absolute left-[50%] top-[53%] h-28 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-red animate-gaze absolute left-[50%] top-[91%] h-32 w-80 rounded-full" />

          {/* Numbered Sequence Badges: What the user sees FIRST */}
          <div className="absolute left-[18%] top-[10%] flex items-center gap-2 rounded-xl border border-rose-400 bg-slate-900/95 px-3 py-2 text-white shadow-xl">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500 text-xs font-black">
              1°
            </span>
            <div>
              <div className="text-xs font-extrabold text-rose-300">Lo primero que ve (0.5s)</div>
              <div className="text-[10px] text-slate-200">
                Promesa urgente: &quot;Flores en menos de 2h&quot; (ya no el logo).
              </div>
            </div>
          </div>

          <div className="absolute right-[8%] top-[13%] flex items-center gap-2 rounded-xl border border-amber-400 bg-slate-900/95 px-3 py-2 text-white shadow-xl">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-black text-slate-950">
              2°
            </span>
            <div>
              <div className="text-xs font-extrabold text-amber-300">Ancla emocional</div>
              <div className="text-[10px] text-slate-200">
                Foto de estudio limpia + precio claro (S/ 110).
              </div>
            </div>
          </div>

          <div className="absolute left-[16%] top-[47%] flex items-center gap-2 rounded-xl border border-indigo-400 bg-slate-900/95 px-3 py-2 text-white shadow-xl">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-black">
              3°
            </span>
            <div>
              <div className="text-xs font-extrabold text-indigo-300">3 Ocasiones sin fricción</div>
              <div className="text-[10px] text-slate-200">
                El ojo no se pierde entre 16 fotos; elige su caso al instante.
              </div>
            </div>
          </div>

          <div className="absolute bottom-[9%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-emerald-400 bg-slate-900/95 px-3.5 py-2 text-white shadow-xl">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-xs font-black">
              4°
            </span>
            <div>
              <div className="text-xs font-extrabold text-emerald-300">Cierre directo en WhatsApp</div>
              <div className="text-[10px] text-slate-200">
                Botón gigante con foco rojo (reemplaza al ícono minúsculo).
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
