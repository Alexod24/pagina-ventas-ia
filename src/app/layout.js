import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

export const metadata = {
  title: '¿No vendes por internet? Crea tu página de ventas con IA | Alesander Ordoñez',
  description:
    'Presentación interactiva en vivo y guía de bolsillo: Laboratorio Eye-Tracking, Anatomía de los 5 Bloques y Prompts listos para vender con IA.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="bg-[#F8FAFC] font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
