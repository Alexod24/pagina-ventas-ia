'use client';

import { useState } from 'react';
import {
  ChevronDown,
  CheckCircle2,
  XCircle,
  Layers,
  Sparkles,
  Eye,
  MessageCircle,
  Star,
  MapPin,
  Truck,
  Camera,
} from 'lucide-react';
import { ANATOMY_BLOCKS } from '../data/workshopData';

function BlockVisualPreview({ blockId }) {
  if (blockId === 1) {
    return (
      <div className="grid items-center gap-4 bg-gradient-to-br from-slate-50 to-indigo-50/40 p-4 sm:grid-cols-12 sm:p-5">
        <div className="sm:col-span-7">
          <div className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-700">
            Sin menú superior distractivo
          </div>
          <h4 className="mt-2 text-base font-extrabold leading-snug text-slate-900 sm:text-lg">
            Transforma tu energía, digestión y peso de forma 100% natural, sin químicos ni rebote
          </h4>
          <p className="mt-1.5 text-xs text-slate-600">
            Entrega hoy mismo en Huancayo · Asesoría personalizada en 2 minutos.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-extrabold text-white shadow-sm">
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Quiero mi Pack Ahora →</span>
          </div>
        </div>
        <div className="sm:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
            <img
              src="/images/pre-sport-studio.jpg"
              alt="Producto limpio sin distracciones"
              className="h-44 w-full rounded-lg object-contain bg-slate-50"
            />
          </div>
        </div>
      </div>
    );
  }

  if (blockId === 2) {
    return (
      <div className="grid items-center gap-4 bg-slate-50 p-4 sm:grid-cols-12 sm:p-5">
        <div className="space-y-2.5 sm:col-span-7">
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              Por qué falla lo tradicional
            </div>
            <p className="mt-0.5 text-xs text-slate-700">
              Pastillas con efecto rebote, dietas extremas y cafés que irritan tu estómago.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
              Cómo te ayudamos (Mecanismo real)
            </div>
            <p className="mt-0.5 text-xs text-slate-700">
              Bebidas nutracéuticas con extractos amazónicos + guía diaria adaptada a tus comidas.
            </p>
          </div>
        </div>
        <div className="sm:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
            <img
              src="/images/servicio-bienestar.jpg"
              alt="Especialista explicando solución natural"
              className="h-44 w-full rounded-lg object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (blockId === 3) {
    return (
      <div className="space-y-3 bg-slate-50 p-4 sm:p-5">
        <div className="grid gap-2.5 sm:grid-cols-3">
          {[
            { num: '01', title: 'Quema Grasa', combo: 'Thermo T3 + NoCarb-T', badge: 'Entrega hoy' },
            { num: '02', title: 'Limpieza Digestiva', combo: 'Prunex 1 + Flora Liv', badge: 'Alivio día 1' },
            { num: '03', title: 'Energía Deportiva', combo: 'Pre Sport + Vita Xtra', badge: 'Sin azúcar' },
          ].map((c) => (
            <div key={c.num} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <span className="inline-block rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-[#4F46E5]">
                Objetivo {c.num}
              </span>
              <div className="mt-1 text-xs font-extrabold text-slate-900">{c.title}</div>
              <div className="text-[11px] font-bold text-emerald-700">{c.combo}</div>
              <div className="mt-1 text-[10px] text-slate-500">✦ {c.badge}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50/70 p-3 sm:flex-row">
          <div className="flex items-center gap-2 text-xs font-bold text-orange-900">
            <Truck className="h-4 w-4 shrink-0 text-orange-600" />
            <span>Delivery GRATIS hoy en Huancayo · Stock limitado de la semana</span>
          </div>
          <img
            src="/images/packs-objetivos.jpg"
            alt="Packs organizados por objetivos"
            className="h-20 w-36 shrink-0 rounded-lg border border-orange-200 bg-white object-contain p-1"
          />
        </div>
      </div>
    );
  }

  if (blockId === 4) {
    return (
      <div className="grid items-center gap-4 bg-slate-50 p-4 sm:grid-cols-12 sm:p-5">
        <div className="sm:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
            <img
              src="/images/tulipanes-amarillos.jpg"
              alt="Foto real del pedido antes de entregar"
              className="h-44 w-full rounded-lg object-contain bg-slate-50"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/90 px-2.5 py-1 text-[10px] font-bold text-white">
              <Camera className="h-3 w-3 text-emerald-400" /> Foto real antes de enviar
            </span>
          </div>
        </div>
        <div className="space-y-2.5 sm:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-xs font-extrabold text-slate-900">+180 entregas en Huancayo</span>
            </div>
            <p className="mt-1.5 text-xs italic text-slate-600">
              &quot;Pedí a las 10 am en El Tambo y a la 1 pm ya tenía mi pedido en casa con foto confirmada.&quot; — María C.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-bold text-emerald-900">
            <MapPin className="h-4 w-4 shrink-0 text-[#16A34A]" />
            <span>Tienda física verificada y stock real para entrega inmediata</span>
          </div>
        </div>
      </div>
    );
  }

  // Block 5: Single CTA wa.link
  return (
    <div className="grid items-center gap-4 bg-gradient-to-br from-emerald-50/60 to-white p-4 sm:grid-cols-12 sm:p-5">
      <div className="space-y-3 sm:col-span-8">
        <div className="rounded-xl border border-emerald-200 bg-[#E7F8EE] p-3">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
            Mensaje prellenado automático (wa.link)
          </div>
          <div className="mt-1 rounded-lg bg-white p-2.5 text-xs font-medium text-slate-800 shadow-sm">
            &quot;¡Hola! Vi tu página y quiero pedir mi Pack con delivery hoy en Huancayo.&quot;
          </div>
        </div>
        <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-emerald-600/20 sm:text-sm">
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span>Pedir por WhatsApp Ahora (https://wa.link/rr48uj)</span>
        </div>
      </div>
      <div className="sm:col-span-4">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          <img
            src="/images/ramo-rosas-huancayo.jpg"
            alt="Producto listo para pedir por WhatsApp"
            className="h-40 w-full rounded-lg object-contain bg-slate-50"
          />
        </div>
      </div>
    </div>
  );
}

export default function AnatomyTab({ stageMode }) {
  const [openId, setOpenId] = useState(1);

  const toggleBlock = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
              <Layers className="h-3.5 w-3.5" />
              Arquitectura de Conversión
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight text-slate-900 ${
                stageMode ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              Anatomía de una Página que Vende (Los 5 Bloques)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Toca cada bloque para ver cómo se ve visualmente en pantalla, el texto real aplicado y el error que debes evitar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpenId(openId ? null : 1)}
            className="self-start rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 sm:self-center"
          >
            {openId ? 'Contraer todo' : 'Abrir Bloque 1'}
          </button>
        </div>
      </div>

      {/* Interactive Vertical Diagram of the 5 Blocks */}
      <div className="relative mx-auto max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-7 top-8 hidden w-0.5 bg-gradient-to-b from-indigo-500 via-indigo-300 to-emerald-500 sm:block"
        />

        <div className="space-y-4">
          {ANATOMY_BLOCKS.map((block, index) => {
            const isOpen = openId === block.id;
            const isLast = index === ANATOMY_BLOCKS.length - 1;

            return (
              <div key={block.id} className="relative sm:pl-16">
                <div
                  className={`hidden sm:flex absolute left-2 top-5 h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-extrabold transition-colors ${
                    isOpen
                      ? isLast
                        ? 'border-[#16A34A] bg-[#16A34A] text-white shadow-md shadow-emerald-500/25'
                        : 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {block.id}
                </div>

                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? isLast
                        ? 'border-emerald-300 shadow-md shadow-emerald-500/10'
                        : 'border-indigo-300 shadow-md shadow-indigo-500/10'
                      : 'border-slate-200 shadow-sm hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleBlock(block.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold sm:hidden ${
                          isLast
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-indigo-100 text-[#4F46E5]'
                        }`}
                      >
                        {block.id}
                      </span>
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                          {block.badge}
                        </span>
                        <h3
                          className={`mt-0.5 font-extrabold text-slate-900 ${
                            stageMode ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                          }`}
                        >
                          {block.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                          {block.subtitle}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 bg-indigo-50 text-[#4F46E5]' : ''
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5">
                      <p className="text-sm leading-relaxed text-slate-700">
                        {block.summary}
                      </p>

                      {/* Clear Visual UI Preview of the Block */}
                      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700">
                          <Eye className="h-3.5 w-3.5 text-[#4F46E5]" />
                          <span>{block.exampleVisualLabel}</span>
                        </div>
                        <BlockVisualPreview blockId={block.id} />
                      </div>

                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                            Ejemplo real aplicado
                          </div>
                          <p className="mt-2 text-sm font-medium leading-relaxed text-slate-800">
                            {block.example}
                          </p>
                        </div>

                        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-800">
                            <XCircle className="h-4 w-4 text-rose-600" />
                            Qué error evitar
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-slate-700">
                            {block.avoid}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary */}
      <div className="mx-auto flex max-w-4xl items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
        <Sparkles className="h-5 w-5 shrink-0 text-[#16A34A]" />
        <p className="text-sm font-medium text-slate-800">
          En la siguiente pestaña (<strong className="font-bold">Guía en Vivo + Prompts</strong>) tienes los pasos exactos para construir estos 5 bloques con IA en minutos.
        </p>
      </div>
    </section>
  );
}
