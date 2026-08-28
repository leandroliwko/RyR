/* ============================================================
   VOLTIX · Catálogo, marcas, reseñas y motor de IA (fichas)
   ============================================================ */

export interface Category {
  id: string;
  name: string;
  blurb: string;
}

export interface Brand {
  id: string;
  name: string;
  country: string;
}

export interface GalleryShot {
  id: number;
  label: string;
  crop: string; // clases tailwind para "recorte" de la foto
  filter?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  price: number;
  oldPrice?: number;
  stock: number;
  rating: number;
  reviews: number;
  image: string;
  shots: GalleryShot[];
  description: string[];
  features: string[];
  specs: [string, string][];
  tags: string[];
  aiGenerated: boolean;
  isNew?: boolean;
  featured?: boolean;
  publishedAt: number;
  remoteId?: number; // id en MySQL (sincronizado vía api/productos.php)
  synced?: boolean;
}

export interface Review {
  id: number;
  name: string;
  city: string;
  product: string;
  stars: number;
  text: string;
  hue: string;
  date: string;
}

/* ---------------- fotos generadas (pool) ---------------- */
export const IMG = {
  freidora: "https://image.qwenlm.ai/generated-images/41c65747-04ef-437c-9a9c-88c5ee03958c/_result.png",
  cafetera: "https://image.qwenlm.ai/generated-images/20a61d82-17e0-40b1-913d-42802956bb72/_result.png",
  licuadora: "https://image.qwenlm.ai/generated-images/fed07d6c-8693-4588-bf18-c419480d84bf/_result.png",
  robot: "https://image.qwenlm.ai/generated-images/3bca7fa9-c55d-4d5d-a667-6704f68b00a8/_result.png",
  tostadora: "https://image.qwenlm.ai/generated-images/4fb7f50d-ce9a-4c8f-9eed-b33e714dc28b/_result.png",
  batidora: "https://image.qwenlm.ai/generated-images/8a068f76-15ed-4617-a8b8-bf18e9c46473/_result.png",
  secador: "https://image.qwenlm.ai/generated-images/afdbbc2e-a55f-4520-af90-9a6517389a51/_result.png",
  ventilador: "https://image.qwenlm.ai/generated-images/f80eba9c-a07a-4c4b-bee3-e6b481e44bb7/_result.png",
};

/* ---------------- categorías y marcas ---------------- */
export const CATEGORIES: Category[] = [
  { id: "cocina", name: "Cocina", blurb: "Freidoras, licuadoras y más" },
  { id: "desayuno", name: "Desayuno", blurb: "Cafeteras y tostadoras" },
  { id: "climatizacion", name: "Climatización", blurb: "Frío y calor inteligente" },
  { id: "cuidado", name: "Cuidado Personal", blurb: "Belleza y bienestar" },
  { id: "limpieza", name: "Limpieza", blurb: "Robots y aspirado" },
  { id: "lavanderia", name: "Lavandería", blurb: "Lavado y planchado" },
];

export const BRANDS: Brand[] = [
  { id: "gadnic", name: "Gadnic", country: "Argentina" },
  { id: "philips", name: "Philips", country: "Países Bajos" },
  { id: "oster", name: "Oster", country: "EE. UU." },
  { id: "xiaomi", name: "Xiaomi", country: "China" },
  { id: "peabody", name: "Peabody", country: "Argentina" },
  { id: "atma", name: "Atma", country: "Argentina" },
  { id: "liliana", name: "Liliana", country: "Argentina" },
  { id: "samsung", name: "Samsung", country: "Corea del Sur" },
];

/* ---------------- galería: 5 "fotos" por producto ---------------- */
export const SHOTS: GalleryShot[] = [
  { id: 1, label: "Vista principal", crop: "scale-105 object-center" },
  { id: 2, label: "Panel y controles", crop: "scale-[1.9] object-[62%_30%]" },
  { id: 3, label: "Vista lateral", crop: "scale-[1.75] object-[20%_62%]" },
  { id: 4, label: "Detalle de acabado", crop: "scale-[2.25] object-[74%_74%]" },
  { id: 5, label: "Ambientada", crop: "scale-[1.5] object-[38%_78%]", filter: "saturate-125 contrast-110" },
];

export const shotsFor = (seed: number): GalleryShot[] =>
  SHOTS.map((s, i) => ({ ...s, id: seed * 10 + i + 1 }));

/* ---------------- frases pegadizas ---------------- */
export const PHRASES = [
  "El futuro de tu hogar, hoy en tus manos",
  "Tecnología que simplifica tu rutina",
  "Tus electrodomésticos favoritos, a un clic",
  "Potencia tu día, encendé tu hogar",
  "Menos esfuerzo, más momentos",
  "Innovación que se enchufa",
];

export const TICKER = [
  "ENVÍO GRATIS DESDE $80.000",
  "12 CUOTAS SIN INTERÉS",
  "GARANTÍA OFICIAL 24 MESES",
  "FICHAS GENERADAS CON IA",
  "ENTREGA EN 24/48H",
  "30 DÍAS DE CAMBIO",
];

/* ---------------- reseñas ---------------- */
export const REVIEWS: Review[] = [
  {
    id: 1, name: "Valentina Ríos", city: "Córdoba", product: "Freidora AirChef Pro 5.5L",
    stars: 5, hue: "from-ember-500 to-ember-300", date: "hace 2 días",
    text: "Llegó en 24 horas y la ficha técnica era idéntica al producto real. Las papas salen crocantes sin una gota de aceite. Mejor compra del año, sin dudas.",
  },
  {
    id: 2, name: "Marcos Benítez", city: "Rosario", product: "Robot Aspirador S10+",
    stars: 5, hue: "from-volt-500 to-volt-300", date: "hace 5 días",
    text: "Mapeó mi departamento en 10 minutos y no se llevó puesta ni una silla. Lo controlo desde el celu camino a casa. El soporte de VOLTIX respondió al toque.",
  },
  {
    id: 3, name: "Camila Duarte", city: "Mendoza", product: "Cafetera Barista One",
    stars: 4, hue: "from-ember-400 to-volt-400", date: "hace 1 semana",
    text: "El espresso sale con una crema espectacular, nivel cafetería. Le doy 4 estrellas solo porque quería que viniera en más colores. La entrega, impecable.",
  },
  {
    id: 4, name: "Jorge Salinas", city: "Buenos Aires", product: "Licuadora PowerBlend 1200W",
    stars: 5, hue: "from-volt-400 to-volt-300", date: "hace 1 semana",
    text: "Tritura hielo como si nada. Comparé precios en 5 tiendas y VOLTIX tenía el mejor, con cuotas sin interés. El embalaje, de otro planeta: doble caja y precintos.",
  },
  {
    id: 5, name: "Lucía Ferreyra", city: "La Plata", product: "Secador Iónico SalonPro",
    stars: 5, hue: "from-ember-500 to-volt-400", date: "hace 2 semanas",
    text: "Me lo recomendó la ficha generada por IA según mi tipo de pelo y acertó de pleno. Seca rápido, no friza y pesa poquísimo. Repetiría mil veces.",
  },
  {
    id: 6, name: "Andrés Toledo", city: "Tucumán", product: "Ventilador SilenceFlow",
    stars: 4, hue: "from-volt-500 to-ember-400", date: "hace 2 semanas",
    text: "Silencioso de verdad: lo dejo toda la noche en velocidad 1 y ni se escucha. El modo brisa es un golazo. Muy conforme con la compra y el seguimiento del envío.",
  },
];

/* ============================================================
   MOTOR DE IA · reconoce el producto por nombre y arma la ficha
   ============================================================ */
export interface Intel {
  categoryId: string;
  confidence: number;
  family: string;
  description: string[];
  features: string[];
  specs: [string, string][];
  priceHint: number;
  tags: string[];
  image: string;
}

interface KBEntry {
  keys: RegExp;
  family: string;
  categoryId: string;
  image: string;
  priceHint: number;
  tags: string[];
  features: string[];
  specs: (m: string, b: string) => [string, string][];
  desc: (m: string, b: string) => string[];
}

const KB: KBEntry[] = [
  {
    keys: /freidora|air ?fryer|aifraier/i, family: "Freidora de aire", categoryId: "cocina",
    image: IMG.freidora, priceHint: 92999,
    tags: ["sin aceite", "digital", "familia"],
    features: [
      "Cocción 360° con circulación de aire supersónica",
      "Hasta 90% menos de grasa que una fritura tradicional",
      "Panel digital con 8 programas preestablecidos",
      "Canasto antiadherente apto lavavajillas",
      "Apagado automático y protección contra sobrecalentamiento",
      "Timer de 60 minutos con alerta sonora",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Capacidad", "5.5 L (4–6 porciones)"],
      ["Potencia", "1700 W"], ["Rango de temperatura", "80 – 200 °C"],
      ["Programas automáticos", "8 (papas, pollo, carne, pescado, repostería…)"],
      ["Display", "LED táctil"], ["Alimentación", "220 V – 50 Hz"],
      ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} reinventa la cocina diaria: crocante por fuera, tierno por dentro y con hasta un 90% menos de grasa gracias a su tecnología de aire caliente de circulación 360°. Papas, milanesas, pollo o hasta bizcochuelos, todo listo en minutos y sin ensuciar la cocina.`,
      `Su panel digital táctil incluye 8 programas inteligentes que ajustan tiempo y temperatura por vos, y su canasto de 5.5 litros antiadherente es apto lavavajillas. Ideal para familias que quieren comer rico, rápido y más sano todos los días.`,
    ],
  },
  {
    keys: /cafetera|espresso|express|barista/i, family: "Cafetera espresso", categoryId: "desayuno",
    image: IMG.cafetera, priceHint: 214999,
    tags: ["espresso", "20 bares", "barista"],
    features: [
      "Bomba italiana de 20 bares de presión",
      "Vaporizador profesional para espumar leche",
      "Portafiltro de acero para 1 o 2 tazas",
      "Calentamiento rápido en 45 segundos",
      "Bandeja calienta tazas superior",
      "Depósito de agua extraíble de 1.4 L",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Presión de bomba", "20 bares"],
      ["Potencia", "1350 W"], ["Depósito de agua", "1.4 L extraíble"],
      ["Vaporizador", "Sí, brazo espumador 360°"],
      ["Material", "Acero inoxidable + ABS"], ["Alimentación", "220 V – 50 Hz"],
      ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `Con la ${m} de ${b} tu cocina se convierte en cafetería de especialidad. Su bomba italiana de 20 bares extrae todo el aroma del grano y logra esa crema dorada y persistente que distingue a un verdadero espresso.`,
      `El vaporizador profesional texturiza la leche para cappuccinos y latte art, mientras que el calentamiento rápido de 45 segundos te ahorra esperas cada mañana. Acero, potencia y ritual barista en un solo equipo.`,
    ],
  },
  {
    keys: /licuadora|blender|batidora de vaso/i, family: "Licuadora de alta potencia", categoryId: "cocina",
    image: IMG.licuadora, priceHint: 76999,
    tags: ["1200W", "smoothies", "hielo"],
    features: [
      "Motor de 1200 W que tritura hielo en segundos",
      "Vaso de vidrio templado de 1.75 L",
      "Cuchillas de 6 filos de acero japonés",
      "5 velocidades + función pulse",
      "Base antideslizante con ventosas",
      "Sistema de seguridad por enclavamiento",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia", "1200 W"],
      ["Capacidad del vaso", "1.75 L vidrio templado"],
      ["Cuchillas", "6 filos acero inoxidable"],
      ["Velocidades", "5 + pulse"], ["Nivel sonoro", "≤ 78 dB"],
      ["Alimentación", "220 V – 50 Hz"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} no conoce ingredientes difíciles: su motor de 1200 W y cuchillas de 6 filos de acero japonés pulverizan hielo, frutos secos y frutas congeladas en segundos, logrando smoothies perfectamente sedosos.`,
      `Su vaso de vidrio templado de 1.75 L resiste cambios térmicos, y el sistema de seguridad por enclavamiento impide el arranque si el vaso no está correctamente montado. Potencia profesional con uso doméstico.`,
    ],
  },
  {
    keys: /robot|aspiradora|aspiradora robot|robo ?vac/i, family: "Robot aspirador", categoryId: "limpieza",
    image: IMG.robot, priceHint: 329999,
    tags: ["mapeo láser", "app", "autonomía"],
    features: [
      "Navegación láser LiDAR con mapeo en tiempo real",
      "Succión de 4000 Pa para pisos y alfombras",
      "Aspira y friega en una sola pasada",
      "Control por app, voz y rutinas programadas",
      "Retorno automático a la base de carga",
      "Hasta 150 minutos de autonomía",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia de succión", "4000 Pa"],
      ["Navegación", "LiDAR + sensores anticaída"],
      ["Autonomía", "150 min (modo eco)"], ["Función fregado", "Sí, tanque 300 ml"],
      ["Conectividad", "Wi-Fi · App · Asistentes de voz"],
      ["Nivel sonoro", "≤ 65 dB"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `El ${m} de ${b} limpia tu casa mientras vos hacés otra cosa: su navegación láser LiDAR mapea cada ambiente, diseña la ruta más eficiente y evita obstáculos con precisión milimétrica, incluso a oscuras.`,
      `Con 4000 Pa de succión y sistema de fregado integrado, aspira polvo, pelos de mascota y friega en la misma pasada. Lo programás desde la app o con la voz, y vuelve solo a su base cuando necesita energía.`,
    ],
  },
  {
    keys: /tostadora|toaster/i, family: "Tostadora de diseño", categoryId: "desayuno",
    image: IMG.tostadora, priceHint: 45999,
    tags: ["retro", "2 ranuras", "desayuno"],
    features: [
      "2 ranuras extra anchas para pan de campo",
      "7 niveles de dorado personalizables",
      "Funciones recalentar, descongelar y cancelar",
      "Elevación extra para retirar sin quemarte",
      "Bandeja migas extraíble",
      "Carcasa de acero con terminación premium",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Ranuras", "2 extra anchas (36 mm)"],
      ["Potencia", "900 W"], ["Niveles de dorado", "7"],
      ["Funciones", "Recalentar · Descongelar · Cancelar"],
      ["Bandeja de migas", "Extraíble"], ["Alimentación", "220 V – 50 Hz"],
      ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} combina estética retro y tecnología actual para que tu desayuno empiece con el ritual perfecto: ranuras extra anchas que aceptan desde pan lactal hasta rebanadas de campo.`,
      `Sus 7 niveles de dorado se ajustan a tu gusto exacto, y las funciones de descongelado y recalentado resuelven el pan de ayer sin resecarlo. Un clásico de la mesada, ahora en versión inteligente.`,
    ],
  },
  {
    keys: /batidora|planetaria|amasadora|stand mixer/i, family: "Batidora planetaria", categoryId: "cocina",
    image: IMG.batidora, priceHint: 159999,
    tags: ["repostería", "10 velocidades", "bowl acero"],
    features: [
      "Movimiento planetario que integra todo sin dejar grumos",
      "Bowl de acero inoxidable de 5 L",
      "10 velocidades + arranque suave",
      "Incluye batidor, gancho amasador y pala",
      "Cabezal rebatible con traba de seguridad",
      "Patas con ventosa para máxima estabilidad",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia", "1000 W"],
      ["Capacidad del bowl", "5 L acero inoxidable"],
      ["Velocidades", "10 + pulse"],
      ["Accesorios", "Batidor de alambre · Gancho · Pala"],
      ["Sistema", "Planetario con arranque suave"],
      ["Alimentación", "220 V – 50 Hz"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} es la aliada definitiva de la repostería: su movimiento planetario recorre cada rincón del bowl de 5 litros, logrando merengues firmes, cremas sedosas y masas homogéneas sin esfuerzo.`,
      `Con motor de 1000 W, 10 velocidades y los tres accesorios clásicos incluidos, amasa pan, monta claras y mezcla bizcochuelos con estabilidad total gracias a sus patas con ventosa.`,
    ],
  },
  {
    keys: /secador|hair dryer|brushing/i, family: "Secador iónico", categoryId: "cuidado",
    image: IMG.secador, priceHint: 68999,
    tags: ["iónico", "2200W", "anti frizz"],
    features: [
      "Tecnología iónica que elimina el frizz y sella la cutícula",
      "Motor AC profesional de 2200 W",
      "3 temperaturas y 2 velocidades",
      "Botón de golpe frío para fijar el peinado",
      "Filtro trasero extraíble y lavable",
      "Incluye 2 boquillas concentradoras",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia", "2200 W motor AC"],
      ["Tecnología", "Iónica anti frizz"],
      ["Temperaturas", "3 niveles"], ["Velocidades", "2"],
      ["Golpe de frío", "Sí"], ["Accesorios", "2 boquillas concentradoras"],
      ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `El ${m} de ${b} lleva el acabado de peluquería a tu baño: su generador de iones negativos cierra la cutícula del pelo, elimina el frizz y multiplica el brillo desde el primer uso.`,
      `El motor AC profesional de 2200 W seca en tiempo récord sin castigar la fibra, y el golpe frío fija el brushing para que dure todo el día. Liviano, potente y pensado para uso intensivo.`,
    ],
  },
  {
    keys: /ventilador|climatizador|torre|fan/i, family: "Ventilador de torre", categoryId: "climatizacion",
    image: IMG.ventilador, priceHint: 84999,
    tags: ["silencioso", "oscilante", "timer"],
    features: [
      "Modo silencioso de solo 35 dB para dormir",
      "Oscilación amplia de 80° que reparte el aire",
      "3 velocidades + modo brisa natural",
      "Timer programable de hasta 7.5 horas",
      "Display LED con control remoto incluido",
      "Diseño slim de 95 cm que ocupa poco espacio",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia", "60 W"],
      ["Altura", "95 cm"], ["Nivel sonoro", "35 dB en modo noche"],
      ["Oscilación", "80°"], ["Velocidades", "3 + modo brisa"],
      ["Timer", "Hasta 7.5 h"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `El ${m} de ${b} refresca ambientes grandes con un consumo mínimo de 60 W. Su columna de aire de 95 cm genera un flujo amplio y parejo que llega a cada rincón sin ruido molesto.`,
      `Con 35 dB en modo noche duerme a tu lado sin que lo notes, el timer apaga el equipo cuando vos ya te dormiste, y el control remoto te deja ajustar todo sin levantarte del sillón.`,
    ],
  },
  {
    keys: /pava|jarra eléctrica|kettle/i, family: "Pava eléctrica", categoryId: "desayuno",
    image: IMG.cafetera, priceHint: 38999,
    tags: ["1.7L", "corte automático", "mate"],
    features: [
      "Capacidad de 1.7 L para toda la familia",
      "Corte automático al alcanzar hervor",
      "Base giratoria 360° sin cables",
      "Indicador de nivel de agua con luz LED",
      "Filtro antical extraíble",
      "Cuerpo de acero inoxidable doble pared",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Capacidad", "1.7 L"],
      ["Potencia", "2200 W"], ["Material", "Acero inoxidable doble pared"],
      ["Corte automático", "Sí, al hervir"], ["Base", "Giratoria 360°"],
      ["Alimentación", "220 V – 50 Hz"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} hierve 1.7 litros en menos de 4 minutos gracias a sus 2200 W, con corte automático y protección contra encendido en seco para total tranquilidad.`,
      `Su doble pared de acero mantiene la temperatura por más tiempo y evita quemaduras al tacto. Ideal para el mate de la tarde, el té de la mañana o la pasta de la noche.`,
    ],
  },
  {
    keys: /plancha|steam|vapor/i, family: "Plancha a vapor", categoryId: "lavanderia",
    image: IMG.secador, priceHint: 52999,
    tags: ["vapor", "antiadherente", "golpe de vapor"],
    features: [
      "Base cerámica antiadherente de deslizamiento suave",
      "Golpe de vapor vertical para colgar prendas",
      "Depósito de 350 ml con llenado fácil",
      "Autolimpieza antical",
      "Apagado automático de seguridad",
      "Cable giratorio 360° de 2 m",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia", "2400 W"],
      ["Base", "Cerámica antiadherente"], ["Depósito", "350 ml"],
      ["Golpe de vapor", "180 g/min vertical"],
      ["Autolimpieza", "Sí"], ["Cable", "2 m giratorio 360°"],
      ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} deja la ropa impecable en la mitad del tiempo: su base cerámica se desliza sin engancharse y el golpe de vapor vertical desarruga camisas directamente en la percha.`,
      `Con 2400 W alcanza la temperatura ideal en segundos y el sistema antical prolonga su vida útil. El apagado automático la desconecta si la olvidás encendida.`,
    ],
  },
  {
    keys: /microondas|micro ?ondas/i, family: "Microondas digital", categoryId: "cocina",
    image: IMG.tostadora, priceHint: 189999,
    tags: ["28L", "digital", "grill"],
    features: [
      "Capacidad de 28 L con plato giratorio de 31 cm",
      "Función grill para gratinar y dorar",
      "10 niveles de potencia",
      "8 menús automáticos por tipo de alimento",
      "Descongelado por peso o por tiempo",
      "Traba de seguridad para niños",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Capacidad", "28 L"],
      ["Potencia", "1000 W + grill 900 W"],
      ["Niveles de potencia", "10"], ["Menús automáticos", "8"],
      ["Diámetro del plato", "31 cm"], ["Alimentación", "220 V – 50 Hz"],
      ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `El ${m} de ${b} resuelve almuerzos y cenas con sus 8 menús automáticos: seleccionás el alimento y él calcula tiempo y potencia. Sus 28 litros admiten fuentes grandes para toda la familia.`,
      `La función grill gratina y dora como horno, y el descongelado por peso cuida la textura de carnes y panes. Todo desde un panel digital intuitivo.`,
    ],
  },
  {
    keys: /lavarropas|lavadora|washing/i, family: "Lavarropas automático", categoryId: "lavanderia",
    image: IMG.robot, priceHint: 649999,
    tags: ["inverter", "8kg", "eficiencia A+++"],
    features: [
      "Motor inverter silencioso y de bajo consumo",
      "Capacidad de 8 kg para cargas familiares",
      "Clasificación energética A+++",
      "14 programas incluyendo vapor higienizante",
      "Centrifugado de 1400 RPM",
      "Función media carga que ahorra agua",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Capacidad", "8 kg"],
      ["Centrifugado", "1400 RPM"], ["Eficiencia", "A+++"],
      ["Motor", "Inverter"], ["Programas", "14 + vapor"],
      ["Alimentación", "220 V – 50 Hz"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `El ${m} de ${b} combina motor inverter y eficiencia A+++ para lavar 8 kg gastando hasta un 40% menos de energía que un lavarropas convencional, sin sacrificar potencia de centrifugado.`,
      `Sus 14 programas incluyen ciclo de vapor que higieniza y reduce arrugas, y la función media carga ajusta agua y tiempo cuando la ropa es poca. Silencioso incluso a 1400 RPM.`,
    ],
  },
  {
    keys: /aire acondicionado|split|inverter frio/i, family: "Aire acondicionado split", categoryId: "climatizacion",
    image: IMG.ventilador, priceHint: 789999,
    tags: ["inverter", "frío/calor", "wifi"],
    features: [
      "Tecnología inverter que ahorra hasta 50% de energía",
      "Función frío/calor para todo el año",
      "Control por Wi-Fi desde el celular",
      "Modo nocturno ultra silencioso 21 dB",
      "Filtro antibacterial lavable",
      "Refrigerante ecológico R410A",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Frigorías", "3000 fg / 3500 W"],
      ["Tecnología", "Inverter frío/calor"], ["Eficiencia", "A"],
      ["Nivel sonoro", "21 dB modo noche"], ["Conectividad", "Wi-Fi"],
      ["Refrigerante", "R410A"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `El ${m} de ${b} climatiza tu ambiente con precisión de grado y consumo inteligente: la tecnología inverter regula el compresor para mantener la temperatura sin picos de energía.`,
      `Frío en verano, calor en invierno y control total desde la app, incluso antes de llegar a casa. Su modo nocturno de 21 dB garantiza descansos perfectos.`,
    ],
  },
  {
    keys: /sandwichera|grill|wafflera/i, family: "Sandwichera grill", categoryId: "desayuno",
    image: IMG.tostadora, priceHint: 34999,
    tags: ["3 en 1", "placas", "antiadherente"],
    features: [
      "Placas intercambiables: sándwich, grill y waffle",
      "Recubrimiento antiadherente libre de PFOA",
      "Luz indicadora de temperatura lista",
      "Traba de cierre y mango térmico",
      "Guarda cable en la base",
      "Potencia de 900 W con cocción pareja",
    ],
    specs: (m, b) => [
      ["Modelo", m], ["Marca", b], ["Potencia", "900 W"],
      ["Placas", "3 sets intercambiables"],
      ["Antiadherente", "Sí, libre de PFOA"],
      ["Indicador", "Luz de temperatura"], ["Traba de seguridad", "Sí"],
      ["Alimentación", "220 V – 50 Hz"], ["Garantía", "24 meses oficial"],
    ],
    desc: (m, b) => [
      `La ${m} de ${b} es tres equipos en uno: sus placas intercambiables preparan sándwiches sellados, grill de vegetales y waffles esponjosos con el mismo cuerpo compacto.`,
      `El antiadherente libre de PFOA cocina con apenas una pincelada de aceite y se limpia con un papel. Desayunos y meriendas resueltos en minutos.`,
    ],
  },
];

/* -------- producto genérico cuando la IA no reconoce la familia -------- */
const genericIntel = (name: string, brand: string): Intel => ({
  categoryId: "cocina",
  confidence: 74 + Math.floor(Math.random() * 12),
  family: "Electrodoméstico",
  image: IMG.tostadora,
  priceHint: 59999,
  tags: ["nuevo", "hogar"],
  features: [
    "Construcción robusta con materiales de primera línea",
    "Bajo consumo energético certificado",
    "Diseño compacto pensado para la mesada moderna",
    "Funcionamiento silencioso y estable",
    "Fácil limpieza y mantenimiento",
    "Garantía oficial de 24 meses",
  ],
  specs: [
    ["Modelo", name], ["Marca", brand], ["Categoría", "Pequeño electrodoméstico"],
    ["Potencia", "800 W"], ["Material", "ABS + acero inoxidable"],
    ["Alimentación", "220 V – 50 Hz"], ["Color", "Negro / acero"],
    ["Garantía", "24 meses oficial"],
  ],
  description: [
    `El ${name} de ${brand} llega para sumar practicidad a tu rutina diaria con un diseño compacto que se adapta a cualquier cocina moderna sin resignar potencia.`,
    `Fabricado con materiales resistentes y de bajo consumo, incluye garantía oficial de 24 meses y servicio técnico en todo el país. Una apuesta segura para el hogar.`,
  ],
});

export function generateIntel(name: string, brand: string): Intel {
  const entry = KB.find((k) => k.keys.test(name));
  if (!entry) return genericIntel(name, brand);
  return {
    categoryId: entry.categoryId,
    confidence: 92 + Math.floor(Math.random() * 7),
    family: entry.family,
    image: entry.image,
    priceHint: entry.priceHint,
    tags: entry.tags,
    features: entry.features,
    specs: entry.specs(name, brand),
    description: entry.desc(name, brand),
  };
}

/* -------- slug y formato -------- */
export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const fmtPrice = (n: number) =>
  "$ " + n.toLocaleString("es-AR", { maximumFractionDigits: 0 });

/* ---------------- productos semilla ---------------- */
const seed = (
  p: Omit<Product, "shots" | "publishedAt"> & { publishedAt?: number },
  seedNum: number
): Product => ({ ...p, shots: shotsFor(seedNum), publishedAt: p.publishedAt ?? Date.now() - seedNum * 86400000 });

export const SEED_PRODUCTS: Product[] = [
  seed({
    id: "p1", slug: "freidora-aire-airchef-pro", name: "Freidora de Aire AirChef Pro 5.5L",
    brand: "Gadnic", categoryId: "cocina", price: 92999, oldPrice: 119999, stock: 34,
    rating: 4.9, reviews: 1284, image: IMG.freidora,
    description: generateIntel("Freidora de Aire AirChef Pro 5.5L", "Gadnic").description,
    features: generateIntel("Freidora de Aire AirChef Pro 5.5L", "Gadnic").features,
    specs: generateIntel("Freidora de Aire AirChef Pro 5.5L", "Gadnic").specs,
    tags: ["sin aceite", "digital", "familia"], aiGenerated: true, featured: true,
  }, 1),
  seed({
    id: "p2", slug: "cafetera-espresso-barista-one", name: "Cafetera Espresso Barista One 20 Bar",
    brand: "Philips", categoryId: "desayuno", price: 214999, oldPrice: 259999, stock: 12,
    rating: 4.8, reviews: 862, image: IMG.cafetera,
    description: generateIntel("Cafetera Espresso Barista One", "Philips").description,
    features: generateIntel("Cafetera Espresso Barista One", "Philips").features,
    specs: generateIntel("Cafetera Espresso Barista One", "Philips").specs,
    tags: ["espresso", "20 bares", "barista"], aiGenerated: true, featured: true,
  }, 2),
  seed({
    id: "p3", slug: "licuadora-powerblend-1200w", name: "Licuadora PowerBlend 1200W",
    brand: "Oster", categoryId: "cocina", price: 76999, stock: 58,
    rating: 4.7, reviews: 2103, image: IMG.licuadora,
    description: generateIntel("Licuadora PowerBlend 1200W", "Oster").description,
    features: generateIntel("Licuadora PowerBlend 1200W", "Oster").features,
    specs: generateIntel("Licuadora PowerBlend 1200W", "Oster").specs,
    tags: ["1200W", "smoothies", "hielo"], aiGenerated: true,
  }, 3),
  seed({
    id: "p4", slug: "robot-aspirador-s10-plus", name: "Robot Aspirador S10+ LiDAR",
    brand: "Xiaomi", categoryId: "limpieza", price: 329999, oldPrice: 399999, stock: 9,
    rating: 4.9, reviews: 640, image: IMG.robot,
    description: generateIntel("Robot Aspirador S10+", "Xiaomi").description,
    features: generateIntel("Robot Aspirador S10+", "Xiaomi").features,
    specs: generateIntel("Robot Aspirador S10+", "Xiaomi").specs,
    tags: ["mapeo láser", "app", "autonomía"], aiGenerated: true, featured: true,
  }, 4),
  seed({
    id: "p5", slug: "tostadora-retro-2-ranuras", name: "Tostadora Retro 2 Ranuras",
    brand: "Peabody", categoryId: "desayuno", price: 45999, stock: 71,
    rating: 4.6, reviews: 431, image: IMG.tostadora,
    description: generateIntel("Tostadora Retro 2 Ranuras", "Peabody").description,
    features: generateIntel("Tostadora Retro 2 Ranuras", "Peabody").features,
    specs: generateIntel("Tostadora Retro 2 Ranuras", "Peabody").specs,
    tags: ["retro", "2 ranuras", "desayuno"], aiGenerated: true,
  }, 5),
  seed({
    id: "p6", slug: "batidora-planetaria-studio-5l", name: "Batidora Planetaria Studio 5L",
    brand: "Atma", categoryId: "cocina", price: 159999, stock: 22,
    rating: 4.8, reviews: 512, image: IMG.batidora,
    description: generateIntel("Batidora Planetaria Studio", "Atma").description,
    features: generateIntel("Batidora Planetaria Studio", "Atma").features,
    specs: generateIntel("Batidora Planetaria Studio", "Atma").specs,
    tags: ["repostería", "10 velocidades", "bowl acero"], aiGenerated: true,
  }, 6),
  seed({
    id: "p7", slug: "secador-ionico-salonpro-2200w", name: "Secador Iónico SalonPro 2200W",
    brand: "Philips", categoryId: "cuidado", price: 68999, oldPrice: 84999, stock: 40,
    rating: 4.7, reviews: 977, image: IMG.secador,
    description: generateIntel("Secador Iónico SalonPro", "Philips").description,
    features: generateIntel("Secador Iónico SalonPro", "Philips").features,
    specs: generateIntel("Secador Iónico SalonPro", "Philips").specs,
    tags: ["iónico", "2200W", "anti frizz"], aiGenerated: true,
  }, 7),
  seed({
    id: "p8", slug: "ventilador-torre-silenceflow", name: "Ventilador de Torre SilenceFlow",
    brand: "Liliana", categoryId: "climatizacion", price: 84999, stock: 47,
    rating: 4.5, reviews: 388, image: IMG.ventilador,
    description: generateIntel("Ventilador de Torre SilenceFlow", "Liliana").description,
    features: generateIntel("Ventilador de Torre SilenceFlow", "Liliana").features,
    specs: generateIntel("Ventilador de Torre SilenceFlow", "Liliana").specs,
    tags: ["silencioso", "oscilante", "timer"], aiGenerated: true,
  }, 8),
];
