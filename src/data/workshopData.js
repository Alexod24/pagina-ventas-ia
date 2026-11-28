export const CONVENTIONAL_PRODUCTS = [
  { name: 'Thermo T3', tag: 'Control de peso', desc: 'Té termogénico con L-Carnitina y tamarindo malabar.' },
  { name: 'NoCarb-T', tag: 'Carbohidratos', desc: 'Fibra soluble de achicoria y extracto de yacón.' },
  { name: 'Prunex 1', tag: 'Tránsito intestinal', desc: 'Mix de fibras con extracto de guindón y kelpo.' },
  { name: 'Flora Liv', tag: 'Gastritis / Flora', desc: 'Cultivos probióticos 10 mil millones + pulpa de granadilla.' },
  { name: 'Vita Xtra T+', tag: 'Energizante', desc: 'Extracto de guayusa, té verde y acai berry.' },
  { name: 'Pre Sport Sandía', tag: 'Pre-entreno', desc: 'Sales rehidratantes, creatina y sandía natural.' },
  { name: 'BioPro+ Tect', tag: 'Inmunidad', desc: 'Proteína aislada de suero con calostro bovino.' },
  { name: 'Youth Elixir', tag: 'Antiedad', desc: 'Aminoácidos y resveratrol para vitalidad celular.' },
  { name: 'Golden FLX', tag: 'Articulaciones', desc: 'Cúrcuma orgánica, jengibre y cardamomo.' },
  { name: 'Alpha Balance', tag: 'Acné / Detox', desc: 'Espirulina, chlorella, alfalfa y manzana verde.' },
  { name: 'Berry Balance', tag: 'Vías urinarias', desc: 'Concentrado de arándanos, camu camu y piña.' },
  { name: 'Vera+', tag: 'Sistema respiratorio', desc: 'Aloe vera, extracto de hoja de olivo y vitamina C.' },
];

export const OBJECTIVE_PACKS = [
  {
    id: 'quema-grasa',
    number: '01',
    objective: 'Quema Grasa y Control de Medidas',
    pain: '¿Sientes que la ropa te aprieta y nada te baja la grasa abdominal?',
    combo: 'Thermo T3 + NoCarb-T',
    benefit: 'Acelera tu metabolismo después de almorzar y reduce la absorción de azúcares.',
    badge: 'Más pedido en Huancayo',
    accent: 'from-orange-500 to-rose-500',
    pillBg: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    id: 'limpieza-digestiva',
    number: '02',
    objective: 'Limpieza Digestiva Sin Pesadez',
    pain: '¿Vientre inflamado, estreñimiento o ardor después de comer?',
    combo: 'Prunex 1 + Flora Liv',
    benefit: 'Desintoxica tu colon suavemente en 8 horas y regenera tu flora intestinal.',
    badge: 'Alivio desde el día 1',
    accent: 'from-emerald-500 to-teal-600',
    pillBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'energia-deportiva',
    number: '03',
    objective: 'Energía Deportiva y Rendimiento',
    pain: '¿Te cansas a mitad del día o te falta fuerza en el gimnasio?',
    combo: 'Pre Sport Sandía + Vita Xtra T+',
    benefit: 'Hidratación real y energía limpia hasta por 6 horas sin taquicardia ni azúcar.',
    badge: 'Ideal altura Huancayo',
    accent: 'from-indigo-500 to-violet-600',
    pillBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

export const ANATOMY_BLOCKS = [
  {
    id: 1,
    title: 'Promesa Clara / Gancho Reptiliano',
    subtitle: 'Ataca un dolor específico en menos de 3 segundos',
    badge: 'Bloque 01 · Arriba del pliegue',
    summary:
      'El visitante decide en 3 segundos si se queda o cierra tu página. No empieces con "Bienvenidos a mi tienda" ni con tu logo gigante.',
    example:
      '"Transforma tu energía, digestión y peso de forma 100% natural, sin químicos ni rebote — con entrega hoy mismo en Huancayo."',
    avoid:
      'Evita títulos genéricos como "Distribuidor Autorizado FuXion" o "Productos Naturales de Calidad". Eso no resuelve ningún dolor inmediato.',
    exampleImage: '/images/pre-sport-studio.jpg',
    exampleImageAlt: 'Ejemplo visual del Bloque 1: foto limpia de producto + promesa directa arriba del pliegue',
    exampleVisualLabel: 'Así se ve en pantalla: Foto limpia + Titular de 3 segundos sin menú distractivo',
  },
  {
    id: 2,
    title: 'Problema y Mecanismo de Solución',
    subtitle: 'Por qué lo tradicional falla y cómo ayudas',
    badge: 'Bloque 02 · Conexión emocional',
    summary:
      'Nombra la frustración que tu cliente ya probó (dietas extremas, pastillas con rebote, cafés que dan gastritis) y presenta tu mecanismo natural.',
    example:
      '"¿Cansado de gastar en pastillas que solo te dan ansiedad o rebote? Nuestras bebidas nutracéuticas trabajan con extractos amazónicos y fibra real para atacar la raíz del problema."',
    avoid:
      'Evita copiar fichas técnicas llenas de químicos o palabras médicas difíciles que generan desconfianza y "parálisis por análisis".',
    exampleImage: '/images/servicio-bienestar.jpg',
    exampleImageAlt: 'Ejemplo visual del Bloque 2: especialista mostrando solución natural y cercana',
    exampleVisualLabel: 'Así se ve en pantalla: Rostro humano + explicación simple sin tecnicismos',
  },
  {
    id: 3,
    title: 'Catálogo por Objetivos / Oferta Irresistible',
    subtitle: 'Combos claros con urgencia y delivery',
    badge: 'Bloque 03 · Decisión simple',
    summary:
      'Un cliente confundido nunca compra. En lugar de mostrar 25 cajas sueltas, agrupa en 3 objetivos claros con un combo recomendado y beneficio inmediato.',
    example:
      '"Elige tu objetivo hoy: Pack Quema Grasa (Thermo T3 + NoCarb-T) | Pack Digestivo (Prunex 1 + Flora Liv) | Pack Energía (Pre Sport + Vita Xtra). Delivery gratis en Huancayo centro hoy."',
    avoid:
      'Evita listas interminables de 12+ productos mezclados (acné, gastritis, articulaciones, peso) en la misma pantalla sin guía.',
    exampleImage: '/images/packs-objetivos.jpg',
    exampleImageAlt: 'Ejemplo visual del Bloque 3: 3 packs organizados por objetivo del cliente',
    exampleVisualLabel: 'Así se ve en pantalla: Máximo 3 opciones claras por objetivo del cliente',
  },
  {
    id: 4,
    title: 'Prueba Social Real',
    subtitle: 'Testimonios locales y stock real',
    badge: 'Bloque 04 · Confianza inmediata',
    summary:
      'En internet la gente desconfía. Muestra personas reales de tu ciudad, capturas reales de WhatsApp y foto de tu stock disponible para entrega inmediata.',
    example:
      '"Más de 180 clientes en El Tambo, Chilca y Huancayo ya recibieron su pack esta semana. Stock físico listo para entrega contraentrega."',
    avoid:
      'Evita fotos falsas de banco de imágenes con modelos extranjeros o testimonios inventados sin contexto local.',
    exampleImage: '/images/tulipanes-amarillos.jpg',
    exampleImageAlt: 'Ejemplo visual del Bloque 4: foto real del producto terminado antes de la entrega',
    exampleVisualLabel: 'Así se ve en pantalla: Foto real del pedido listo para entregar en Huancayo',
  },
  {
    id: 5,
    title: 'Llamado a la Acción Único (Botón wa.link)',
    subtitle: 'Cero fricción hacia WhatsApp',
    badge: 'Bloque 05 · Cierre de venta',
    summary:
      'Elimina formularios largos y menús con 8 enlaces. Un solo botón gigante, de color contrastante (Verde WhatsApp), con un mensaje prellenado.',
    example:
      '"Quiero mi Pack con Delivery Gratis en Huancayo →" (abre WhatsApp con: "Hola, vengo de la página y quiero asesoría para el Pack...")',
    avoid:
      'Evita poner números de teléfono pequeños en texto plano que obligan a copiar y pegar manualmente, o botones que digan solo "Enviar".',
    exampleImage: '/images/ramo-rosas-huancayo.jpg',
    exampleImageAlt: 'Ejemplo visual del Bloque 5: producto estrella junto al botón directo de WhatsApp',
    exampleVisualLabel: 'Así se ve en pantalla: Producto deseado + 1 solo botón gigante de WhatsApp',
  },
];

export const FREE_TOOLS = [
  {
    name: 'Gemini IA',
    role: 'Redactor Publicitario IA',
    url: 'https://gemini.google.com',
    domain: 'gemini.google.com',
    desc: 'Crea titulares, ganchos y textos persuasivos listos para vender.',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    name: 'PhotoRoom',
    role: 'Estudio Fotográfico IA',
    url: 'https://www.photoroom.com',
    domain: 'photoroom.com',
    desc: 'Borra el fondo de tus fotos y genera escenarios de estudio.',
    color: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    name: 'Gamma App',
    role: 'Diseñador y Constructor Web IA',
    url: 'https://gamma.app',
    domain: 'gamma.app',
    desc: 'Convierte tu texto en una página web moderna en 60 segundos.',
    color: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    name: 'Crear wa.link',
    role: 'Generador de Botón de WhatsApp',
    url: 'https://crear.wa.link',
    domain: 'crear.wa.link',
    desc: 'Crea tu enlace directo con mensaje automático personalizado.',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

export const WORKSHOP_PROMPTS = [
  {
    id: 1,
    step: 'Paso 1: Inspírate en Pinterest y copia solo el diseño',
    tool: 'Pinterest (pinterest.com)',
    previewTitle: 'Elige la estética que te gusta (sin importar qué producto vende)',
    previewCaption:
      'No importa si la imagen de Pinterest vende zapatillas, relojes o cosméticos: solo queremos copiar su diseño y orden visual. Búscala, tómale captura o copia la imagen.',
    checklist: [
      'Entra a pinterest.com y busca: "landing page product UI" o "single product sales page".',
      'Elige un diseño limpio de 1 columna (sin menús de 10 enlaces).',
      'Haz clic derecho → "Copiar imagen" o tómale captura desde tu celular.',
    ],
    externalAction: {
      label: 'Buscar diseños en Pinterest →',
      url: 'https://www.pinterest.com/search/pins/?q=landing%20page%20product%20UI',
    },
    imagePath: '/images/referencia-ecommerce.jpg',
    imageAlt: 'Ejemplo de diseño limpio encontrado en Pinterest',
    prompt: null,
  },
  {
    id: 2,
    step: 'Paso 2: Prepara las fotos reales de TU producto con IA',
    tool: 'PhotoRoom / Gemini IA',
    previewTitle: 'Ten listas tus propias fotos limpias antes de hablar con Gemini',
    previewCaption:
      'Como no venderemos el producto de Pinterest, mejora la foto de tu producto real para que luzca de estudio.',
    checklist: [
      'Toma una foto nítida de tu producto con buena luz.',
      'Entra a photoroom.com o gemini.google.com y sube tu foto.',
      'Usa este prompt para dejarla con fondo limpio de estudio:',
    ],
    externalAction: {
      label: 'Abrir PhotoRoom →',
      url: 'https://www.photoroom.com',
    },
    imagePath: '/images/pre-sport-studio.jpg',
    imageAlt: 'Foto de producto mejorada en estudio',
    prompt: `Actúa como fotógrafo comercial de e-commerce. Toma la foto de mi producto [NOMBRE DEL PRODUCTO], elimina el fondo casero y colócalo sobre un podio minimalista claro (#F8FAFC) con iluminación natural de estudio, sombra suave y detalles frescos alrededor. Alta nitidez en la etiqueta, listo para mi página de ventas.`,
  },
  {
    id: 3,
    step: 'Paso 3: Crea tu mensaje automático y tu wa.link personalizado',
    tool: 'Gemini IA → crear.wa.link',
    previewTitle: 'Ten a la mano tu enlace CTA (ej. https://wa.link/rr48uj)',
    previewCaption:
      'Gemini te pedirá este enlace en la Fase 2 del siguiente paso. Créalo primero en crear.wa.link para tenerlo listo para pegar.',
    checklist: [
      'Usa el prompt de abajo en Gemini para redactar tu mensaje automático de cierre.',
      'Entra a crear.wa.link, pon tu número (+51) y pega ese mensaje.',
      'Copia tu enlace corto generado (ejemplo real: https://wa.link/rr48uj).',
    ],
    externalAction: {
      label: 'Crear mi enlace en crear.wa.link →',
      url: 'https://crear.wa.link',
    },
    imagePath: null,
    previewBox: {
      whatsappBubble:
        '¡Hola! Vi tu página y quiero pedir información con delivery hoy. (Ejemplo: https://wa.link/rr48uj)',
    },
    prompt: `Redacta 3 mensajes automáticos cortos y naturales para poner en crear.wa.link cuando un cliente toque el botón de WhatsApp en mi página de ventas de [TU PRODUCTO O SERVICIO]. Máximo 2 líneas por mensaje, tono humano y preguntando por disponibilidad en [TU CIUDAD, ej: Huancayo].`,
  },
  {
    id: 4,
    step: 'Paso 4: Pasa la imagen a Gemini con este Prompt por Fases',
    tool: 'Gemini IA · Entrevista Guiada',
    previewTitle: 'Gemini extrae el diseño y te pide tus datos paso a paso',
    previewCaption:
      'En lugar de que Gemini invente un producto, este prompt lo obliga a trabajar en 3 FASES: 1) Analiza el diseño de Pinterest, 2) Te pide tu wa.link, 3) Te pide tus productos, precios y fotos para recién generar el prompt de Gamma.',
    checklist: [
      'Abre gemini.google.com, toca "+" y sube la imagen que copiaste de Pinterest (Paso 1).',
      'Copia y pega este Prompt por Fases junto con la imagen y envíalo.',
      'No escribas nada más todavía: deja que Gemini te responda iniciando la Fase 1.',
    ],
    externalAction: {
      label: 'Abrir Gemini IA →',
      url: 'https://gemini.google.com',
    },
    imagePath: null,
    prompt: `Actúa como Arquitecto UI/UX y Copywriter Senior especialista en páginas de ventas de alta conversión.

Te adjunto una imagen de referencia que saqué de Pinterest. OJO: NO quiero vender el producto que aparece en la imagen; solo quiero replicar su diseño visual, paleta de colores, estilo y orden de secciones para MI propio negocio.

NO generes el prompt final todavía. Trabajaremos obligatoriamente en estas 3 FASES, esperando mi respuesta en cada una:

🔹 FASE 1 (Solo análisis del diseño):
Analiza la imagen de Pinterest y dime brevemente qué colores, estilo visual y estructura de secciones vas a replicar (eliminando menús distractivos). Al terminar, DETENTE y pídeme mi enlace personalizado de WhatsApp (wa.link) para usarlo en todos los botones Call To Action.

🔹 FASE 2 (Link de WhatsApp / CTA):
Cuando te envíe mi enlace wa.link, confírmalo y DETENTE para pedirme la información real de lo que estoy vendiendo: nombre de mi negocio, productos o servicios, precios, ofertas/delivery y fotos o detalles clave.

🔹 FASE 3 (Prompt Final para Gamma App):
Recién cuando tengas mis datos completos (Diseño de Pinterest + mi wa.link + mis productos y precios), créame un PROMPT FINAL completo, descriptivo sección por sección (SIN código HTML, CSS, React ni JS), listo para copiar y pegar en Gamma App (formato "Página Web"), destacando siempre los botones Call To Action hacia mi enlace de WhatsApp.

¿Entendido? Comienza ahora mismo con la FASE 1 analizando la imagen que te adjunté.`,
  },
  {
    id: 5,
    step: 'Paso 5: Responde las 2 preguntas de Gemini (tu wa.link + tus precios)',
    tool: 'Chat interactivo con Gemini',
    previewTitle: 'Así debes responderle en el chat para que arme el prompt perfecto',
    previewCaption:
      'Cuando Gemini se detenga a preguntarte, respóndele en dos mensajes simples usando estas plantillas:',
    checklist: [
      'Cuando Gemini te pida el CTA (fin de Fase 1), respóndele: "Mi enlace de WhatsApp para todos los botones es: https://wa.link/rr48uj" (usa tu propio enlace).',
      'Cuando Gemini te pida tus productos y precios (fin de Fase 2), envíale tu lista real (puedes usar la plantilla de abajo como guía).',
      'Gemini te entregará el Prompt Final completo listo para Gamma.',
    ],
    imagePath: null,
    prompt: `Aquí tienes la información de lo que realmente vendo para la FASE 2:
- Nombre de mi marca: [Ej: FuXion Huancayo / Tu Marca]
- Qué vendo y precios:
  1) [Pack / Producto 1] — [Precio S/ ...] — [Beneficio principal en 1 línea]
  2) [Pack / Producto 2] — [Precio S/ ...] — [Beneficio principal en 1 línea]
  3) [Pack / Producto 3] — [Precio S/ ...] — [Beneficio principal en 1 línea]
- Ciudad y entrega: [Ej: Delivery gratis hoy en Huancayo, pago contraentrega o Yape]
- Enlace CTA obligatorio en todos los botones: https://wa.link/rr48uj

Ahora sí, pásame el PROMPT FINAL para pegarlo en Gamma App.`,
  },
  {
    id: 6,
    step: 'Paso 6: Pega el Prompt Final en Gamma App y ¡Publica!',
    tool: 'Gamma App (gamma.app)',
    previewTitle: 'De texto a página web publicada en 60 segundos',
    previewCaption:
      'Copia el prompt final que te entregó Gemini en la Fase 3 y llévalo a Gamma App siguiendo estos pasos:',
    checklist: [
      'Entra a gamma.app → "Crear nuevo (Create new)" → "Generar (Generate)".',
      'Elige formato "Página web (Webpage)" — NO presentación.',
      'Pega el Prompt Final que generó Gemini en el Paso 5 y pulsa "Generar".',
      'Reemplaza las imágenes por tus fotos reales (Paso 2), verifica que los botones abran tu wa.link y toca "Publicar".',
    ],
    externalAction: {
      label: 'Abrir Gamma App →',
      url: 'https://gamma.app',
    },
    imagePath: '/images/packs-objetivos.jpg',
    imageAlt: 'Resultado de página de ventas organizada por objetivos',
    prompt: null,
  },
  {
    id: 7,
    step: 'Paso 7 (Opcional): Crea un Cuaderno en Gemini (tu base de ventas)',
    tool: 'Gemini · Cuadernos (Notebook)',
    previewTitle: '¿Cómo funcionan los Cuadernos en Gemini y por qué usarlos?',
    previewCaption:
      'Un Cuaderno es un espacio de trabajo aislado donde subes tus propias fuentes (catálogo PDF, lista de precios o fichas técnicas). Lo bueno: Gemini responde ÚNICAMENTE con tu información real (cero alucinaciones ni precios inventados) y te permite sacar textos de venta o respuestas para WhatsApp al instante.',
    checklist: [
      'Entra a notebook.google.com (o sección Cuadernos en Gemini) y crea un cuaderno nuevo.',
      'En "Fuentes", sube tu catálogo PDF, lista de precios y preguntas frecuentes.',
      'Usa el chat del Cuaderno para pedirle respuestas exactas basadas solo en tus archivos.',
    ],
    externalAction: {
      label: 'Abrir Cuadernos en Gemini →',
      url: 'https://notebook.google.com',
    },
    imagePath: null,
    prompt: `Basándote ÚNICAMENTE en las fuentes que subí a este Cuaderno:
1. Redacta 3 respuestas rápidas y amables para responder objeciones por WhatsApp (precio, envío o modo de uso).
2. Extrae los 3 beneficios más claros de mi producto estrella sin tecnicismos.
3. Si algún dato no está en mis archivos, indícamelo sin inventarlo.`,
  },
];
