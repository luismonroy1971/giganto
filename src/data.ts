export interface ServiceMaterial {
  id: string;
  name: string;
  pricePerSqm: number;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  description: string;
  popular: boolean;
  basePrice: number;
  image: string;
  materials: ServiceMaterial[];
  finishes: { id: string; name: string; price: number; desc: string }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const SERVICES: Service[] = [
  {
    id: "gigantografia",
    title: "Gigantografías y Banners",
    iconName: "Image",
    shortDesc: "Impresión en lona de gran escala con ojalillos y refuerzo.",
    description: "Impresiones de formato ultra gigante ideales para fachadas, paneles publicitarios, ferias, o eventos. Resistentes a los rayos UV, lluvia y la intemperie del clima peruano.",
    popular: true,
    basePrice: 15, // Cost per sqm in Soles
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800",
    materials: [
      { id: "lona-comun", name: "Lona Económica 13oz", pricePerSqm: 15, description: "Ideal para campañas temporales o banderolas rápidas." },
      { id: "lona-alta", name: "Lona Brillante Premium 13oz", pricePerSqm: 22, description: "Color vibrante, excelente contraste y lona sellada de alta durabilidad." },
      { id: "lona-mate", name: "Lona Mate Antireflejo 13oz", pricePerSqm: 25, description: "Recomendado para Backings de prensa, fotos y eventos con mucha iluminación." },
      { id: "lona-backlight", name: "Lona Traslúcida 15oz (Caja de Luz)", pricePerSqm: 38, description: "Lona especial que permite pasar la luz de manera uniforme. Para cajas luminosas." }
    ],
    finishes: [
      { id: "ojalillos", name: "Ojalillos metálicos cada metro + Doblez reforzado", price: 5, desc: "Refuerzo perimetral con termosellado y ojalillos de metal listos para colgar." },
      { id: "tubo-pvc", name: "Bolsillo para tubos de PVC (Banners colgantes)", price: 8, desc: "Costura para ensartar tubos de PVC arriba y abajo, ideal para eventos escolares o tiendas." },
      { id: "parante-arana", name: "Incluir Estructura Araña (Parante de 0.8 x 1.8m)", price: 45, desc: "Estructura portátil y ligera en fibra de vidrio con estuche de transporte." }
    ]
  },
  {
    id: "viniles",
    title: "Vinil Adhesivo e Instalaciones",
    iconName: "Sparkles",
    shortDesc: "Rotulado de mamparas, vinil microperforado y decorativo.",
    description: "Vinilos autoadhesivos de alta fidelidad. Perfectos para tunear mamparas de vidrios comerciales, branding de muebles o paredes completas.",
    popular: false,
    basePrice: 30,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    materials: [
      { id: "vinil-brillante", name: "Vinil Adhesivo Brillante de Alta Compresión", pricePerSqm: 30, description: "Logotipos y posters en vidrio o paredes lisas con brillo intenso." },
      { id: "vinil-mate", name: "Vinil Adhesivo Mate Sobrio", pricePerSqm: 32, description: "Textura elegante anti-reflejos para interiores o restaurantes gourmet." },
      { id: "vinil-micro", name: "Vinil Microperforado (Glass-View)", pricePerSqm: 40, description: "Permite ver hacia afuera desde adentro y muestra publicidad full color hacia el exterior." },
      { id: "vinil-pavonado", name: "Vinil Pavonado / Arenado Gris", pricePerSqm: 48, description: "Asegura la privacidad de oficinas con un estilo frosted satinado de alta gama." }
    ],
    finishes: [
      { id: "plotter-corte", name: "Servicio de Troquelado / Plotter de Corte", price: 15, desc: "Corte de silueta exacto para stickers de marcas y siluetas prediseñadas." },
      { id: "instalacion-lima", name: "Servicio de Instalación en Obra (Lima Metropolitana)", price: 60, desc: "Nuestros instaladores expertos colocan el vinil libre de burbujas en sus mamparas." }
    ]
  },
  {
    id: "letreros",
    title: "Letreros Luminosos y Letras 3D",
    iconName: "Moon",
    shortDesc: "Cajas de luz LED, letras block de acrílico y acero.",
    description: "Haz brillar tu negocio las 24 horas del día. Diseñamos, fabricamos e instalamos letreros Premium con iluminación LED de bajo consumo.",
    popular: true,
    basePrice: 280,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    materials: [
      { id: "caja-luz-economica", name: "Caja de Luz Estructura Metálica (Lona Traslúcida)", pricePerSqm: 320, description: "Estructura de fierro galvanizado con marcos de aluminio, iluminación interna LED." },
      { id: "letras-3d-acrilico", name: "Letras Block de Acrílico con Luces LED", pricePerSqm: 750, description: "Letras volumétricas que brillan al frente y a los lados. Look moderno e imponente." },
      { id: "letras-acero", name: "Letras Block de Acero Mate con Luz Indirecta Halo", pricePerSqm: 900, description: "Branding de lujo corporativo con luz de resplandor trasero, elegante para fachadas elegantes." }
    ],
    finishes: [
      { id: "sensor-luz", name: "Sensor Fotocélula Inteligente de Encendido Automático", price: 65, desc: "El letrero se enciende automáticamente al anochecer y se apaga al amanecer." },
      { id: "instalacion-letrero", name: "Anclaje de Seguridad e Instalación con Andamios", price: 180, desc: "Instalación certificada del letrero en su fachada con soportes estructurales de alta resistencia." }
    ]
  },
  {
    id: "senaletica",
    title: "Señalética de Seguridad INDECI",
    iconName: "AlertTriangle",
    shortDesc: "Señales en Celtex reflectivo para defensa civil y obras.",
    description: "Evita multas de fiscalización municipal en el Perú. Fabricamos carteles de salida, rutas de evacuación, sismo y extintor bajo la norma técnica peruana.",
    popular: false,
    basePrice: 15,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800",
    materials: [
      { id: "celtex-3mm", name: "Placa Celtex 3mm con Vinil Convencional", pricePerSqm: 45, description: "Señales estándar de bajo peso y fácil instalación autoadhesiva escolar u oficinal." },
      { id: "celtex-5mm", name: "Placa Celtex 5mm con Vinil de Alta Visibilidad", pricePerSqm: 65, description: "Mayor rigidez, ideal para restaurantes con gran afluencia o almacenes." },
      { id: "celtex-reflectivo", name: "Placa Celtex 3mm con Vinil Reflectivo Grado Ingeniería", pricePerSqm: 110, description: "Brilla intensamente al recibir luces de linternas o vehículos. Para exteriores y minería." },
      { id: "celtex-luminiscente", name: "Placa Celtex 3mm con Vinil Fotoluminiscente Premium", pricePerSqm: 140, description: "Se carga con la luz ambiental y brilla de manera autónoma en la oscuridad ante cortes de luz." }
    ],
    finishes: [
      { id: "cinta-doble-contacto", name: "Cinta de Doble Contacto Premium Scotch aplicada", price: 5, desc: "Corte y pelado de cinta ultra resistente en la parte posterior listo para pegar sobre pared." },
      { id: "perforaciones-acero", name: "Perforación + Pernos de Anclaje de Acero Inoxidable", price: 25, desc: "Para letreros que se empotran elegantemente a la pared, dándole un relieve moderno." }
    ]
  },
  {
    id: "displays",
    title: "Exhibidores y Roll-ups",
    iconName: "Briefcase",
    shortDesc: "Parantes de feria portátiles ideales para exposiciones.",
    description: "Lleva tu publicidad a ferias, stands comerciales o centros comerciales con facilidad. Estructuras de ensamblado rápido de la mayor estabilidad.",
    popular: false,
    basePrice: 95,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    materials: [
      { id: "rollup-estandar", name: "Roll-Up de Aluminio Clásico (0.85m x 2.00m) + Lona Premium", pricePerSqm: 120, description: "Estructura autoretráctil ultra-ligera de aluminio. El preferido de las marcas peruanas." },
      { id: "rollup-forzado", name: "Roll-Up de Aluminio Base Ancha Pesada (0.85m x 2.00m)", pricePerSqm: 190, description: "Base doble pesada de alta gama para máxima estabilidad en zonas de alta corriente de aire." },
      { id: "backing-ferias", name: "Backing Publicitario Araña Gigante (2.40m x 2.40m)", pricePerSqm: 490, description: "Estructura matriz de spider con lona y velcro lista para sesiones fotográficas." }
    ],
    finishes: [
      { id: "bolso-acolchado", name: "Maleta de Transporte Acolchada con Doble Costura", price: 25, desc: "Protege tu estructura publicitaria contra los golpes de traslados a ferias." }
    ]
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    title: "Branding de Fachada Textil",
    category: "Letreros Luminosos",
    location: "Miraflores, Lima",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    description: "Fabricación e instalación de caja de luz monumental de 12 metros de largo para tienda concepto de moda, con lona traslúcida premium de 15oz y luces LED de alta potencia."
  },
  {
    id: "p2",
    title: "Branding Vehicular Flota Pepsi",
    category: "Viniles Adhesivos",
    location: "Ate Vitarte, Lima",
    image: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&q=80&w=800",
    description: "Rotulado de 15 furgones comerciales con vinil adhesivo fundido de alta compresión 3M, garantizando resistencia extrema a lavados de presión e inclemencias solares peruanas."
  },
  {
    id: "p3",
    title: "Letras 3D Retroiluminadas Metálicas",
    category: "Letras Corpóreas",
    location: "San Isidro, Lima",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    description: "Producción de logotipo en acero inoxidable mate con luz LED indirecta indirecta halo para la recepción principal del centro financiero de San Isidro."
  },
  {
    id: "p4",
    title: "Vinil Pavonado Corporativo en Vidrieras",
    category: "Viniles Decorativos",
    location: "Santiago de Surco, Lima",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
    description: "Instalación de vinil arenado pavonado importado con corte plotter de siluetas de marca en salas de directorio, asegurando privacidad y look ejecutivo de primer nivel."
  },
  {
    id: "p5",
    title: "Señalización de Seguridad para Mina",
    category: "Señalética INDECI",
    location: "Arequipa, Perú",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    description: "Lote de 350 carteles informativos y de emergencia fabricados sobre planchas de Celtex rígido de 5mm con vinil reflectivo grado ingeniería 3M, bajo normas nacionales."
  }
];

export const FAQS: FAQ[] = [
  {
    question: "¿En qué formato debo enviar mis archivos para imprimir?",
    answer: "Para la máxima definición, recomendamos archivos vectoriales en formato .AI (Adobe Illustrator) o .CDR (CorelDraw) con textos convertidos a curvas o fuentes añadidas. También aceptamos archivos en formato .PDF editable de alta calidad, o archivos .PSD o .JPG en resolución real de al menos 150 a 300 DPI (puntos por pulgada) configurados a escala real."
  },
  {
    question: "¿Tienen servicio de reparto e instalación a provincias?",
    answer: "¡Sí! Realizamos envíos de banners, paneles y exhibidores nacionales desde Lima a través de agencias de confianza en Perú como Shalom Bus, Olva Courier, Flores Hermanos, o Marvisur. Para letreros monumentales o revestimiento de oficinas a provincias, nuestro equipo de ingeniería puede viajar a obra coordinando previamente viáticos y logística."
  },
  {
    question: "¿Cuánto tiempo demora la confección de una gigantografía básica?",
    answer: "Los banners y gigantografías estándar de lona metálica con doblez y ojales se pueden retirar o enviar en solo un periodo estimado de 2 a 4 horas si envía su archivo listo. Letreros luminosos metálicos o letras 3D de acrílico conllevan una pre-producción de planos técnicos y un armado manual que toma entre 4 a 7 días hábiles."
  },
  {
    question: "¿Los precios incluyen envío o IGV (18%)?",
    answer: "Los precios listados son base de fábrica en nuestro taller. En nuestro cotizador interactivo podrás activar el desglose fiscal de la boleta o factura (IGV 18%) para contar con total transparencia contable corporativa, así como adjuntar una tarifa para la entrega o despacho a domicilio."
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Para tu comodidad, aceptamos canales digitales rápidos y sencillos: transferencias a cuentas corrientes corporativas del BCP, BBVA, Interbank y Scotiabank (emitimos Facturas/Boletas Oficiales RUC 20). También puedes pagar de inmediato con Yape y Plin, o tarjetas de crédito/débito directamente en nuestro taller."
  }
];

export const WORKSHOP_STATS = [
  { value: "10+", label: "Años de Experiencia" },
  { value: "45K+", label: "Metros Cuadrados Impresos" },
  { value: "2 hr", label: "Producción Express Banner" },
  { value: "100%", label: "Garantía de Satisfacción" }
];
