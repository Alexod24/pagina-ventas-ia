'use client';

import { useState } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  Smartphone,
  Sparkles,
  MessageCircle,
  Image as ImageIcon,
  ChevronDown,
} from 'lucide-react';
import { FREE_TOOLS, WORKSHOP_PROMPTS } from '../data/workshopData';

function TimelinePromptStep({ item, isOpen, onToggle, isLast, stageMode }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = item.prompt;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div className="relative sm:pl-16">
      {/* Step Circle on Desktop */}
      <div
        className={`hidden sm:flex absolute left-2 top-5 h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-extrabold transition-colors ${
          isOpen
            ? isLast
              ? 'border-[#16A34A] bg-[#16A34A] text-white shadow-md shadow-emerald-500/25'
              : 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25'
            : 'border-slate-300 bg-white text-slate-700'
        }`}
      >
        {item.id}
      </div>

      {/* Linear Step Card */}
      <article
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
          onClick={onToggle}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold sm:hidden ${
                isLast ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-[#4F46E5]'
              }`}
            >
              {item.id}
            </span>
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                <Sparkles className="h-3 w-3" />
                {item.tool}
              </span>
              <h3
                className={`mt-0.5 font-extrabold text-slate-900 ${
                  stageMode ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                }`}
              >
                {item.step}
              </h3>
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
          <div className="border-t border-slate-100">
            {/* Visual Preview / Reference Section */}
            <div className="border-b border-slate-100 bg-white p-4 sm:p-5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <ImageIcon className="h-3.5 w-3.5 text-[#4F46E5]" />
                {item.previewTitle}
              </div>
              <p className="mb-3 text-sm leading-relaxed text-slate-600">
                {item.previewCaption}
              </p>

              {item.checklist && (
                <ol className="mb-3 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800 sm:text-sm">
                  <li className="font-extrabold text-slate-900">Qué hacer en este paso:</li>
                  {item.checklist.map((st, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{st}</span>
                    </li>
                  ))}
                </ol>
              )}

              {item.externalAction && (
                <a
                  href={item.externalAction.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-[#4F46E5] transition hover:bg-indigo-100"
                >
                  <span>{item.externalAction.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {item.imagePath && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <img
                    src={item.imagePath}
                    alt={item.imageAlt}
                    className="h-56 w-full object-cover object-top sm:h-64"
                    loading="lazy"
                  />
                </div>
              )}

              {item.previewBox?.whatsappBubble && (
                <div className="rounded-xl border border-emerald-200 bg-[#E7F8EE] p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-emerald-800">
                    <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
                    Mensaje prellenado del cliente:
                  </div>
                  <div className="rounded-xl rounded-tl-none bg-white p-3 text-xs font-medium leading-relaxed text-slate-800 shadow-sm sm:text-sm">
                    {item.previewBox.whatsappBubble}
                  </div>
                </div>
              )}
            </div>

            {/* Highlighted Prompt Block + Big Copy Button (when step includes a prompt) */}
            {item.prompt && (
              <div className="bg-slate-50/60 p-4 sm:p-5">
                <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-100 sm:text-sm">
                  <pre className="whitespace-pre-wrap font-sans">{item.prompt}</pre>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-extrabold transition-all duration-200 active:scale-[0.99] ${
                    copied
                      ? 'bg-[#16A34A] text-white shadow-md shadow-emerald-600/25'
                      : 'bg-[#4F46E5] text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-700'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-5 w-5 shrink-0" />
                      <span>¡Prompt copiado al portapapeles!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" />
                      <span>Copiar Prompt</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </article>
    </div>
  );
}

export default function LiveGuideTab({ stageMode }) {
  const [openId, setOpenId] = useState(1);

  const toggleStep = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="space-y-6">
      {/* Header + Free Tools Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#16A34A]">
          <Smartphone className="h-3.5 w-3.5" />
          Modo Taller · Para seguir desde tu celular
        </div>
        <h2
          className={`mt-2 font-extrabold tracking-tight text-slate-900 ${
            stageMode ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          }`}
        >
          Guía en Vivo + Prompts Listos para Copiar
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Sigue los 7 pasos detallados en orden vertical (más 1 paso opcional con Cuadernos de Gemini): inspírate en Pinterest, mejora tu foto, crea tu wa.link, genera el prompt con Gemini y publícalo en Gamma App.
        </p>

        {/* Free Tools Bar (4 External Link Cards) */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FREE_TOOLS.map((tool) => (
            <a
              key={tool.domain}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold ${tool.color}`}
                  >
                    {tool.role}
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#4F46E5]" />
                </div>
                <div className="mt-2.5 text-base font-extrabold text-slate-900">
                  {tool.domain}
                </div>
                <p className="mt-1 text-xs leading-snug text-slate-600">
                  {tool.desc}
                </p>
              </div>
              <div className="mt-3 text-xs font-bold text-[#4F46E5] group-hover:underline">
                Abrir herramienta →
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Linear Vertical Timeline of the 4 Steps (matching AnatomyTab style) */}
      <div className="relative mx-auto max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-7 top-8 hidden w-0.5 bg-gradient-to-b from-indigo-500 via-indigo-300 to-emerald-500 sm:block"
        />

        <div className="space-y-4">
          {WORKSHOP_PROMPTS.map((item, index) => (
            <TimelinePromptStep
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggleStep(item.id)}
              isLast={index === WORKSHOP_PROMPTS.length - 1}
              stageMode={stageMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
