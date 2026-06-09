import React, { useState, useRef, useEffect } from "react";
import { 
  Calculator, 
  Ruler, 
  Menu, 
  X, 
  Check, 
  HelpCircle, 
  Send, 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  Eye, 
  Layers, 
  Settings, 
  Clock, 
  Truck, 
  ShieldCheck, 
  AlertCircle, 
  MapPin, 
  PhoneCall, 
  Download, 
  Search, 
  Building2,
  ChevronDown,
  Sparkles,
  Award,
  Users,
  CheckCircle2,
  ExternalLink,
  Briefcase,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  SERVICES, 
  PORTFOLIO_ITEMS, 
  FAQS, 
  WORKSHOP_STATS, 
  Service, 
  ServiceMaterial, 
  PortfolioItem 
} from "./data";

export default function App() {
  // Mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Core navigation state
  const [activeTab, setActiveTab] = useState<"services" | "calculator" | "simulator" | "portfolio" | "faq">("services");

  // Selection state for Calculator
  const [calcService, setCalcService] = useState<Service>(SERVICES[0]);
  const [calcMaterial, setCalcMaterial] = useState<ServiceMaterial>(SERVICES[0].materials[0]);
  const [calcWidth, setCalcWidth] = useState<number>(3.0);
  const [calcHeight, setCalcHeight] = useState<number>(2.0);
  const [calcFinishes, setCalcFinishes] = useState<string[]>([]);
  const [calcWithIgv, setCalcWithIgv] = useState<boolean>(true);
  const [deliveryType, setDeliveryType] = useState<"taller" | "lima-expres" | "lima-regular" | "provincia">("taller");
  const [clientDistrict, setClientDistrict] = useState<string>("Miraflores");
  const [clientProvinceAgency, setClientProvinceAgency] = useState<string>("Shalom");
  const [customDesign, setCustomDesign] = useState<boolean>(false);
  
  // Simulated Lead capture details
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [savedQuotes, setSavedQuotes] = useState<any[]>([]);

  // Simulation Playground State
  const [simText, setSimText] = useState<string>("BOUTIQUE GOURMET");
  const [simTextColor, setSimTextColor] = useState<string>("#00F0FF");
  const [simFont, setSimFont] = useState<string>("font-sans");
  const [simGlow, setSimGlow] = useState<boolean>(true);
  const [simBackdrop, setSimBackdrop] = useState<"edificio" | "mampara" | "oficina" | "nocturno">("nocturno");
  const [simUploadedImage, setSimUploadedImage] = useState<string | null>(null);
  const [simImageScale, setSimImageScale] = useState<number>(60);
  const [simImageY, setSimImageY] = useState<number>(0);
  const [simImageX, setSimImageX] = useState<number>(0);
  const [simOpacity, setSimOpacity] = useState<number>(95);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Portfolio Filter
  const [portfolioFilter, setPortfolioFilter] = useState<string>("Todos");

  // Admin and Notification State
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "info" } | null>(null);

  // Update calculation material automatically when calculating service shifts
  useEffect(() => {
    if (calcService) {
      setCalcMaterial(calcService.materials[0]);
      setCalcFinishes([]);
    }
  }, [calcService]);

  // Load saved quotes from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("gigaprint_quotes");
      if (stored) {
        setSavedQuotes(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage error:", e);
    }
  }, []);

  const triggerNotification = (message: string, type: "success" | "info" = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Math calculations
  const sqm = Number((calcWidth * calcHeight).toFixed(2));
  const materialUnitCost = calcMaterial ? calcMaterial.pricePerSqm : 15;
  const rawMaterialTotal = sqm * materialUnitCost;
  
  // Calculate cost of selected finishes
  const finishCostTotal = calcFinishes.reduce((sum, finishId) => {
    const fn = calcService.finishes.find(f => f.id === finishId);
    if (!fn) return sum;
    // Some finishes are standard unit cost, others could scale, we'll keep base price for easy clear logic
    return sum + fn.price;
  }, 0) + (customDesign ? 35 : 0);

  // Delivery surcharge in PEN
  const deliveryCostMap = {
    taller: 0,
    "lima-expres": 45,
    "lima-regular": 25,
    provincia: 35
  };
  const deliveryCost = deliveryCostMap[deliveryType];

  const subtotalCost = rawMaterialTotal + finishCostTotal + deliveryCost;
  const igvTax = calcWithIgv ? subtotalCost * 0.18 : 0;
  const finalTotalCost = subtotalCost + igvTax;

  const handleFinishToggle = (finishId: string) => {
    if (calcFinishes.includes(finishId)) {
      setCalcFinishes(calcFinishes.filter(id => id !== finishId));
    } else {
      setCalcFinishes([...calcFinishes, finishId]);
    }
  };

  const saveCurrentQuote = () => {
    if (!clientName.trim()) {
      triggerNotification("Por favor, ingresa tu nombre para guardar o enviar la cotización", "info");
      return;
    }
    
    const newQuote = {
      id: "Q-" + Math.floor(Math.random() * 90000 + 10000),
      client: clientName,
      phone: clientPhone || "No especificado",
      service: calcService.title,
      material: calcMaterial.name,
      width: calcWidth,
      height: calcHeight,
      sqm,
      finishes: calcFinishes.map(id => calcService.finishes.find(f => f.id === id)?.name || id),
      withDesign: customDesign,
      deliveryType,
      total: finalTotalCost.toFixed(2),
      date: new Date().toLocaleDateString("es-PE")
    };

    const updated = [newQuote, ...savedQuotes].slice(0, 30); // Max 30 logged
    setSavedQuotes(updated);
    try {
      localStorage.setItem("gigaprint_quotes", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
    triggerNotification("¡Cotización guardada exitosamente en el historial!", "success");
  };

  const getWhatsAppURL = () => {
    const phone = "51987654321"; // Mock Peruvian business WhatsApp
    const intro = `¡Hola! Vengo de su cotizador digital de *Gigantografías Perú* y deseo solicitar una cotización formal.`;
    
    // Construct text representation
    const details = `
*CLIENTE:* ${clientName || "Interesado/a"}
*CONTACTO:* ${clientPhone || "Vía WhatsApp"}

*DETALLES DEL TRABAJO:*
• *Servicio:* ${calcService.title}
• *Sustrato/Material:* ${calcMaterial.name}
• *Dimensiones:* ${calcWidth}m de ancho x ${calcHeight}m de alto (${sqm} m²)
• *Diseño Personalizado:* ${customDesign ? "Sí (Adicional S/. 35)" : "No, envío mis archivos listos"}
• *Acabados:* ${calcFinishes.length > 0 
    ? calcFinishes.map(id => calcService.finishes.find(f => f.id === id)?.name).join(", ") 
    : "Con corte al ras / Sin adicionales"
}
• *Entrega:* ${
    deliveryType === "taller" ? "Retiro en Taller (Lince, Lima)" :
    deliveryType === "lima-expres" ? `Envío Express en Lima a ${clientDistrict}` :
    deliveryType === "lima-regular" ? `Despacho en Lima a ${clientDistrict}` :
    `Envío Interprovincial vía ${clientProvinceAgency}`
}

*CÁLCULO DE COSTOS:*
• Costo Base Materiales: S/. ${rawMaterialTotal.toFixed(2)}
• Costo Acabados y Adicionales: S/. ${finishCostTotal.toFixed(2)}
• Costo de Envío: S/. ${deliveryCost.toFixed(2)}
${calcWithIgv ? `• IGV (18%): S/. ${igvTax.toFixed(2)}` : "• Emitir Nota de Venta (Inafecto al IGV)"}
*TOTAL ESTIMADO: S/. ${finalTotalCost.toFixed(2)}*
`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(intro + "\n" + details)}`;
  };

  const handlePreFillCalculator = (service: Service) => {
    setCalcService(service);
    setCalcMaterial(service.materials[0]);
    setCalcFinishes([]);
    setActiveTab("calculator");
    
    // Smooth scroll to view calculator section container
    const calcSection = document.getElementById("tab-view-container");
    if (calcSection) {
      calcSection.scrollIntoView({ behavior: "smooth" });
    }
    triggerNotification(`Configuraciones de "${service.title}" cargadas al cotizador`, "info");
  };

  // Drag and Drop Simulator Image Loader
  const handleSimImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSimUploadedImage(event.target.result as string);
          triggerNotification("¡Imagen de diseño cargada en el simulador!", "success");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSimUploadedImage(event.target.result as string);
          triggerNotification("¡Imagen arrojada y cargada en el simulador!", "success");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removeSimImage = () => {
    setSimUploadedImage(null);
    triggerNotification("Imagen del simulador removida", "info");
  };

  const clearSavedQuotes = () => {
    setSavedQuotes([]);
    localStorage.removeItem("gigaprint_quotes");
    triggerNotification("Historial de cotizaciones limpiado", "info");
  };

  // Backdrops list for simulator
  const backdrops = {
    nocturno: {
      name: "Letrero de Noche (Fachada)",
      url: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=1200",
      description: "Fachada urbana minimalista oscura ideal para simular cajas de luz LED y letras corpóreas brillando."
    },
    mampara: {
      name: "Mampara de Vidrio Comercial",
      url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
      description: "Vitrina de concept store ideal para proyectar Vinil Microperforado o Pavonado Frosted."
    },
    edificio: {
      name: "Fachada de Edificio (Vía Expresa)",
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
      description: "Banner publicitario exterior gigante en lona de gran formato impresiona a miles de transeúntes."
    },
    oficina: {
      name: "Recepción de Oficina Moderna",
      url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
      description: "Logotipo de marca elegante en acrílico, metal satinado o viniles de corte estéticos."
    }
  };

  // Filtered portfolio items
  const filteredPortfolio = portfolioFilter === "Todos"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(p => p.category.toLowerCase().includes(portfolioFilter.toLowerCase()) || p.title.toLowerCase().includes(portfolioFilter.toLowerCase()));

  const uniquePortfolioCategories = ["Todos", "Letreros", "Viniles", "Acrílico", "Señalética"];

  return (
    <div className="min-h-screen bg-brand-key text-slate-100 font-sans selection:bg-brand-cyan selection:text-brand-key overflow-x-hidden bg-grid-pattern">
      
      {/* Dynamic Pop notification toast bar */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-xl border ${
              notification.type === "success" 
                ? "bg-brand-card/90 border-brand-cyan text-brand-cyan" 
                : "bg-brand-card/90 border-brand-yellow text-brand-yellow"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${notification.type === "success" ? "bg-brand-cyan" : "bg-brand-yellow"} animate-pulse`} />
            <span className="font-semibold text-sm tracking-wide">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Call to Action Header Bar */}
      <div className="w-full bg-brand-slate/85 border-b border-white/5 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          
          {/* Logo with CMYK theme and Peruvian outline */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-brand-key border border-white/10 shadow-lg group overflow-hidden">
              {/* Decorative CMYK bars */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-yellow" />
              <div className="relative z-10 font-black text-xs text-center flex flex-col leading-none">
                <span className="text-brand-cyan font-bold tracking-tight">C</span>
                <span className="text-brand-magenta font-bold tracking-tight">M</span>
                <span className="text-brand-yellow font-bold tracking-tight">Y</span>
              </div>
              <div className="absolute inset-0 bg-brand-cyan opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </div>
            
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-lg font-black tracking-tight text-white uppercase sm:text-xl">
                  Giga<span className="bg-gradient-to-r from-brand-cyan to-brand-magenta bg-clip-text text-transparent">Print</span>
                </h1>
                <span className="text-[9px] font-semibold text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Perú
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-mono tracking-widest hidden sm:block">IMPULSO PUBLICITARIO GRAN FORMATO</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-brand-key/60 p-1 rounded-xl border border-white/5">
            <button 
              onClick={() => { setActiveTab("services"); }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === "services" ? "bg-brand-card text-brand-cyan shadow-sm border border-white/5" : "text-gray-400 hover:text-white"}`}
            >
              Servicios en Perú
            </button>
            <button 
              onClick={() => { setActiveTab("calculator"); }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === "calculator" ? "bg-brand-card text-brand-cyan shadow-sm border border-white/5" : "text-gray-400 hover:text-white"}`}
            >
              Cotizador Digital
            </button>
            <button 
              onClick={() => { setActiveTab("simulator"); }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === "simulator" ? "bg-brand-card text-brand-cyan shadow-sm border border-white/5" : "text-gray-400 hover:text-white"}`}
            >
              Simulador Publicitario
            </button>
            <button 
              onClick={() => { setActiveTab("portfolio"); }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === "portfolio" ? "bg-brand-card text-brand-cyan shadow-sm border border-white/5" : "text-gray-400 hover:text-white"}`}
            >
              Portafolio de Obras
            </button>
            <button 
              onClick={() => { setActiveTab("faq"); }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === "faq" ? "bg-brand-card text-brand-cyan shadow-sm border border-white/5" : "text-gray-400 hover:text-white"}`}
            >
              Preguntas
            </button>
          </nav>

          {/* Fast Contact and Quick Tools */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setAdminOpen(!adminOpen)}
              className="p-2 rounded-xl bg-brand-card/50 hover:bg-brand-card border border-white/5 text-gray-400 hover:text-brand-yellow transition"
              title="Historial de Cotizaciones"
            >
              <Settings className="w-4 h-4" />
            </button>
            
            <a 
              href="https://wa.me/51987654321?text=Hola%20quiero%20hacer%20una%20consulta%20de%20gigantografias%20urgente" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 font-bold text-xs tracking-wide text-white transition shadow-lg shadow-green-900/20 active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5 fill-white" />
              <span className="hidden sm:inline">WhatsApp Express</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button 
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="lg:hidden p-2 rounded-xl bg-brand-card border border-white/10 text-white hover:bg-brand-slate transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full bg-brand-slate border-b border-white/10 overflow-hidden lg:hidden z-30 relative"
          >
            <div className="px-4 pt-2 pb-6 space-y-2.5">
              <button 
                onClick={() => { setActiveTab("services"); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${activeTab === "services" ? "bg-brand-card text-brand-cyan" : "text-gray-300"}`}
              >
                <span>Catálogo de Servicios en Perú</span>
                <CheckCircle2 className="w-4 h-4 opacity-50" />
              </button>
              <button 
                onClick={() => { setActiveTab("calculator"); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${activeTab === "calculator" ? "bg-brand-card text-brand-cyan" : "text-gray-300"}`}
              >
                <span>Calcular Precios S/. (IGV)</span>
                <Calculator className="w-4 h-4 opacity-50" />
              </button>
              <button 
                onClick={() => { setActiveTab("simulator"); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${activeTab === "simulator" ? "bg-brand-card text-brand-cyan" : "text-gray-300"}`}
              >
                <span>Simulador de Fachadas en Vivo</span>
                <Eye className="w-4 h-4 opacity-50" />
              </button>
              <button 
                onClick={() => { setActiveTab("portfolio"); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${activeTab === "portfolio" ? "bg-brand-card text-brand-cyan" : "text-gray-300"}`}
              >
                <span>Portafolio de Obras Recientes</span>
                <Briefcase className="w-4 h-4 opacity-50" />
              </button>
              <button 
                onClick={() => { setActiveTab("faq"); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${activeTab === "faq" ? "bg-brand-card text-brand-cyan" : "text-gray-300"}`}
              >
                <span>Preguntas Frecuentes FAQ</span>
                <HelpCircle className="w-4 h-4 opacity-50" />
              </button>

              <div className="pt-4 border-t border-white/5 flex flex-col gap-2.5">
                <div className="text-xs text-gray-400 font-mono px-4">CENTRO ADHERIDO EN LIMA METROPOLITANA</div>
                <div className="flex items-center gap-2 text-xs text-white px-4">
                  <MapPin className="w-4 h-4 text-brand-magenta" />
                  <span>Taller Principal: Calle Las Camelias 452, Lince / San Isidro</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header Presentation */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 border-b border-white/5">
        
        {/* Glow Spheres for modern style */}
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] rounded-full bg-brand-magenta/5 blur-[150px] pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full bg-brand-yellow/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Visual Title Left */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-card border border-white/10 mb-6 animate-pulse">
                <span className="flex h-2 w-2 rounded-full bg-brand-cyan" />
                <span className="text-xs font-semibold tracking-wide text-gray-300">
                  Impresión Express desde S/ 15 la lona
                </span>
                <span className="text-[10px] text-brand-yellow font-mono font-bold bg-brand-yellow/10 px-1.5 py-0.5 rounded">RUC 100% REGISTRADO</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                IMPACTO VISUAL EN <br/>
                <span className="bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-yellow bg-clip-text text-transparent italic">
                  FORMATO GIGANTE
                </span>
              </h1>
              
              <p className="mt-6 text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
                Especialistas en gigantografías, viniles decorativos, letras 3D acrílicas y letreros luminosos con tecnología fotométrica LED. Diseñamos para marcas líderes en todo el Perú con despachos inmediatos.
              </p>

              {/* Peruvian-specific badges */}
              <div className="mt-8 flex flex-wrap gap-3 items-center text-xs text-gray-400 font-mono">
                <div className="flex items-center gap-1.5 bg-brand-slate/80 px-3 py-2 rounded-lg border border-white/5">
                  <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                  <span>Entrega Express 2h</span>
                </div>
                <div className="flex items-center gap-1.5 bg-brand-slate/80 px-3 py-2 rounded-lg border border-white/5">
                  <Truck className="w-3.5 h-3.5 text-brand-magenta" />
                  <span>Envíos Shalom y Olva</span>
                </div>
                <div className="flex items-center gap-1.5 bg-brand-slate/80 px-3 py-2 rounded-lg border border-white/5">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Normatividad INDECI</span>
                </div>
              </div>

              {/* Primary Call to Action buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => {
                    setActiveTab("calculator");
                    document.getElementById("tab-view-container")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-cyan to-brand-cyan/80 text-brand-key font-bold rounded-xl shadow-xl shadow-brand-cyan/10 hover:shadow-brand-cyan/20 transition hover:scale-[1.02] active:scale-95 text-sm"
                >
                  <Calculator className="w-4 h-4 text-brand-key stroke-[2.5px]" />
                  Cotizador en Soles S/.
                </button>

                <button 
                  onClick={() => {
                    setActiveTab("simulator");
                    document.getElementById("tab-view-container")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-brand-card hover:bg-brand-card/80 border border-white/10 text-white font-bold rounded-xl transition hover:scale-[1.02] active:scale-95 text-sm"
                >
                  <Eye className="w-4 h-4 text-brand-magenta" />
                  Simulador de Diseño en Vivo
                </button>
              </div>

              {/* Tiny footer trust stats for Peruvian confidence */}
              <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {WORKSHOP_STATS.map((stat, idx) => (
                  <div key={idx}>
                    <p className="text-xl sm:text-2xl font-black text-white">{stat.value}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 font-mono tracking-wider uppercase mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Mockups Right Side */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/10 to-brand-magenta/10 rounded-3xl filter blur-xl transform scale-95" />
              
              <div className="relative bg-brand-card rounded-3xl border border-white/10 p-4 shadow-2xl overflow-hidden group">
                
                {/* Visual Header with Mock Printer Controls */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 font-mono text-[10px] text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <span className="ml-2 font-bold text-gray-400">PLOTTER_EMERGENCIA_ONLINE</span>
                  </div>
                  <div>VITE_CMYK_COLOR_MATCH</div>
                </div>

                {/* Simulated Printer Slide preview */}
                <div className="relative h-64 sm:h-80 bg-black rounded-xl overflow-hidden flex flex-col justify-end p-6 border border-white/5">
                  <img 
                    src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1200" 
                    alt="Banners Publicitarios" 
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-key via-brand-key/40 to-transparent" />
                  
                  {/* Holographic interface decoration over the printer */}
                  <div className="relative text-left">
                    <span className="px-2 py-1 bg-brand-magenta text-white font-mono text-[9px] font-bold rounded uppercase tracking-wider mb-2 inline-block">
                      Taller Activo - Lima
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Impresora Industrial Mimaki 3.2m</h3>
                    <p className="text-xs text-gray-300 mt-1">Calidad de inyección fotográfica de 1440 DPI reales.</p>
                  </div>

                  {/* Dynamic overlay with Peruvian target label */}
                  <div className="absolute top-4 right-4 bg-brand-key/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-right">
                    <p className="text-[8px] text-gray-500 font-mono leading-none">RUC JURÍDICO</p>
                    <p className="text-xs text-brand-cyan font-bold font-mono">20784931048</p>
                  </div>
                </div>

                {/* CMYK Ink Cartridge levels simulated aesthetically */}
                <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-4 gap-2 text-center text-[10px] font-mono">
                  <div>
                    <div className="h-1.5 bg-brand-cyan rounded-full mb-1" />
                    <span className="text-gray-400">Cyan: 98%</span>
                  </div>
                  <div>
                    <div className="h-1.5 bg-brand-magenta rounded-full mb-1" />
                    <span className="text-gray-400">Mage: 94%</span>
                  </div>
                  <div>
                    <div className="h-1.5 bg-brand-yellow rounded-full mb-1" />
                    <span className="text-gray-400">Yell: 99%</span>
                  </div>
                  <div>
                    <div className="h-1.5 bg-black border border-white/25 rounded-full mb-1" />
                    <span className="text-gray-400">Key: 100%</span>
                  </div>
                </div>

                {/* Sub-quote helper bubble */}
                <div className="mt-4 bg-brand-key p-3 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-brand-cyan" />
                    <span className="text-gray-300">¿Quieres ver cómo quedará tu marca?</span>
                  </div>
                  <button 
                    onClick={() => { setActiveTab("simulator"); document.getElementById("tab-view-container")?.scrollIntoView({ behavior: "smooth" }); }}
                    className="text-brand-cyan font-bold hover:underline inline-flex items-center gap-1"
                  >
                    Probar Simulador &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Tab Container Area */}
      <section id="tab-view-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-20">
        
        {/* Modern Tab Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-white/5 pb-8 mb-10">
          <button 
            onClick={() => setActiveTab("services")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition duration-300 ${activeTab === "services" ? "bg-gradient-to-r from-brand-cyan to-brand-cyan/80 text-brand-key shadow-lg shadow-brand-cyan/10" : "bg-brand-card hover:bg-brand-slate border border-white/5 text-gray-300"}`}
          >
            <Layers className="w-4 h-4" />
            1. Catálogo & Servicios
          </button>

          <button 
            onClick={() => setActiveTab("calculator")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition duration-300 ${activeTab === "calculator" ? "bg-gradient-to-r from-brand-cyan to-brand-cyan/80 text-brand-key shadow-lg shadow-brand-cyan/10" : "bg-brand-card hover:bg-brand-slate border border-white/5 text-gray-300"}`}
          >
            <Calculator className="w-4 h-4" />
            2. Cotizador Personalizado S/.
          </button>

          <button 
            onClick={() => setActiveTab("simulator")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition duration-300 ${activeTab === "simulator" ? "bg-gradient-to-r from-brand-cyan to-brand-cyan/80 text-brand-key shadow-lg shadow-brand-cyan/10" : "bg-brand-card hover:bg-brand-slate border border-white/5 text-gray-300"}`}
          >
            <Eye className="w-4 h-4" />
            3. Simulador de Letreros & Viniles
          </button>

          <button 
            onClick={() => setActiveTab("portfolio")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition duration-300 ${activeTab === "portfolio" ? "bg-gradient-to-r from-brand-cyan to-brand-cyan/80 text-brand-key shadow-lg shadow-brand-cyan/10" : "bg-brand-card hover:bg-brand-slate border border-white/5 text-gray-300"}`}
          >
            <Briefcase className="w-4 h-4" />
            4. Portafolio & Casos
          </button>

          <button 
            onClick={() => setActiveTab("faq")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition duration-300 ${activeTab === "faq" ? "bg-gradient-to-r from-brand-cyan to-brand-cyan/80 text-brand-key shadow-lg shadow-brand-cyan/10" : "bg-brand-card hover:bg-brand-slate border border-white/5 text-gray-300"}`}
          >
            <HelpCircle className="w-4 h-4" />
            5. Preguntas Frecuentes
          </button>
        </div>

        {/* TAB 1: SERVICES DIRECTORY */}
        {activeTab === "services" && (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-black text-white">NUESTRO PORTAFOLIO DE SOLUCIONES</h2>
              <p className="mt-4 text-gray-400">
                Ofrecemos impresión en sustrato rígido, flexible, transparente y backlight directo para interiores y exteriores. Selecciona un servicio para pre-cargar el cotizador.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((srv) => (
                <div 
                  key={srv.id}
                  className="bg-brand-card hover:bg-brand-card/90 rounded-2xl border border-white/10 overflow-hidden flex flex-col hover:border-brand-cyan/45 transition-all duration-300 shadow-xl group"
                >
                  {/* Service Image with Unsplash/picsum high res */}
                  <div className="relative h-48 overflow-hidden bg-brand-slate">
                    <img 
                      src={srv.image} 
                      alt={srv.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent" />
                    
                    {srv.popular && (
                      <span className="absolute top-4 right-4 bg-gradient-to-r from-brand-cyan to-brand-magenta text-brand-key text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-widest shadow">
                        Más Solicitado
                      </span>
                    )}

                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <span className="p-2 rounded-lg bg-brand-key/80 backdrop-blur-md border border-white/10 text-brand-cyan">
                        {srv.id === "gigantografia" && <ImageIcon className="w-4 h-4" />}
                        {srv.id === "viniles" && <Sparkles className="w-4 h-4" />}
                        {srv.id === "letreros" && <Moon className="w-4 h-4" />}
                        {srv.id === "senaleticas" && <AlertCircle className="w-4 h-4" />}
                        {srv.id !== "gigantografia" && srv.id !== "viniles" && srv.id !== "letreros" && <Building2 className="w-4 h-4" />}
                      </span>
                      <span className="text-xs font-mono bg-brand-key/80 backdrop-blur-md px-2 py-1 rounded border border-white/10 text-gray-300">
                        Bases desde S/. {srv.basePrice}
                      </span>
                    </div>
                  </div>

                  {/* Body information */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-brand-cyan transition">{srv.title}</h3>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{srv.shortDesc}</p>
                      
                      <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tipos de Material:</p>
                        <ul className="space-y-1 text-xs text-gray-300">
                          {srv.materials.map((m, idx) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                              <span>{m.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
                      <button 
                        onClick={() => handlePreFillCalculator(srv)}
                        className="flex-1 py-2.5 rounded-xl bg-brand-cyan text-brand-key font-bold text-xs hover:bg-brand-cyan/90 transition shadow-md hover:shadow-brand-cyan/10 active:scale-95 text-center flex items-center justify-center gap-1.5"
                      >
                        <Calculator className="w-3.5 h-3.5" />
                        Ajustar & Cotizar
                      </button>

                      <button 
                        onClick={() => {
                          setCalcService(srv);
                          setCalcMaterial(srv.materials[0]);
                          setActiveTab("simulator");
                          triggerNotification(`Materiales de ${srv.title} listos para el Simulador`, "info");
                        }}
                        className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition active:scale-95"
                        title="Simular en fachada"
                      >
                        <Eye className="w-4 h-4 text-brand-magenta" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Banner info alert de RUC, IGV y Facturas */}
            <div className="mt-14 bg-gradient-to-r from-brand-slate to-brand-card rounded-2xl border border-white/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-cyan/10 border border-brand-cyan/20 rounded-xl text-brand-cyan hidden sm:block">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">¿Eres una Empresa o Emprendimiento Corporativo?</h4>
                  <p className="text-gray-400 text-sm mt-1 max-w-2xl">
                    Ofrecemos emisión oficial de Facturas electrónicas con RUC 20 habilitado ante SUNAT, órdenes de compra formales, entrega a obras con seguros SCTR vigentes e instalación con andamios de seguridad.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => { setActiveTab("calculator"); }}
                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-brand-cyan font-bold text-xs tracking-wider uppercase transition whitespace-nowrap active:scale-95"
              >
                Ir a cotizador de facturas
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: DETAILED CALCULATOR WITH REAL MATH */}
        {activeTab === "calculator" && (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-black text-white">COTIZADOR VIRTUAL TRANSPARENTE</h2>
              <p className="mt-3 text-gray-400">
                Selecciona tu servicio, introduce los metros requeridos, agrega acabados, ¡y obtén el presupuesto en tiempo real en Soles Peruanos (S/.)!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Form inputs left card */}
              <div className="bg-brand-card rounded-2xl border border-white/10 p-6 sm:p-8 lg:col-span-7 space-y-6">
                
                {/* step 1 heading */}
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                  <span className="w-6 h-6 rounded-full bg-brand-cyan text-brand-key font-black text-xs flex items-center justify-center">1</span>
                  <h3 className="font-bold text-white text-base">Estructura del Proyecto</h3>
                </div>

                {/* Service type selector */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Seleccionar Servicio Principal:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SERVICES.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => setCalcService(srv)}
                        className={`px-3 py-3 rounded-xl text-xs font-bold border transition text-left flex flex-col justify-between ${
                          calcService.id === srv.id 
                            ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan shadow" 
                            : "bg-brand-key/60 border-white/5 text-gray-300 hover:border-white/10"
                        }`}
                      >
                        <span className="opacity-70 text-[9px] font-mono block mb-1">SERVICIO</span>
                        <span className="truncate block">{srv.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specific material selection dropdown */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Selecciona la Calidad o Sustrato:</label>
                  <div className="relative">
                    <select
                      value={calcMaterial?.id || ""}
                      onChange={(e) => {
                        const sm = calcService.materials.find(m => m.id === e.target.value);
                        if (sm) setCalcMaterial(sm);
                      }}
                      className="w-full bg-brand-key border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-brand-cyan transition appearance-none"
                    >
                      {calcService.materials.map((mat) => (
                        <option key={mat.id} value={mat.id}>
                          {mat.name} — S/. {mat.pricePerSqm}/m²
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-400 italic">
                    💡 *Descripción:* {calcMaterial?.description}
                  </p>
                </div>

                {/* Dimensions selection section with range inputs */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-brand-cyan" />
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dimensiones en Metros</span>
                    </div>
                    <span className="text-xs font-mono bg-brand-key/80 text-brand-cyan border border-brand-cyan/20 px-2 py-0.5 rounded">
                      Área total: {sqm} m²
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Width input */}
                    <div className="space-y-2 bg-brand-key/40 p-4 rounded-xl border border-white/5">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-300 font-semibold">Ancho (Horizontal)</span>
                        <span className="font-bold font-mono text-brand-cyan">{calcWidth.toFixed(2)} m</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="12.0" 
                        step="0.1" 
                        value={calcWidth} 
                        onChange={(e) => setCalcWidth(parseFloat(e.target.value))}
                        className="w-full accent-brand-cyan h-1.5 rounded-lg appearance-none cursor-pointer bg-brand-slate"
                      />
                      <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                        <span>0.5 m</span>
                        <span>Medida recomendada</span>
                        <span>12.0 m</span>
                      </div>
                    </div>

                    {/* Height input */}
                    <div className="space-y-2 bg-brand-key/40 p-4 rounded-xl border border-white/5">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-300 font-semibold">Alto (Vertical)</span>
                        <span className="font-bold font-mono text-brand-cyan">{calcHeight.toFixed(2)} m</span>
                      </div>
                      <input 
                        type="range" 
                        min="0.5" 
                        max="5.0" 
                        step="0.1" 
                        value={calcHeight} 
                        onChange={(e) => setCalcHeight(parseFloat(e.target.value))}
                        className="w-full accent-brand-cyan h-1.5 rounded-lg appearance-none cursor-pointer bg-brand-slate"
                      />
                      <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                        <span>0.5 m</span>
                        <span>Formato máximo</span>
                        <span>5.0 m</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2: Finishes and options */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-brand-magenta text-white font-black text-xs flex items-center justify-center">2</span>
                    <h3 className="font-bold text-white text-base">Complementos & Acabados</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {calcService.finishes.map((fn) => (
                      <div 
                        key={fn.id}
                        onClick={() => handleFinishToggle(fn.id)}
                        className={`p-3.5 rounded-xl border text-left cursor-pointer transition flex items-start gap-3 ${
                          calcFinishes.includes(fn.id)
                            ? "bg-brand-magenta/10 border-brand-magenta text-white" 
                            : "bg-brand-key/40 border-white/5 text-gray-300 hover:border-white/10"
                        }`}
                      >
                        <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center transition border ${calcFinishes.includes(fn.id) ? "bg-brand-magenta border-brand-magenta" : "border-white/30"}`}>
                          {calcFinishes.includes(fn.id) && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold leading-tight">{fn.name}</p>
                          <p className="text-[10px] text-gray-400 mt-1 leading-normal">{fn.desc}</p>
                          <span className="inline-block mt-1.5 px-2 py-0.5 rounded font-mono text-[10px] font-bold text-brand-yellow bg-brand-yellow/10">
                            + S/. {fn.price}
                          </span>
                        </div>
                      </div>
                    ))}

                    {/* Creative design assistant layout options */}
                    <div
                      onClick={() => setCustomDesign(!customDesign)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition flex items-start gap-3 ${
                        customDesign
                          ? "bg-brand-cyan/10 border-brand-cyan text-white" 
                          : "bg-brand-key/40 border-white/5 text-gray-300 hover:border-white/10"
                      }`}
                    >
                      <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center transition border ${customDesign ? "bg-brand-cyan border-brand-cyan" : "border-white/30"}`}>
                        {customDesign && <Check className="w-3 h-3 text-brand-key" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold leading-tight text-brand-cyan">Diseño Personalizado de Contenido</p>
                        <p className="text-[10px] text-gray-400 mt-1 leading-normal">
                          ¿No tienes planos o archivos listos? Diseñamos el bosquejo de su propuesta comercial con revisiones ilimitadas por S/. 35.
                        </p>
                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded font-mono text-[10px] font-bold text-brand-yellow bg-brand-yellow/10">
                          + S/. 35
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3: Logistics & Dispatch */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-brand-yellow text-brand-key font-black text-xs flex items-center justify-center">3</span>
                    <h3 className="font-bold text-white text-base">Logística de Entrega (Perú)</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryType("taller")}
                      className={`p-3 px-4 rounded-xl text-xs font-bold border transition text-left flex items-center justify-between ${
                        deliveryType === "taller" 
                          ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan" 
                          : "bg-brand-key/60 border-white/5 text-gray-300 hover:border-white/10"
                      }`}
                    >
                      <div>
                        <p className="font-extrabold uppercase">Recojo en Taller (Gratis)</p>
                        <p className="text-[10px] text-gray-400 font-normal">Sede Lince presencial</p>
                      </div>
                      <MapPin className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryType("lima-regular")}
                      className={`p-3 px-4 rounded-xl text-xs font-bold border transition text-left flex items-center justify-between ${
                        deliveryType === "lima-regular" 
                          ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan" 
                          : "bg-brand-key/60 border-white/5 text-gray-300 hover:border-white/10"
                      }`}
                    >
                      <div>
                        <p className="font-extrabold uppercase">Lima metropolitana</p>
                        <p className="text-[10px] text-gray-400 font-normal">Servicio regular (+ S/. 25)</p>
                      </div>
                      <Truck className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryType("lima-expres")}
                      className={`p-3 px-4 rounded-xl text-xs font-bold border transition text-left flex items-center justify-between ${
                        deliveryType === "lima-expres" 
                          ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan" 
                          : "bg-brand-key/60 border-white/5 text-gray-300 hover:border-white/10"
                      }`}
                    >
                      <div>
                        <p className="font-extrabold uppercase">Despacho Express Lima</p>
                        <p className="text-[10px] text-gray-400 font-normal">Envío super rápido (+ S/. 45)</p>
                      </div>
                      <Clock className="w-4 h-4 text-brand-magenta animate-pulse" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryType("provincia")}
                      className={`p-3 px-4 rounded-xl text-xs font-bold border transition text-left flex items-center justify-between ${
                        deliveryType === "provincia" 
                          ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan" 
                          : "bg-brand-key/60 border-white/5 text-gray-300 hover:border-white/10"
                      }`}
                    >
                      <div>
                        <p className="font-extrabold uppercase">Envío a Provincias</p>
                        <p className="text-[10px] text-gray-400 font-normal">Flete de agencia (+ S/. 35)</p>
                      </div>
                      <Building2 className="w-4 h-4 text-brand-yellow" />
                    </button>
                  </div>

                  {/* Dynamic delivery inputs depending on type */}
                  {(deliveryType === "lima-regular" || deliveryType === "lima-expres") && (
                    <div className="p-4 bg-brand-slate rounded-xl border border-white/5 space-y-2.5 animate-fadeIn">
                      <label className="text-xs font-mono text-gray-400 block uppercase">Distrito de Lima Metropolitana (Despacho):</label>
                      <input 
                        type="text"
                        value={clientDistrict}
                        onChange={(e) => setClientDistrict(e.target.value)}
                        placeholder="Ej. Miraflores, San Borja, Los Olivos, Ate..."
                        className="w-full bg-brand-key border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>
                  )}

                  {deliveryType === "provincia" && (
                    <div className="p-4 bg-brand-slate rounded-xl border border-white/5 grid grid-cols-2 gap-3 animate-fadeIn">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 block uppercase">Agencia en el terminal:</label>
                        <input 
                          type="text"
                          value={clientProvinceAgency}
                          onChange={(e) => setClientProvinceAgency(e.target.value)}
                          placeholder="Ej. Shalom, Olva, Marvisur..."
                          className="w-full bg-brand-key border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-400 block uppercase">Ciudad Destino:</label>
                        <input 
                          type="text" 
                          placeholder="Ej. Arequipa, Trujillo, Cusco..."
                          className="w-full bg-brand-key border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Real-time Order Summary right card */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                
                {/* Visual Scale Size Comparer - An incredibly premium visual component */}
                <div className="bg-brand-card rounded-2xl border border-white/10 p-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                    <span>Proporción de Escala Visual Real</span>
                    <span className="font-mono text-[10px] text-brand-cyan">Escala 1:35</span>
                  </h4>

                  {/* Interactive Proportional Canvas box */}
                  <div className="h-44 bg-brand-key rounded-xl border border-white/5 relative overflow-hidden flex items-end justify-center pb-2 px-4">
                    
                    {/* Horizontal dimension line labels */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1 text-[10px] font-mono text-gray-500">
                      <div>📐 {calcWidth.toFixed(1)}m x {calcHeight.toFixed(1)}m</div>
                      <div>📏 {sqm} m² de impresión</div>
                    </div>

                    {/* Proportional canvas representation base container */}
                    <div className="w-full h-full max-h-[130px] flex items-end justify-center gap-4 relative">
                      
                      {/* Car backdrop silhouette representing 4.2m width x 1.4m height */}
                      <div className="absolute left-4 bottom-0 w-[140px] h-10 border border-dotted border-white/10 rounded bg-white/[0.01] flex items-center justify-center text-[8px] font-mono text-gray-600">
                        Auto (4.2m x 1.4m)
                      </div>

                      {/* Human profile silhouette base height 1.7m */}
                      <div className="absolute right-6 bottom-0 w-8 h-16 border border-dashed border-brand-magenta/30 rounded bg-brand-magenta/[0.02] flex items-center justify-center text-[8px] font-mono text-brand-magenta leading-none text-center">
                        Persona<br/>(1.70m)
                      </div>

                      {/* User dynamic custom banner size */}
                      {/* Scale dynamically: calcWidth (max 12m) and calcHeight (max 5m) */}
                      <div 
                        style={{
                          width: `${Math.min(100, Math.max(20, (calcWidth / 6.0) * 100))}%`,
                          height: `${Math.min(85, Math.max(15, (calcHeight / 3.0) * 100))}%`,
                        }}
                        className="bg-gradient-to-tr from-brand-cyan/20 to-brand-cyan/5 border-2 border-brand-cyan rounded-lg relative flex items-center justify-center text-center transition-all duration-300 shadow-lg shadow-brand-cyan/10 z-10"
                      >
                        <div className="p-1 leading-none">
                          <p className="text-[10px] font-black font-mono text-brand-cyan">TU PROYECTO</p>
                          <p className="text-[9px] text-white font-mono">{calcWidth.toFixed(1)} x {calcHeight.toFixed(1)} m</p>
                        </div>
                        {/* Corners crop labels */}
                        <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-brand-cyan" />
                        <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-brand-cyan" />
                        <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-brand-cyan" />
                        <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-brand-cyan" />
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-500 font-sans mt-3 text-center">
                    *El recuadro cian muestra tu proyecto proporcional comparado con un auto mediano de Lima y un adulto estándar de 1.70 m.
                  </p>
                </div>

                {/* Subtotal cost calculation box card */}
                <div className="bg-brand-slate rounded-2xl border border-white/10 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-200">HOJA DE PRESUPUESTO</span>
                    <span className="font-mono text-[9px] text-gray-500">CORRECTO A JUNIO 2026</span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Servicio Básico Impresión:</span>
                      <span className="text-white font-semibold">S/. {rawMaterialTotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-400">Costo Acabados & Adicionales:</span>
                      <span className="text-white font-semibold">S/. {finishCostTotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-400">Logística de Despacho:</span>
                      {deliveryCost > 0 ? (
                        <span className="text-white font-semibold">+ S/. {deliveryCost.toFixed(2)}</span>
                      ) : (
                        <span className="text-green-400 font-bold">Gratis (En taller)</span>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-white/5 flex justify-between">
                      <span className="text-gray-300 font-semibold">Subtotal Neto:</span>
                      <span className="text-white font-bold font-mono">S/. {subtotalCost.toFixed(2)}</span>
                    </div>

                    {/* Tax configuration checkbox IGV */}
                    <div className="flex justify-between items-center bg-brand-key/80 p-2.5 rounded-lg border border-white/5 my-2">
                      <div className="flex items-center gap-1.5">
                        <input 
                          type="checkbox" 
                          id="calc-with-igv" 
                          checked={calcWithIgv}
                          onChange={(e) => setCalcWithIgv(e.target.checked)}
                          className="accent-brand-cyan"
                        />
                        <label htmlFor="calc-with-igv" className="text-[11px] font-bold text-gray-300 cursor-pointer">
                          Calcular IGV (+18%) Factura
                        </label>
                      </div>
                      <span className="font-mono text-[10px] text-gray-400">
                        {calcWithIgv ? `S/. ${igvTax.toFixed(2)}` : "Inafecto"}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-gray-400 font-mono font-bold leading-none">PRESUPUESTO TOTAL</p>
                        <p className="text-xs text-gray-500 mt-1">Sujeto a confirmación</p>
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-black text-white font-mono bg-gradient-to-r from-brand-cyan to-brand-magenta bg-clip-text text-transparent">
                          S/. {finalTotalCost.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Form inputs for client leads details prior WhatsApp dispatch */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <p className="text-xs flex items-center gap-1.5 text-brand-yellow font-bold">
                      <AlertCircle className="w-4 h-4 uppercase" />
                      <span>Ingresa tus datos de contacto:</span>
                    </p>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <input 
                        type="text" 
                        placeholder="Nombre Completo o Empresa"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="bg-brand-key border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-cyan"
                      />
                      <input 
                        type="tel" 
                        placeholder="Celular (987 ...)"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="bg-brand-key border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-cyan"
                      />
                    </div>
                  </div>

                  {/* Primary WhatsApp Direct Dispatch button and saving button */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      onClick={saveCurrentQuote}
                      className="py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs transition active:scale-95 text-center flex items-center justify-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5 text-brand-cyan" />
                      Guardar Cotización
                    </button>

                    <a
                      href={getWhatsAppURL()}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      onClick={() => {
                        if (!clientName) {
                          // Allow dispatching but log warning
                          triggerNotification("Enviando cotización. Intenta guardar la cotización añadiendo tu nombre la próxima vez.", "info");
                        } else {
                          saveCurrentQuote();
                        }
                      }}
                      className="py-3 px-4 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-xs tracking-wider uppercase shadow-xl transition active:scale-95 text-center flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5 fill-white" />
                      Enviar a WhatsApp
                    </a>
                  </div>

                  <p className="text-center text-[10px] text-gray-500 font-mono">
                    *Al hacer clic se generará un mensaje automático a nuestro WhatsApp con todos tus requerimientos exactos para procesar la orden inmediatamente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: THE HIGH-TECH DESIGN SIMULATOR PREVIEWER */}
        {activeTab === "simulator" && (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan font-mono text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                Espacio Interactivo
              </span>
              <h2 className="text-3xl font-black text-white">SIMULADOR EN TIEMPO REAL</h2>
              <p className="mt-3 text-gray-400">
                Visualiza cómo se verá tu diseño final. Puedes escribir el texto de tu letrero luminoso con efecto de brillo de neón, o arrastrar tu propio logotipo PNG en archivo listo y proyectarlo sobre fachadas reales en el Perú.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Simulator settings left side controller card */}
              <div className="lg:col-span-5 bg-brand-card rounded-2xl border border-white/10 p-6 space-y-6">
                
                {/* Control Title */}
                <h4 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-3 flex items-center justify-between">
                  <span>Asistente de Fotomontaje</span>
                  <Settings className="w-4 h-4 text-brand-cyan" />
                </h4>

                {/* Select Backdrop background */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">1. Escenario de Fondo:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(backdrops).map(([key, config]) => (
                      <button
                        key={key}
                        onClick={() => setSimBackdrop(key as any)}
                        className={`p-3 rounded-xl text-left border transition ${
                          simBackdrop === key 
                            ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan font-bold" 
                            : "bg-brand-key/60 border-white/5 text-gray-300 hover:border-white/10"
                        }`}
                      >
                        <span className="text-[9px] font-mono block opacity-60">ESCENARIO</span>
                        <span className="text-xs truncate block mt-0.5">{config.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-400 italic">
                    📱 *Entorno:* {backdrops[simBackdrop].description}
                  </p>
                </div>

                {/* Option toggle: Custom Text or Image Logo Upload */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">2. Tipo de Contenido a Proyectar:</label>
                  </div>

                  {/* Input form custom text */}
                  <div className="space-y-3 p-4 bg-brand-key/60 rounded-xl border border-white/5">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">Escribir Texto del Anuncio:</span>
                      <input 
                        type="text"
                        value={simText}
                        onChange={(e) => setSimText(e.target.value)}
                        placeholder="Escribe tu marca..."
                        className="w-full bg-brand-key border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white uppercase tracking-wider"
                      />
                    </div>

                    {/* Styling customization buttons for text */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-gray-500 uppercase">Tipografía:</span>
                        <select 
                          value={simFont}
                          onChange={(e) => setSimFont(e.target.value)}
                          className="w-full bg-brand-key border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white"
                        >
                          <option value="font-sans">Outfit Sans Moderna</option>
                          <option value="font-mono">JetBrains Tech Mono</option>
                          <option value="font-serif">Serif Elegante</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-gray-500 uppercase">Color LED Brillo:</span>
                        <select 
                          value={simTextColor}
                          onChange={(e) => setSimTextColor(e.target.value)}
                          className="w-full bg-brand-key border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white"
                        >
                          <option value="#00F0FF">Celeste Cyan LED</option>
                          <option value="#FF007A">Fucsia Magenta LED</option>
                          <option value="#FFD600">Amarillo Neón LED</option>
                          <option value="#34D399">Verde Esmeralda</option>
                          <option value="#FFFFFF">Blanco Neutro</option>
                        </select>
                      </div>
                    </div>

                    {/* Neon Glow Toggle Switch */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <label className="text-[11px] font-bold text-gray-300">Glow (Retroiluminación LED encendida):</label>
                      <button 
                        onClick={() => setSimGlow(!simGlow)}
                        className={`w-10 h-6 rounded-full p-1 transition-all duration-300 ${simGlow ? "bg-brand-cyan" : "bg-white/10"}`}
                      >
                        <div className={`w-4 h-4 rounded-full bg-brand-key transition-all duration-300 ${simGlow ? "translate-x-4" : "translate-x-0"}`} />
                      </button>
                    </div>
                  </div>

                  {/* Drag & Drop File uploader for custom PNG logos */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">3. O Proyecta tu Logotipo (Opcional):</span>
                    
                    <div 
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-4 text-center transition flex flex-col items-center justify-center ${
                        isDragging ? "bg-brand-cyan/10 border-brand-cyan" : "border-white/10 bg-brand-key/25"
                      }`}
                    >
                      <Upload className={`w-8 h-8 ${simUploadedImage ? "text-brand-magenta" : "text-brand-cyan"} mb-2 animate-bounce`} />
                      
                      {simUploadedImage ? (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-green-400">Archivo de Diseño Cargado Correctamente</p>
                          <button 
                            onClick={removeSimImage}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] text-red-400 bg-red-400/10 rounded hover:bg-red-400/20 transition"
                          >
                            <Trash2 className="w-3 h-3" />
                            Quitar Imagen
                          </button>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-bold text-gray-300">Arrastra tu logotipo aquí (PNG sin fondo recomendado)</p>
                          <p className="text-[10px] text-gray-500 font-mono mt-1">O haz clic para seleccionar archivo</p>
                          
                          <input 
                            type="file"
                            accept="image/*"
                            id="sim-image-file"
                            onChange={handleSimImageUpload}
                            className="hidden"
                          />
                          <label 
                            htmlFor="sim-image-file"
                            className="mt-3 inline-block px-3 py-1.5 bg-brand-card hover:bg-brand-slate border border-white/10 text-white rounded-lg text-xs font-bold cursor-pointer"
                          >
                            Seleccionar Archivo
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Positioning controls when image/text are active */}
                  <div className="pt-4 border-t border-white/5 space-y-4">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">4. Ajustes de Proyección:</span>

                    {/* Scale Size Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Tamaño del Letrero/Logo:</span>
                        <span className="font-bold text-brand-cyan font-mono">{simImageScale}%</span>
                      </div>
                      <input 
                        type="range"
                        min="10"
                        max="140"
                        value={simImageScale}
                        onChange={(e) => setSimImageScale(parseInt(e.target.value))}
                        className="w-full accent-brand-cyan h-1"
                      />
                    </div>

                    {/* Y position offset slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Desplazar Vertical (Y):</span>
                        <span className="font-bold text-brand-cyan font-mono">{simImageY}px</span>
                      </div>
                      <input 
                        type="range"
                        min="-120"
                        max="120"
                        value={simImageY}
                        onChange={(e) => setSimImageY(parseInt(e.target.value))}
                        className="w-full accent-brand-cyan h-1"
                      />
                    </div>

                    {/* Width Opacity Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Opacidad / Transparencia:</span>
                        <span className="font-bold text-brand-cyan font-mono">{simOpacity}%</span>
                      </div>
                      <input 
                        type="range"
                        min="20"
                        max="100"
                        value={simOpacity}
                        onChange={(e) => setSimOpacity(parseInt(e.target.value))}
                        className="w-full accent-brand-cyan h-1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sandbox preview screen visual rendering right side */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Simulated Facade Sandbox Screen Container */}
                <div className="relative aspect-video rounded-2xl bg-black border border-white/10 shadow-2xl overflow-hidden group">
                  
                  {/* Real-time Backdrop */}
                  <img 
                    src={backdrops[simBackdrop].url} 
                    alt="Backdrop visual" 
                    className="w-full h-full object-cover select-none pointer-events-none transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Dark night dimmer filter overlay on nighttime backdrop */}
                  {simBackdrop === "nocturno" && (
                    <div className="absolute inset-0 bg-black/45 mix-blend-multiply transition duration-700" />
                  )}

                  {/* Simulated neon glows or shadows inside */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

                  {/* PROJECTIONS ELEMENT - Absolute center */}
                  <div 
                    style={{
                      transform: `translate(${simImageX}px, ${simImageY}px) scale(${simImageScale / 100})`,
                      opacity: simOpacity / 100,
                    }}
                    className="absolute inset-0 flex items-center justify-center transition-transform duration-100 ease-out pointer-events-none filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)]"
                  >
                    
                    {/* CASE 1: Client uploaded their custom transparent PNG logo artwork */}
                    {simUploadedImage ? (
                      <div className="relative group/logo">
                        <img 
                          src={simUploadedImage} 
                          alt="Custom pre-visualizer logo artwork source" 
                          style={{
                            filter: simGlow ? `drop-shadow(0 0 16px ${simTextColor}) drop-shadow(0 0 45px ${simTextColor}40)` : "none"
                          }}
                          className="max-h-36 sm:max-h-48 max-w-[280px] sm:max-w-[420px] object-contain select-none"
                          referrerPolicy="no-referrer"
                        />
                        {/* Interactive glow center anchor */}
                        {simGlow && (
                          <div 
                            style={{ backgroundColor: simTextColor }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-20 rounded-full blur-[70px] opacity-25 -z-10 pointer-events-none"
                          />
                        )}
                      </div>
                    ) : (
                      /* CASE 2: Text preview mode */
                      <div className="text-center select-none p-4 rounded-xl">
                        <p 
                          style={{
                            color: simTextColor,
                            textShadow: simGlow 
                              ? `0 0 6px ${simTextColor}, 0 0 18px ${simTextColor}, 0 0 45px ${simTextColor}, 0 0 80px ${simTextColor}44` 
                              : "0 2px 8px rgba(0,0,0,0.9)"
                          }}
                          className={`text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-wider ${simFont} leading-none`}
                        >
                          {simText || "TU LETRERO"}
                        </p>
                        
                        {/* Letter glow bar decorative backing */}
                        {simGlow && (
                          <div 
                            style={{ backgroundColor: simTextColor }}
                            className="mx-auto w-3/4 h-1 rounded-full blur-[8px] opacity-40 mt-1"
                          />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Simulator calibration helper overlay tags */}
                  <div className="absolute bottom-4 left-4 bg-brand-key/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-gray-300">
                    <p className="text-[9px] text-gray-500 uppercase font-bold leading-none">Calibrador Activo</p>
                    <p className="mt-1 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                      <span>X: {simImageX} | Y: {simImageY}</span>
                    </p>
                  </div>

                  <div className="absolute top-4 right-4 bg-brand-key/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-center">
                    <p className="text-brand-magenta font-bold">FOTOMONTAJE VIRTUAL</p>
                  </div>
                </div>

                {/* Simulated order prompt from pre-rendered backdrop */}
                <div className="bg-brand-slate rounded-2xl border border-white/10 p-5 flex flex-col sm:flex-row items-center justify-between gap-5">
                  <div>
                    <h5 className="font-bold text-white text-sm">¿Te gusta cómo luce esta propuesta?</h5>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Exporta las dimensiones al cotizador o pulsa el botón para consultar fabricación formal para este letrero con iluminación LED.
                    </p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        // Pre-fill parameters of letreros or custom vinil based on backdrop
                        const targetService = simBackdrop === "mampara" ? SERVICES[1] : SERVICES[2]; // Viniles or Letreros
                        setCalcService(targetService);
                        setCalcMaterial(targetService.materials[0]);
                        setCalcWidth(3.0);
                        setCalcHeight(1.5);
                        setActiveTab("calculator");
                        triggerNotification(`Cargado en Cotizador: Propuesta de ${targetService.title}`, "info");
                      }}
                      className="px-4 py-2.5 rounded-xl bg-brand-cyan text-brand-key font-bold text-xs hover:bg-brand-cyan/90 transition active:scale-95"
                    >
                      Exportar a Cotizador &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PORTFOLIO WORKS PREVIEWER */}
        {activeTab === "portfolio" && (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-3xl font-black text-white">NUESTRAS IMPRESIONES EN EL PERÚ</h2>
              <p className="mt-3 text-gray-400">
                Explora proyectos reales confeccionados, rotulados e instalados de forma exitosa por nuestro taller en Lima Metropolitana y despachos a nivel nacional.
              </p>
            </div>

            {/* Portfolio Categories filter buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {uniquePortfolioCategories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setPortfolioFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    portfolioFilter === cat 
                      ? "bg-brand-magenta text-white font-black" 
                      : "bg-brand-card hover:bg-brand-slate text-gray-400 hover:text-white border border-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Portfolio Grid wrapper */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolio.map((item) => (
                <div 
                  key={item.id}
                  className="bg-brand-card rounded-2xl border border-white/10 overflow-hidden hover:border-brand-magenta/40 transition-all duration-300 flex flex-col group shadow-lg"
                >
                  <div className="relative h-56 overflow-hidden bg-brand-slate">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-card to-transparent" />
                    <span className="absolute bottom-4 left-4 bg-brand-key/90 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-[10px] font-mono text-gray-300">
                      📍 {item.location}
                    </span>
                    <span className="absolute top-4 right-4 bg-brand-magenta/95 px-2.5 py-1 rounded text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-white font-extrabold text-lg group-hover:text-brand-magenta transition">{item.title}</h4>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-gray-500 font-mono">Proyecto Concluido en Obra</span>
                      <button
                        onClick={() => {
                          // Search for the most relevant parent service to prefill
                          const service = SERVICES.find(s => s.title.toLowerCase().includes(item.category.toLowerCase().split(" ")[0])) || SERVICES[0];
                          handlePreFillCalculator(service);
                        }}
                        className="text-xs text-brand-cyan font-bold hover:underline flex items-center gap-1"
                      >
                        Cotizar Similar &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: FREQUENTLY ASKED QUESTIONS FAQ */}
        {activeTab === "faq" && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-white">CENTRO DE AYUDA Y SOPORTE INMEDIATO</h2>
              <p className="mt-3 text-gray-400">
                Todo lo que necesitas saber sobre formatos, materiales, tiempos express e instalación municipal en el Perú.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <details 
                  key={idx}
                  className="group bg-brand-card border border-white/10 rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden transition-all duration-300 hover:border-white/20"
                >
                  <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                    <span className="text-sm sm:text-base font-bold text-white group-hover:text-brand-cyan transition">
                      {faq.question}
                    </span>
                    <span className="p-1 rounded-lg bg-white/5 transition group-open:rotate-180 text-gray-400 hover:text-white">
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </summary>
                  <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Quick Consultation box with custom Peru form layout */}
            <div className="mt-14 bg-gradient-to-tr from-brand-card/70 to-brand-slate border border-white/10 rounded-2xl p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-bold text-white">¿Tienes un requerimiento de medida especial?</h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Si tu proyecto supera las dimensiones estándar o necesitas rotular un centro comercial entero en base a planos de obra, déjanos tu correo o presiona para recibir atención ejecutiva personalizada.
                  </p>
                  
                  <div className="mt-4 space-y-2 text-xs text-gray-300 font-mono">
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-cyan" />
                      <span>Atención corporativa: contacto@gigaprint.com.pe</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-magenta" />
                      <span>Teléfono Express: +51 (01) 489-3281</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Envíanos un Correo de Consulta:</span>
                  <input 
                    type="email" 
                    placeholder="Tu correo electrónico (Ej: info@empresa.pe)"
                    className="w-full bg-brand-key border border-white/10 rounded-xl px-4 py-3 text-xs text-white"
                  />
                  <textarea 
                    rows={2}
                    placeholder="Cuéntanos brevemente las medidas y material..."
                    className="w-full bg-brand-key border border-white/10 rounded-xl px-4 py-3 text-xs text-white"
                  />
                  <button 
                    onClick={() => triggerNotification("¡Gracias! Tu mensaje ha sido enviado. Nos contactaremos en menos de 1 hora.", "success")}
                    className="w-full py-3 bg-brand-magenta text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-magenta/90 transition shadow-lg shadow-brand-magenta/10 active:scale-95"
                  >
                    Enviar Mensaje Directo
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Persistence Log / Admin Console overlay panel */}
      {adminOpen && (
        <div className="w-full bg-brand-slate py-8 border-t border-b border-white/10 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-brand-yellow animate-spin" />
                <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Panel Historial de Cotizaciones Guardadas</h3>
              </div>
              <button 
                onClick={() => setAdminOpen(false)}
                className="p-1 px-3 bg-brand-card hover:bg-brand-slate rounded border border-white/10 text-xs text-gray-400 hover:text-white"
              >
                Cerrar Panel
              </button>
            </div>

            {savedQuotes.length === 0 ? (
              <div className="text-center py-8 text-xs text-gray-500 font-mono">
                No hay cotizaciones registradas localmente en este dispositivo de momento.
                <br/>
                Usa el botón "Guardar Cotización" en el Cotizador Digital para listar tus ofertas aquí.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                  <span>Listando las últimas {savedQuotes.length} cotizaciones de clientes</span>
                  <button 
                    onClick={clearSavedQuotes}
                    className="text-red-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Limpiar todo el Historial
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedQuotes.map((quote) => (
                    <div key={quote.id} className="bg-brand-card p-4 rounded-xl border border-white/10 text-xs space-y-2.5 font-mono">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-brand-magenta font-bold">{quote.id}</span>
                        <span className="text-gray-500 text-[10px]">{quote.date}</span>
                      </div>
                      
                      <div className="space-y-1 text-gray-300">
                        <p><strong className="text-gray-500">Cliente:</strong> {quote.client}</p>
                        <p><strong className="text-gray-500">Celular:</strong> {quote.phone}</p>
                        <p><strong className="text-gray-500">Servicio:</strong> {quote.service}</p>
                        <p><strong className="text-gray-500">Sustrato:</strong> {quote.material}</p>
                        <p><strong className="text-gray-500">Área:</strong> {quote.width} x {quote.height} m ({quote.sqm} m²)</p>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[10px] text-brand-cyan">Facturación Completa</span>
                        <span className="text-base font-black text-brand-yellow font-mono">S/. {quote.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Peruvian Locations & Trust Coverage Footer map layout */}
      <footer className="bg-brand-slate border-t border-white/5 pt-16 pb-8 relative z-10 mt-16 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Logo & description column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl text-white">Giga<span className="text-brand-cyan">Print</span></span>
              <span className="text-[9px] bg-brand-cyan/20 border border-brand-cyan/40 px-2 py-0.5 rounded text-brand-cyan font-bold uppercase">LIMA, PERÚ</span>
            </div>
            
            <p className="text-gray-400 text-xs leading-relaxed">
              La imprenta digital de mayor velocidad de producción y más altos estándares en gigantografías, vinilos e instalación de Lima. Soluciones seguras INDECI para comercios e industrias.
            </p>

            <div className="pt-3 flex gap-2.5">
              {/* Fake aesthetic social handles */}
              <span className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition cursor-pointer">FB</span>
              <span className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition cursor-pointer">IG</span>
              <span className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition cursor-pointer">YT</span>
            </div>
          </div>

          {/* Quick links header tabs shortcut column */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs">Secciones de la Página</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => { setActiveTab("services"); }} className="hover:text-brand-cyan transition">
                  Catálogo de Servicios Publicitarios
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("calculator"); }} className="hover:text-brand-cyan transition">
                  Cotizador de Medidas e IGV
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("simulator"); }} className="hover:text-brand-cyan transition">
                  Simulador de Brillo LED de Fachadas
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("portfolio"); }} className="hover:text-brand-cyan transition">
                  Portafolio de Obras Concluidas
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab("faq"); }} className="hover:text-brand-cyan transition">
                  Preguntas Frecuentes y Envíos
                </button>
              </li>
            </ul>
          </div>

          {/* Peruvian Terminal Delivery services coverage column */}
          <div className="space-y-4 col-span-1">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs">Soporte Logístico Nacional</h4>
            <p className="text-xs text-gray-400 leading-normal">
              Despachamos de lunes a sábado desde los terminales de Lima hacia todo el Perú. Retira con guía electrónica Shalom de inmediato.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-400">
              <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded text-center">SHALOM ENVIOS</div>
              <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded text-center">OLVA COURIER</div>
              <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded text-center">FLORES BUS</div>
              <div className="bg-white/[0.02] border border-white/5 p-1.5 rounded text-center">MARVISUR</div>
            </div>
          </div>

          {/* Sede central details column */}
          <div className="space-y-4">
            <h4 className="text-white font-extrabold tracking-wider uppercase text-xs">Ubicación y Contacto</h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-brand-cyan flex-shrink-0" />
                <span>
                  <strong>Sede Principal:</strong><br/>
                  Calle Las Camelias 452, Lince / San Isidro. Lima, Perú.<br/>
                  (Frente a estación Metropolitano - Javier Prado)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-magenta" />
                <span>Lunes a Sábado: 8:00 AM - 8:00 PM (Express)</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-brand-yellow" />
                <span>Atención Telefónica: +51 987 654 321</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating lower copyright block */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-12 border-t border-white/5 text-center text-xs text-gray-500 font-mono">
          <p>&copy; {new Date().getFullYear()} Imprenta Gigantografías Perú S.A.C. RUC 20784931048. Todos los derechos reservados.</p>
          <p className="mt-1 text-[10px] text-gray-600">Disiseñado bajo estándares de CMYK & Lona Termosellada sobre Cloud Native Services Perú.</p>
        </div>
      </footer>
    </div>
  );
}
