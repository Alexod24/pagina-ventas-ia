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
    step: 'Paso 1: Busca un diseño ganador en Pinterest y cópialo',
    tool: 'Pinterest (pinterest.com)',
    previewTitle: 'Cómo elegir una buena referencia (sin caer en el error del catálogo)',
    previewCaption:
      'No empieces desde cero. Busca en Pinterest una página limpia que ya funcione visualmente y guárdala en tu celular o laptop.',
    checklist: [
      'Abre pinterest.com e inicia sesión (o usa el botón de abajo).',
      'Busca exactamente: "landing page product UI" o "single product sales page".',
      'Elige un diseño limpio de 1 columna (evita páginas con menús de 10 enlaces o 20 productos mezclados).',
      'Haz clic derecho → "Copiar imagen" o tómale una captura de pantalla desde tu celular.',
    ],
    externalAction: {
      label: 'Abrir búsqueda en Pinterest →',
      url: 'https://www.pinterest.com/search/pins/?q=landing%20page%20product%20UI',
    },
    imagePath: '/images/referencia-ecommerce.jpg',
    imageAlt: 'Ejemplo de diseño limpio de página de ventas encontrado en Pinterest',
    prompt: null,
  },
  {
    id: 2,
    step: 'Paso 2: Mejora la foto de tu producto con IA (sin fondo casero)',
    tool: 'PhotoRoom / Gemini IA',
    previewTitle: 'Convierte una foto tomada con celular en foto de estudio',
    previewCaption:
      'Una página bonita con fotos oscuras o tomadas sobre la mesa de la cocina pierde confianza. Sube tu foto a PhotoRoom o Gemini y usa este prompt:',
    checklist: [
      'Toma una foto nítida de tu producto con buena luz cerca de una ventana.',
      'Entra a photoroom.com (o gemini.google.com) y sube tu foto.',
      'Copia y pega el prompt de abajo para generar un fondo de estudio profesional.',
      'Descarga la imagen mejorada para usarla luego en tu página de Gamma.',
    ],
    externalAction: {
      label: 'Abrir PhotoRoom →',
      url: 'https://www.photoroom.com',
    },
    imagePath: '/images/pre-sport-studio.jpg',
    imageAlt: 'Referencia visual de foto de producto mejorada en estudio IA',
    prompt: `Actúa como fotógrafo comercial de e-commerce. Toma la foto de mi producto [NOMBRE DEL PRODUCTO], elimina el fondo casero y colócalo sobre un podio minimalista claro (#F8FAFC) con iluminación natural de estudio, sombra suave y detalles frescos alrededor. Alta nitidez en la etiqueta, listo para usar como imagen principal en mi página de ventas.`,
  },
  {
    id: 3,
    step: 'Paso 3: Redacta con Gemini tu mensaje automático de WhatsApp',
    tool: 'Gemini IA (gemini.google.com)',
    previewTitle: 'Prepara el texto que llegará a tu WhatsApp cuando hagan clic',
    previewCaption:
      'Antes de armar la web, define qué mensaje te escribirá el cliente al tocar el botón para que cierres la venta en 2 mensajes.',
    checklist: [
      'Abre gemini.google.com en una pestaña nueva.',
      'Copia el prompt de abajo, reemplaza los corchetes [ ] con tu producto y ciudad.',
      'Elige la mejor de las 3 opciones que te dé Gemini y cópiala.',
    ],
    imagePath: null,
    previewBox: {
      whatsappBubble:
        '¡Hola! Vi tu página y quiero pedir el Pack con entrega hoy en Huancayo. ¿Tienen stock disponible?',
    },
    prompt: `Redacta 3 mensajes automáticos cortos y naturales para poner en crear.wa.link cuando un cliente toque el botón de WhatsApp en mi página de ventas de [TU PRODUCTO O SERVICIO].

Requisitos:
- Debe sonar humano, directo y fácil de responder en 10 segundos.
- Debe indicar qué producto o pack desea comprar y preguntar por disponibilidad o delivery hoy en [TU CIUDAD, ej: Huancayo].
- Máximo 2 líneas por mensaje.`,
  },
  {
    id: 4,
    step: 'Paso 4: Genera tu enlace personalizado en crear.wa.link',
    tool: 'crear.wa.link',
    previewTitle: 'Ejemplo real personalizado: https://wa.link/rr48uj',
    previewCaption:
      'Convierte tu número + el mensaje del Paso 3 en un enlace corto listo para pegar dentro de los botones de tu página.',
    checklist: [
      'Entra a crear.wa.link desde tu navegador.',
      'Selecciona el código de país (+51 Perú) y escribe tu número de WhatsApp.',
      'Pega el mensaje automático que elegiste en el Paso 3.',
      'Toca "Generar mi wa.link" y copia tu enlace (ejemplo real: https://wa.link/rr48uj).',
    ],
    externalAction: {
      label: 'Ir a crear.wa.link →',
      url: 'https://crear.wa.link',
    },
    imagePath: null,
    prompt: null,
  },
  {
    id: 5,
    step: 'Paso 5: Sube la imagen de Pinterest a Gemini para crear tu Prompt Web',
    tool: 'Gemini IA (Visión)',
    previewTitle: 'El puente clave: de imagen de Pinterest a instrucciones para Gamma',
    previewCaption:
      'Gemini leerá el diseño de Pinterest y redactará el prompt exacto para Gamma App, destacando todos los Call To Action hacia tu wa.link.',
    checklist: [
      'En gemini.google.com, toca el ícono "+" o de imagen y sube la captura de Pinterest (Paso 1).',
      'Copia el prompt de abajo y reemplaza https://wa.link/rr48uj por tu propio enlace del Paso 4.',
      'Envía el mensaje y copia la respuesta completa que te entregue Gemini.',
    ],
    externalAction: {
      label: 'Abrir Gemini IA →',
      url: 'https://gemini.google.com',
    },
    imagePath: null,
    prompt: `Actúa como Diseñador UI/UX y Copywriter Senior especialista en páginas de ventas de alta conversión.

Te adjunto una imagen de referencia que elegí en Pinterest. Analiza su diseño, paleta de colores, tipografía y orden de secciones, y créame un PROMPT DETALLADO listo para pegar en Gamma App (en formato "Página Web") para construir una página web visualmente igual a esta imagen, pero adaptada a mi negocio de: [ESCRIBE AQUÍ TU PRODUCTO O SERVICIO, ej: Packs FuXion / Florería en Huancayo].

REGLAS OBLIGATORIAS:
1. NO me entregues código HTML, CSS, React ni JavaScript; dame el prompt descriptivo sección por sección para Gamma App.
2. Replica la estética y estructura visual de la imagen de Pinterest, pero elimina menús distractivos arriba.
3. Destaca en TODO momento los Call To Action (botones grandes y llamativos de compra/pedido) para derivar al cliente directo a WhatsApp usando exactamente este enlace personalizado: https://wa.link/rr48uj
4. Incluye un titular gancho en los primeros 3 segundos, beneficios claros por objetivo, prueba social local y un cierre único hacia https://wa.link/rr48uj.`,
  },
  {
    id: 6,
    step: 'Paso 6: Pega el prompt en Gamma App y genera tu página',
    tool: 'Gamma App (gamma.app)',
    previewTitle: 'Convierte el texto de Gemini en una página web real en 60 segundos',
    previewCaption:
      'Gamma App diseñará las secciones automáticamente. Si prefieres probar ahora mismo sin pasar por Pinterest, usa el prompt respaldo de abajo:',
    checklist: [
      'Entra a gamma.app e inicia sesión con tu cuenta de Google.',
      'Haz clic en "Crear nuevo (Create new)" → "Generar (Generate)".',
      'IMPORTANTE: Elige formato "Página web (Webpage)" — NO elijas Presentación.',
      'Pega el prompt que te dio Gemini en el Paso 5 (o el prompt respaldo de abajo) y pulsa "Generar".',
    ],
    externalAction: {
      label: 'Abrir Gamma App →',
      url: 'https://gamma.app',
    },
    imagePath: '/images/packs-objetivos.jpg',
    imageAlt: 'Referencia de página de ventas generada por objetivos',
    prompt: `Crea una Página Web (Landing Page de ventas) moderna, limpia y de alta conversión para [NOMBRE DE TU MARCA], replicando una estética limpia de fondo blanco (#FFFFFF), bloques de alto contraste en verde oscuro (#102318) y crema suave (#FDF4EE), con botones principales llamativos hacia WhatsApp.

Estructura obligatoria:
1. Barra superior: "ENVÍO GRATIS hoy en Huancayo · Atención inmediata por WhatsApp".
2. Hero Banner principal: Titular gancho directo al dolor del cliente en 3 segundos, 3 insignias de confianza y botón gigante "PEDIR AHORA POR WHATSAPP →" enlazado a https://wa.link/rr48uj.
3. Sección de 3 Objetivos o Packs claros con foto, beneficio principal y botón "QUIERO ESTE PACK →" hacia https://wa.link/rr48uj.
4. Bloque de Oferta del Día con urgencia real ("¡Solo pocos packs disponibles hoy!") y testimonios reales locales.
5. Cierre único con botón gigante de WhatsApp enlazado a https://wa.link/rr48uj.`,
  },
  {
    id: 7,
    step: 'Paso 7: Reemplaza fotos, verifica tu wa.link y ¡Publica!',
    tool: 'Revisión Final y Lanzamiento',
    previewTitle: 'Checklist de 60 segundos antes de compartir tu enlace',
    previewCaption:
      'Asegúrate de que tu página no tenga textos genéricos y que el botón de WhatsApp funcione desde cualquier celular.',
    checklist: [
      'Sube tus fotos reales mejoradas (del Paso 2) reemplazando las imágenes de ejemplo en Gamma.',
      'Haz clic en los botones de Call To Action y verifica que todos abran tu enlace (ej. https://wa.link/rr48uj).',
      'Activa la vista móvil en Gamma para comprobar que el titular y el botón se lean sin hacer zoom.',
      'Haz clic en "Publicar / Compartir", copia la URL de tu página y ponla en tu bio de TikTok, Instagram y WhatsApp Business.',
    ],
    imagePath: null,
    prompt: null,
  },
  {
    id: 8,
    step: 'Paso 8 (Opcional): Crea un Cuaderno en Gemini (tu base de ventas)',
    tool: 'Gemini · Cuadernos (Notebook)',
    previewTitle: '¿Cómo funcionan los Cuadernos en Gemini y por qué son tan útiles?',
    previewCaption:
      'Un Cuaderno es un espacio de trabajo aislado donde subes tus propias fuentes (catálogo PDF, lista de precios, fichas técnicas o enlaces). Lo bueno: Gemini responde ÚNICAMENTE con tu información real (sin inventar precios ni beneficios), organiza tu negocio en un solo lugar y te permite generar textos de venta, respuestas para WhatsApp o guías al instante.',
    checklist: [
      'Entra a gemini.google.com (o notebook.google.com) y abre la sección "Cuadernos" / Crear nuevo cuaderno.',
      'En "Fuentes", sube el PDF de tu catálogo, tu lista de precios en Huancayo y las objeciones frecuentes de tus clientes.',
      'Usa el chat del Cuaderno para pedirle respuestas exactas basadas SOLO en tus archivos (cero alucinaciones).',
      'Guarda tus mejores respuestas como Notas o úsalas directamente en Gemini para actualizar tu página de ventas.',
    ],
    externalAction: {
      label: 'Abrir Cuadernos en Gemini →',
      url: 'https://notebook.google.com',
    },
    imagePath: null,
    prompt: `Basándote ÚNICAMENTE en las fuentes que subí a este Cuaderno (catálogo, precios y fichas de producto):

1. Redacta 3 respuestas rápidas y amables para responder objeciones por WhatsApp (ej: precio, envío o cómo se toma).
2. Extrae los 3 beneficios más claros de mi producto estrella sin usar palabras técnicas complicadas.
3. Si algún dato no está en mis archivos, indícamelo en lugar de inventarlo.`,
  },
];
