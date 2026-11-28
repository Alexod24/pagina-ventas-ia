'use client';

import { useState } from 'react';
import {
  Flame,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Phone,
  MessageCircle,
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  Star,
  ArrowDown,
  Truck,
  ShieldCheck,
  Clock,
  Headphones,
  ShoppingBag,
  Briefcase,
  SlidersHorizontal,
} from 'lucide-react';
import { OBJECTIVE_PACKS } from '../data/workshopData';

const REALISTIC_FUXION_CATALOG = [
  { name: 'FLORA LIV', tag: 'Gastritis / Flora', price: 'S/. 149.00', oldPrice: 'S/. 154.00', color: 'bg-lime-50 border-lime-200', badgeColor: 'bg-lime-600' },
  { name: 'FUXION YOUTH ELIXIR', tag: 'Antiedad HGH', price: 'S/. 126.00', oldPrice: 'S/. 129.50', color: 'bg-purple-50 border-purple-200', badgeColor: 'bg-purple-600' },
  { name: 'NOCARB-T', tag: 'Carbohidratos', price: 'S/. 126.00', oldPrice: 'S/. 129.50', color: 'bg-sky-50 border-sky-200', badgeColor: 'bg-sky-600' },
  { name: 'THERMO T3', tag: 'Control de peso', price: 'S/. 132.00', oldPrice: 'S/. 136.00', color: 'bg-orange-50 border-orange-200', badgeColor: 'bg-orange-600' },
  { name: 'PRUNEX 1', tag: 'Tránsito intestinal', price: 'S/. 118.00', oldPrice: 'S/. 122.00', color: 'bg-amber-50 border-amber-200', badgeColor: 'bg-amber-700' },
  { name: 'VITA XTRA T+', tag: 'Energizante', price: 'S/. 126.00', oldPrice: 'S/. 129.50', color: 'bg-rose-50 border-rose-200', badgeColor: 'bg-rose-600' },
  { name: 'PRE SPORT SANDÍA', tag: 'Pre-entreno', price: 'S/. 129.00', oldPrice: 'S/. 133.00', color: 'bg-red-50 border-red-200', badgeColor: 'bg-red-600' },
  { name: 'BIOPRO+ TECT', tag: 'Inmunidad', price: 'S/. 155.00', oldPrice: 'S/. 160.00', color: 'bg-blue-50 border-blue-200', badgeColor: 'bg-blue-600' },
  { name: 'GOLDEN FLX', tag: 'Articulaciones', price: 'S/. 138.00', oldPrice: 'S/. 142.00', color: 'bg-yellow-50 border-yellow-200', badgeColor: 'bg-yellow-600' },
  { name: 'ALPHA BALANCE', tag: 'Acné / Detox', price: 'S/. 115.00', oldPrice: 'S/. 119.00', color: 'bg-emerald-50 border-emerald-200', badgeColor: 'bg-emerald-600' },
  { name: 'BERRY BALANCE', tag: 'Vías urinarias', price: 'S/. 135.00', oldPrice: 'S/. 139.00', color: 'bg-fuchsia-50 border-fuchsia-200', badgeColor: 'bg-fuchsia-600' },
  { name: 'VERA+', tag: 'Respiratorio', price: 'S/. 128.00', oldPrice: 'S/. 132.00', color: 'bg-teal-50 border-teal-200', badgeColor: 'bg-teal-600' },
];

function ConventionalWebMockup({ heatmapOn, isCompact }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
      {/* Browser-like Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
            Antes · Web Convencional (Tienda Genérica)
          </span>
        </div>
        <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
          Conversión promedio: 0.4%
        </span>
      </div>

      {/* Realistic Peruvian E-commerce Storefront (Image 3 style) */}
      <div className="relative bg-white">
        {/* Top Store Navbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-xs font-black text-white">
                HC
              </div>
              <div className="leading-none">
                <div className="text-xs font-black tracking-tight text-sky-900">HEALTH CARE</div>
                <div className="text-[9px] font-bold tracking-widest text-slate-400">DRUGSTORE</div>
              </div>
            </div>

            <nav className="hidden items-center gap-4 text-xs font-semibold text-slate-700 md:flex">
              <span>Home</span>
              <span className="text-sky-700 underline">Catálogo</span>
              <span>Nosotros</span>
              <span>Blog</span>
              <span>Contacto</span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-400 sm:flex sm:w-48">
              <Search className="h-3.5 w-3.5" />
              <span>Estoy buscando...</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-600">
              <User className="h-4 w-4" />
              <div className="relative">
                <Heart className="h-4 w-4" />
                <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-600 text-[8px] font-bold text-white">
                  0
                </span>
              </div>
              <div className="relative">
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-600 text-[8px] font-bold text-white">
                  0
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Store Body: Left Filter Sidebar + Right Product Grid */}
        <div className="flex flex-col gap-6 p-4 sm:p-6 lg:flex-row">
          {/* Left Sidebar Filters (hidden on very small compact side-by-side if needed, visible on full) */}
          <aside className={`shrink-0 space-y-5 border-slate-200 ${isCompact ? 'lg:w-44 lg:border-r lg:pr-4' : 'lg:w-56 lg:border-r lg:pr-6'}`}>
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                <span>Disponibilidad</span>
                <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <label className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded border border-slate-300 bg-white" />
                  <span>En stock (12)</span>
                </label>
                <label className="flex items-center gap-2 text-slate-400">
                  <span className="h-3.5 w-3.5 rounded border border-slate-200 bg-slate-50" />
                  <span>Agotado (0)</span>
                </label>
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold text-slate-800">Precio</div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                <span className="rounded border border-slate-200 px-2 py-1">S/. 0.00</span>
                <span>—</span>
                <span className="rounded border border-slate-200 px-2 py-1">S/. 170.00</span>
              </div>
              <div className="mt-2.5 flex items-center">
                <span className="h-3 w-3 rounded-full border-2 border-slate-900 bg-white" />
                <span className="h-0.5 flex-1 bg-slate-900" />
                <span className="h-3 w-3 rounded-full border-2 border-slate-900 bg-white" />
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="mb-2 text-xs font-bold text-slate-800">Categorías</div>
              <ul className="space-y-1 text-xs text-slate-500">
                <li>• Control de peso (3)</li>
                <li>• Sistema digestivo (2)</li>
                <li>• Inmunidad y acné (4)</li>
                <li>• Articulaciones (1)</li>
                <li>• Energía y deporte (2)</li>
              </ul>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div
              className={`grid gap-3.5 ${
                isCompact
                  ? 'grid-cols-2 sm:grid-cols-3'
                  : 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4'
              }`}
            >
              {REALISTIC_FUXION_CATALOG.map((prod) => (
                <div
                  key={prod.name}
                  className="group flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:shadow-md"
                >
                  <div>
                    {/* Product Packaging Visual Area */}
                    <div className={`relative flex h-32 items-center justify-center border-b p-3 ${prod.color}`}>
                      <span className="absolute left-2 top-2 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        -3%
                      </span>
                      {/* Realistic Sachet / Box Mockup */}
                      <div className="flex h-20 w-16 flex-col items-center justify-between rounded-md border border-slate-300/80 bg-white p-1.5 shadow-sm">
                        <span className="text-[7px] font-black tracking-wider text-sky-700">FUXION</span>
                        <div className={`h-6 w-10 rounded ${prod.badgeColor} opacity-85`} />
                        <span className="line-clamp-1 text-center text-[7px] font-bold text-slate-700">
                          {prod.name.split(' ')[0]}
                        </span>
                      </div>
                    </div>

                    <div className="p-2.5 text-center">
                      <div className="text-[10px] font-medium text-slate-400">{prod.tag}</div>
                      <h4 className="mt-0.5 truncate text-xs font-extrabold text-slate-900">
                        {prod.name}
                      </h4>
                      <div className="mt-1 flex items-center justify-center gap-1.5 text-xs">
                        <span className="font-extrabold text-rose-600">{prod.price}</span>
                        <span className="text-[10px] text-slate-400 line-through">{prod.oldPrice}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 px-2.5 py-2">
                    <div className="w-full rounded bg-slate-100 py-1.5 text-center text-[10px] font-bold text-slate-700">
                      Agregar al Carrito
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tiny Cold Phone Numbers at Bottom Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 text-[11px] text-slate-400 sm:px-6">
          <span>© 2026 Health Care Drugstore · Catálogo FuXion</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3 w-3" /> 964 112 340
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3 w-3" /> 964 883 210
            </span>
          </div>
        </footer>

        {/* TOBII EYE-TRACKING HEATMAP OVERLAY (BEFORE) */}
        <div
          aria-hidden={!heatmapOn}
          className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-out ${
            heatmapOn ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
          }`}
        >
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[1px]" />
          <div className="heatmap-spot-red animate-gaze absolute left-[28%] top-[7%] h-36 w-56 rounded-full" />
          <div className="heatmap-spot-red absolute left-[72%] top-[7%] h-32 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-yellow absolute left-[12%] top-[32%] h-32 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-red absolute left-[45%] top-[32%] h-36 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-yellow absolute left-[74%] top-[44%] h-28 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-cold absolute bottom-[1%] right-[12%] h-20 w-52 rounded-full" />

          <div className="absolute left-4 top-4 max-w-[230px] rounded-xl border border-rose-400/60 bg-slate-900/90 px-3.5 py-2.5 text-white shadow-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              85% atención perdida arriba
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              El menú, buscador, carrito y filtros de precio distraen al visitante antes de entender qué comprar.
            </p>
          </div>

          <div className="absolute right-4 top-[38%] max-w-[220px] rounded-xl border border-amber-400/60 bg-slate-900/90 px-3.5 py-2.5 text-white shadow-xl">
            <div className="text-xs font-bold text-amber-300">
              Parálisis por análisis
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              12 cajas técnicas con &quot;-3%&quot; y precios sueltos obligan al cliente a adivinar qué necesita.
            </p>
          </div>

          <div className="absolute bottom-4 left-4 max-w-[240px] rounded-xl border border-sky-400/60 bg-slate-900/90 px-3.5 py-2.5 text-white shadow-xl">
            <div className="text-xs font-bold text-sky-300">
              Zona fría (0% contacto)
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              Los teléfonos pequeños en el pie de página quedan fuera del recorrido visual.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductFuxionTemplate({ isCompact }) {
  return (
    <div className="bg-white">
      {/* Dark Emerald E-Commerce Hero (Image 2 style, full width) */}
      <div className="bg-gradient-to-br from-[#0A2E20] via-[#0F3D2B] to-[#082218] px-5 py-7 text-white sm:px-8 sm:py-10">
        <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
              Entrega hoy en Huancayo · Stock Real
            </span>
            <h4 className={`mt-3 font-extrabold leading-tight ${isCompact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl'}`}>
              Transforma tu Energía, Digestión y Peso{' '}
              <span className="text-orange-400">100% Natural</span>
            </h4>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100/85">
              Sin químicos ni rebote. Elige tu objetivo FuXion y recibe asesoría personalizada por WhatsApp en menos de 2 minutos.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-emerald-100">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-orange-400" /> Delivery Gratis Hoy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-orange-400" /> 100% Sellado Original
              </span>
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg">
              Elegir mi Objetivo Ahora →
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl">
              <img
                src="/images/pre-sport-studio.jpg"
                alt="FuXion Pre Sport Sandía en estudio"
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>
            <div className="absolute -right-2 -top-2 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-orange-500 text-center text-[10px] font-extrabold leading-tight text-white shadow-xl">
              <span>HASTA</span>
              <span className="text-base">20%</span>
              <span>OFF</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Trust Badges Strip */}
      <div className="border-b border-slate-200 bg-orange-50/40 px-5 py-4 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Truck, title: 'Envío Hoy Mismo', sub: 'Huancayo, El Tambo y Chilca' },
            { icon: ShieldCheck, title: 'Stock 100% Original', sub: 'Cajas selladas de fábrica' },
            { icon: Clock, title: 'Pago Contraentrega', sub: 'Yape, Plin o efectivo' },
            { icon: Headphones, title: 'Asesoría 1 a 1', sub: 'Te guiamos según tu meta' },
          ].map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-extrabold text-slate-900">{b.title}</div>
                  <div className="truncate text-[11px] text-slate-500">{b.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compra por Objetivo */}
      <div className="mx-auto max-w-6xl space-y-6 px-5 py-7 sm:px-8">
        <div className="text-center">
          <h5 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            Elige tu Objetivo en 3 Segundos
          </h5>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            No necesitas memorizar 20 nombres. Escoge tu meta principal:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {OBJECTIVE_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div>
                <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${pack.pillBg}`}>
                  {pack.badge}
                </span>
                <h6 className="mt-2.5 text-base font-extrabold text-slate-900">{pack.objective}</h6>
                <div className="mt-1 text-xs font-bold text-[#4F46E5]">Combo: {pack.combo}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{pack.benefit}</p>
              </div>
              <div className="mt-4 rounded-lg border border-slate-200 bg-white py-2 text-center text-xs font-bold text-slate-800">
                Seleccionar este Pack →
              </div>
            </div>
          ))}
        </div>

        {/* Deal of the Day / Pack Estrella Urgency Card */}
        <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-5">
          <div className="grid items-center gap-5 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
                Pack Estrella de la Semana · Stock Limitado
              </span>
              <h5 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                Pack Quema Grasa Express (Thermo T3 + NoCarb-T)
              </h5>
              <p className="mt-1.5 text-sm text-slate-600">
                Incluye guía práctica de horarios según tus comidas + delivery gratis hoy en Huancayo.
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 w-40 overflow-hidden rounded-full bg-orange-200">
                  <div className="h-full w-3/4 rounded-full bg-orange-500" />
                </div>
                <span className="text-xs font-bold text-orange-700">¡Solo quedan 7 packs hoy!</span>
              </div>
            </div>
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-xl border border-orange-200 bg-white shadow-sm">
                <img
                  src="/images/packs-objetivos.jpg"
                  alt="Packs FuXion por objetivo"
                  className="h-36 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Local Social Proof */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-1.5 font-extrabold text-slate-900">+180 clientes en Huancayo</span>
          </div>
          <span className="font-semibold text-emerald-700">Entrega rápida verificada en El Tambo, Chilca y Centro</span>
        </div>

        {/* Giant WhatsApp Button */}
        <div className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-4 text-center text-sm font-extrabold text-white shadow-xl shadow-emerald-600/25 sm:text-base">
          <MessageCircle className="h-6 w-6 shrink-0" />
          <span>Pedir mi Pack FuXion por WhatsApp (Delivery Gratis Hoy)</span>
        </div>
      </div>
    </div>
  );
}

function ServiceEntrepreneurTemplate({ isCompact }) {
  return (
    <div className="bg-white">
      {/* Top Botanical Announcement Bar (Image 1 style) */}
      <div className="bg-[#14452F] px-4 py-2 text-center text-xs font-semibold text-emerald-50">
        Asesoría Personalizada de Bienestar en Huancayo · Diagnóstico Inicial Gratis Hoy
      </div>

      {/* Split Editorial Hero (Image 1 style) */}
      <div className="bg-gradient-to-br from-[#F4FAF6] to-white px-5 py-7 sm:px-8 sm:py-10">
        <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-bold text-[#14452F]">
              <MapPin className="h-3.5 w-3.5 text-[#16A34A]" />
              Atención Presencial y Virtual · Huancayo
            </span>
            <h4 className={`mt-3 font-extrabold leading-tight text-slate-900 ${isCompact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl'}`}>
              Recupera tu <span className="text-amber-600">Energía y Digestión</span> con un Plan Natural a tu Medida
            </h4>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
              Sin dietas imposibles ni pastillas con rebote. Evaluamos tu objetivo en 15 minutos y armamos tu rutina diaria con acompañamiento real.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="rounded-full bg-[#14452F] px-6 py-3 text-sm font-extrabold text-white shadow-md">
                Agendar Diagnóstico Gratis →
              </span>
              <span className="text-sm font-bold text-slate-700 underline">
                Ver Programas
              </span>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-xl">
              <img
                src="/images/servicio-bienestar.jpg"
                alt="Especialista en bienestar y nutrición natural"
                className="h-56 w-full object-cover object-top sm:h-64"
              />
            </div>
            <div className="absolute -bottom-3 left-3 rounded-xl border border-emerald-200 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#14452F] shadow-md">
              ✓ Evaluación en 15 min · 100% Natural
            </div>
          </div>
        </div>
      </div>

      {/* Dark Green Strip */}
      <div className="flex flex-wrap items-center justify-around gap-3 bg-[#14452F] px-5 py-3 text-xs font-semibold text-emerald-100">
        <span>✦ Plan Digestivo</span>
        <span>✦ Control de Peso</span>
        <span>✦ Energía Deportiva</span>
        <span>✦ Seguimiento Semanal</span>
      </div>

      {/* Promo Cards + Giant CTA */}
      <div className="mx-auto max-w-6xl space-y-6 px-5 py-7 sm:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-amber-200 bg-[#FAF5EB] p-5">
            <span className="inline-block rounded-full bg-amber-600 px-3 py-0.5 text-[11px] font-bold text-white">
              Programa 14 Días
            </span>
            <h5 className="mt-2.5 text-lg font-extrabold text-slate-900">
              Reinicio Digestivo Sin Pesadez
            </h5>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Ideal si sufres de inflamación, pesadez o estreñimiento. Incluye guía de horarios y seguimiento directo por WhatsApp.
            </p>
          </div>

          <div className="rounded-2xl bg-[#14452F] p-5 text-white">
            <span className="inline-block rounded-full bg-emerald-500/30 px-3 py-0.5 text-[11px] font-bold text-emerald-200">
              Más Solicitado
            </span>
            <h5 className="mt-2.5 text-lg font-extrabold">
              Asesoría Quema Grasa + Energía
            </h5>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/85">
              Plan práctico adaptado a tu horario de trabajo o gimnasio en Huancayo, sin pasar hambre.
            </p>
          </div>
        </div>

        {/* Giant WhatsApp Button */}
        <div className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 py-4 text-center text-sm font-extrabold text-white shadow-xl shadow-emerald-600/25 sm:text-base">
          <MessageCircle className="h-6 w-6 shrink-0" />
          <span>Reservar mi Asesoría Gratis por WhatsApp</span>
        </div>
      </div>
    </div>
  );
}

function OptimizedAiMockup({ heatmapOn, templateType, onChangeTemplate, isCompact }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border-2 border-indigo-200 bg-white shadow-sm">
      {/* Header badge + Realistic Template Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 bg-indigo-50/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Después · Optimizada con IA
          </span>
        </div>

        <div className="flex rounded-lg border border-indigo-200 bg-white p-0.5">
          <button
            type="button"
            onClick={() => onChangeTemplate('product')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
              templateType === 'product'
                ? 'bg-[#4F46E5] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="h-3 w-3" />
            Producto (FuXion)
          </button>
          <button
            type="button"
            onClick={() => onChangeTemplate('service')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
              templateType === 'service'
                ? 'bg-[#4F46E5] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Briefcase className="h-3 w-3" />
            Servicio
          </button>
        </div>
      </div>

      {/* Mockup Body */}
      <div className="relative">
        {templateType === 'product' ? (
          <ProductFuxionTemplate isCompact={isCompact} />
        ) : (
          <ServiceEntrepreneurTemplate isCompact={isCompact} />
        )}

        {/* TOBII EYE-TRACKING HEATMAP OVERLAY (AFTER) */}
        <div
          aria-hidden={!heatmapOn}
          className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-out ${
            heatmapOn ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
          }`}
        >
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[1px]" />

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <line
              x1="50"
              y1="16"
              x2="50"
              y2="92"
              stroke="#F97316"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
              strokeOpacity="0.9"
            />
          </svg>

          <div className="heatmap-spot-yellow absolute left-1/2 top-[17%] h-28 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-yellow absolute left-1/2 top-[53%] h-24 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="heatmap-spot-red animate-gaze absolute left-1/2 top-[93%] h-36 w-80 rounded-full" />

          <div className="absolute left-4 top-4 max-w-[230px] rounded-xl border border-emerald-400/60 bg-slate-900/90 px-3.5 py-2.5 text-white shadow-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Sin menú = Cero fugas
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              100% de la atención entra directo al titular gancho y la foto real.
            </p>
          </div>

          <div className="absolute right-4 top-[48%] max-w-[215px] rounded-xl border border-indigo-400/60 bg-slate-900/90 px-3.5 py-2.5 text-white shadow-xl">
            <div className="flex items-center gap-1 text-xs font-bold text-indigo-300">
              <ArrowDown className="h-4 w-4 shrink-0" />
              Mirada en línea recta
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              El cerebro escanea objetivos claros + urgencia real sin confusión.
            </p>
          </div>

          <div className="absolute bottom-[9%] left-4 max-w-[250px] rounded-xl border border-rose-400/70 bg-slate-900/95 px-3.5 py-2.5 text-white shadow-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300">
              <Flame className="h-4 w-4 shrink-0" />
              Foco rojo intenso en WhatsApp
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-200">
              Toda la energía visual converge en el botón verde de cierre.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EyeTrackingLab({ stageMode }) {
  const [heatmapOn, setHeatmapOn] = useState(false);
  const [viewMode, setViewMode] = useState('before'); // 'before' | 'after' | 'compare'
  const [templateType, setTemplateType] = useState('product'); // 'product' | 'service'

  const isCompare = viewMode === 'compare';

  return (
    <section className="space-y-6">
      {/* Control Bar: Giant Heatmap Toggle + View Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Eye className="h-3.5 w-3.5" />
              Neuromarketing Aplicado · Caso Real FuXion &amp; Servicios
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight text-slate-900 ${
                stageMode ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              Laboratorio Eye-Tracking: ¿Dónde mira tu cliente?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Activa el mapa de calor tipo Tobii para comparar una tienda básica convencional frente a una Landing Page realista optimizada (Producto o Servicio).
            </p>
          </div>

          {/* Giant Interactive Heatmap Toggle */}
          <button
            type="button"
            onClick={() => setHeatmapOn((prev) => !prev)}
            className={`group flex w-full items-center justify-between gap-4 rounded-2xl border-2 px-5 py-3.5 text-left transition-all duration-300 lg:w-auto lg:min-w-[290px] ${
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
                  Simulador Tobii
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

        {/* View Selector + Legend */}
        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
            {[
              { id: 'before', label: '1. Web Convencional (El Error)' },
              { id: 'after', label: '2. Optimizada con IA (La Solución)' },
              { id: 'compare', label: '3. Comparativa Lado a Lado' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  viewMode === tab.id
                    ? 'bg-[#4F46E5] text-white shadow-sm shadow-indigo-500/25'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Fijación visual:</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Alta
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Media
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> Baja / Fría
            </span>
          </div>
        </div>
      </div>

      {/* Full-Width Realistic Websites Display */}
      <div
        className={`grid gap-6 ${
          isCompare ? 'grid-cols-1 xl:grid-cols-2' : 'w-full grid-cols-1'
        }`}
      >
        {(viewMode === 'before' || isCompare) && (
          <ConventionalWebMockup heatmapOn={heatmapOn} isCompact={isCompare} />
        )}
        {(viewMode === 'after' || isCompare) && (
          <OptimizedAiMockup
            heatmapOn={heatmapOn}
            templateType={templateType}
            onChangeTemplate={setTemplateType}
            isCompact={isCompare}
          />
        )}
      </div>

      {/* Bottom Takeaway Banner */}
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
        <p className="text-sm font-medium text-slate-800">
          <strong className="font-bold text-indigo-900">Regla clave de conversión:</strong>{' '}
          Tanto si vendes productos (FuXion) como servicios, una tienda con menú, buscador y 12 cajas sueltas paraliza al cliente; una Landing Page enfocada lo guía directo a tu WhatsApp.
        </p>
      </div>
    </section>
  );
}
