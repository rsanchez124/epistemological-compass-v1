import React, { useState } from 'react';
import { 
  Beaker, Settings, PenTool, Palette, 
  ShieldCheck, ArrowRight, Fingerprint, 
  Microscope, Layers, Zap, Activity, 
  Orbit, Search, Brain, Coins, Binary, Wrench,
  CheckCircle2, AlertTriangle, Skull, Eye,
  BrainCircuit, ScrollText, BookOpen, Scale, TrendingUp
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('engineering'); // Default a Ingeniería (Tesis)
  const [hoveredTab, setHoveredTab] = useState(null);
  const [xPhiMode, setXPhiMode] = useState(false);
  const [showLogic, setShowLogic] = useState(true);
  const [showTraditions, setShowTraditions] = useState(false);

  // Colores canónicos del diagrama (adaptados a neón para el modo oscuro)
  const colors = {
    science: { main: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/50', stroke: '#34d399' },
    engineering: { main: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/50', stroke: '#60a5fa' },
    design: { main: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/50', stroke: '#fbbf24' },
    art: { main: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/50', stroke: '#fb7185' },
    xphi: { main: 'text-purple-400', bg: 'bg-purple-600/10', border: 'border-purple-500', stroke: '#a855f7' },
    information: { main: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/50', stroke: '#22d3ee' },
    utility: { main: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/50', stroke: '#fb923c' },
    // Nuevos Nodos Mediadores
    philosophy: { main: 'text-fuchsia-300', bg: 'bg-fuchsia-400/10', border: 'border-fuchsia-400/50', stroke: '#e879f9' },
    economy: { main: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/50', stroke: '#facc15' },
    // Tradiciones
    analytic: { main: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/50', stroke: '#818cf8' },
    continental: { main: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/50', stroke: '#f87171' }
  };

  const content = {
    // --- IZQUIERDA: ANALÍTICO (CIENCIA + ING) ---
    science: {
      id: "science",
      title: "CIENCIA",
      coords: "NO (Noroeste) [Lado Analítico]",
      axis: "Percepción + Naturaleza",
      input: "Información",
      output: "Conocimiento",
      desc: "Observa y explica el mundo natural mediante método riguroso.",
      acp: {
        c: "Surgimiento del método empírico (Bacon) y la revisión por pares.",
        a: "Lógica: NA (Non-Applied). Busca verdad teórica (episteme), no utilidad inmediata.",
        p: "Provee la base epistémica fiable necesaria para la supervivencia."
      },
      xphi_audit: "La X-Phi audita si los conceptos teóricos ('causa', 'tiempo') son consistentes con la cognición."
    },
    engineering: {
      id: "engineering",
      title: "INGENIERÍA",
      coords: "SO (Suroeste) [Lado Analítico]",
      axis: "Producción + Naturaleza",
      input: "Conocimiento",
      output: "Utilidad",
      desc: "Aplica el conocimiento para resolver problemas (Foco de Tesis).",
      acp: {
        c: "Revolución Industrial: la episteme se vuelve techné operativa.",
        a: "Lógica: A (Applied). Conocimiento → Utilidad. Riesgo: Eficiencia ciega sin ética.",
        p: "Transforma el entorno físico. Requiere VSD para no dañar el tejido social."
      },
      xphi_audit: "Valida empíricamente los dilemas éticos en la aplicación técnica (ej. sesgos en IA)."
    },
    
    // --- DERECHA: CONTINENTAL (ARTE + DISEÑO) ---
    art: {
      id: "art",
      title: "ARTE",
      coords: "NE (Noreste) [Lado Creativo]",
      axis: "Percepción + Cultura",
      input: "Comportamiento",
      output: "Información",
      desc: "Cuestiona la realidad y genera nueva percepción cultural.",
      acp: {
        c: "Vanguardias: El arte no representa, hace visible (Klee).",
        a: "Lógica: NA (Non-Applied). Explora mundos posibles no actualizados.",
        p: "Mantiene el sistema abierto al caos creativo, evitando dogmas."
      },
      xphi_audit: "Investiga la universalidad (o no) de las intuiciones estéticas y conceptuales."
    },
    design: {
      id: "design",
      title: "DISEÑO",
      coords: "SE (Sureste) [Lado Creativo]",
      axis: "Producción + Cultura",
      input: "Utilidad",
      output: "Comportamiento",
      desc: "Maximiza la función y la experiencia humana.",
      acp: {
        c: "Bauhaus: La forma sigue a la función, pero moldea la conducta.",
        a: "Lógica: A (Applied). Utilidad → Comportamiento. Significado en el uso.",
        p: "Humaniza la tecnología para reducir la fricción cognitiva."
      },
      xphi_audit: "Estudia la 'affordance' y cómo la mente percibe intuitivamente la función."
    },

    // --- POLOS VERTICALES ---
    information: {
      id: "information",
      title: "INFORMACIÓN",
      coords: "Norte (Polo Especulativo)",
      axis: "Datos Puros / Input",
      input: "Arte",
      output: "Ciencia",
      desc: "El estado de latencia de los datos antes de convertirse en conocimiento.",
      acp: {
        c: "Shannon (1948): Teoría de la Información. Reducción de incertidumbre.",
        a: "Lógica: NA (Non-Applied). Es descriptiva o expresiva, pre-instrumental.",
        p: "Sin información, el ciclo se detiene. Es el combustible de la percepción."
      },
      xphi_audit: "¿Cómo distinguimos intuitivamente entre 'ruido' y 'dato relevante'?"
    },
    utility: {
      id: "utility",
      title: "UTILIDAD",
      coords: "Sur (Polo Pragmático)",
      axis: "Valor Funcional / Output",
      input: "Ingeniería",
      output: "Diseño",
      desc: "El valor instrumental derivado de la transformación de la naturaleza.",
      acp: {
        c: "Utilitarismo (Bentham/Mill): Lo bueno es lo útil/placentero.",
        a: "Lógica: A (Applied). Teleología pura. El fin último de la técnica.",
        p: "Peligro: Reducir toda la vida humana a métricas de eficiencia (Tesis VSD)."
      },
      xphi_audit: "Estudio experimental de cómo variamos nuestros juicios utilitarios bajo estrés."
    },

    // --- NODOS MEDIADORES (CENTRO) ---
    philosophy: {
      id: "philosophy",
      title: "FILOSOFÍA",
      coords: "Centro Superior",
      axis: "Mediación Teórica (NA)",
      input: "Información",
      output: "Conceptos",
      desc: "La disciplina arquitectónica que estructura los conceptos antes de su aplicación.",
      acp: {
        c: "De Platón a Kant: La búsqueda de las condiciones de posibilidad.",
        a: "Lógica: NA (Non-Applied). No busca 'servir' (útil), sino 'entender' (verdad).",
        p: "Sin filosofía, la ciencia es ciega y el arte es mudo."
      },
      xphi_audit: "¿Son los problemas filosóficos meros enredos lingüísticos (Wittgenstein)?"
    },
    economy: {
      id: "economy",
      title: "ECONOMÍA",
      coords: "Centro Inferior",
      axis: "Mediación Práctica (A)",
      input: "Utilidad",
      output: "Valor de Cambio",
      desc: "La disciplina que gestiona la escasez y asigna valor a la producción técnica.",
      acp: {
        c: "Oikos (Hogar) + Nomos (Ley). De Aristóteles a Adam Smith.",
        a: "Lógica: A (Applied). Maximización de beneficios y distribución.",
        p: "Riesgo: Colonización del mundo de la vida por la lógica de mercado."
      },
      xphi_audit: "Economía Conductual: ¿Somos realmente agentes racionales?"
    },

    // --- NÚCLEO ---
    xphi: {
      id: "xphi",
      title: "LENTE X-PHI",
      coords: "META-NIVEL (Observador)",
      axis: "Validación Empírica",
      input: "Intuiciones",
      output: "Reflexión",
      desc: "No es el motor del ciclo, sino la capa de auditoría que valida los conceptos usados en los cuatro dominios.",
      core_analysis: {
        benefit: {
          title: "Función: Calibración Epistémica",
          text: "Detecta cuando los ingenieros o diseñadores usan 'intuiciones folk' (creencias no examinadas) como verdades universales.",
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        },
        limitation: {
          title: "Límite: La Falacia Naturalista",
          text: "CUIDADO: Que una intuición sea 'común' (X-Phi lo mide) no significa que sea 'ética'. El dato empírico no reemplaza al argumento normativo.",
          icon: <AlertTriangle className="w-4 h-4 text-amber-400" />
        },
        risk: {
          title: "Riesgo: Reduccionismo Psicologista",
          text: "Reducir la filosofía a mera psicología moral. La X-Phi debe informar a la teoría, no disolverla.",
          icon: <Eye className="w-4 h-4 text-rose-400" />
        }
      },
      xphi_audit: "¿Son nuestras categorías de 'Arte' o 'Ciencia' naturales o construcciones culturales?"
    },
    // TRADICIONES (ESPEJADAS)
    analytic: {
      id: "analytic",
      title: "TRADICIÓN ANALÍTICA",
      coords: "Hemisferio Izquierdo (Lógico)",
      axis: "Ciencia + Ingeniería",
      input: "Análisis Lógico",
      output: "Claridad / Verdad",
      desc: "Filosofía 'Científica'. Prioriza la lógica formal, el lenguaje claro y la continuidad con las ciencias naturales.",
      acp: {
        c: "Russell, Quine, Carnap. Coherente con el hemisferio izquierdo (procesamiento secuencial).",
        a: "Método: Descomposición de problemas complejos en partes simples.",
        p: "Riesgo: Reduccionismo y olvido de la dimensión histórica/social."
      },
      xphi_audit: "X-Phi nace aquí como una corrección interna al análisis conceptual de sillón."
    },
    continental: {
      id: "continental",
      title: "TRADICIÓN CONTINENTAL",
      coords: "Hemisferio Derecho (Creativo)",
      axis: "Arte + Diseño",
      input: "Síntesis Cultural",
      output: "Sentido / Crítica",
      desc: "Filosofía 'Literaria/Histórica'. Prioriza la experiencia subjetiva, la cultura y la crítica política.",
      acp: {
        c: "Hegel, Heidegger, Derrida. Coherente con el hemisferio derecho (procesamiento holístico).",
        a: "Método: Hermenéutica e interpretación de significados.",
        p: "Riesgo: Falta de claridad y resistencia a la evidencia empírica."
      },
      xphi_audit: "La X-Phi aporta el rigor empírico del que a menudo carece la fenomenología pura."
    }
  };

  const getStrokeColor = (id) => hoveredTab === id || activeTab === id ? colors[id].stroke : '#3f3f46';
  const getFillColor = (id) => hoveredTab === id || activeTab === id ? `${colors[id].stroke}20` : 'transparent';

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans flex flex-col items-center selection:bg-purple-500/30">
      
      {/* Navbar Minimalista */}
      <nav className="w-full border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50 px-4 md:px-8 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <Activity className={`w-5 h-5 ${xPhiMode ? 'text-purple-500 animate-pulse' : 'text-slate-600'}`} />
          <div>
            <h1 className="text-xs font-bold tracking-[0.3em] text-white uppercase">Krebs Cycle of Creativity</h1>
            <p className="text-[8px] font-mono text-slate-500">Espejo: Analítico (Izq) | Continental (Der)</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 md:gap-4">
          <button 
             onClick={() => setShowLogic(!showLogic)}
             className={`px-3 py-1 rounded border text-[9px] uppercase tracking-widest transition-colors ${showLogic ? 'bg-slate-800 border-slate-600 text-white' : 'border-slate-800 text-slate-600'}`}
          >
            {showLogic ? 'Ocultar Lógica' : 'Ver Lógica'}
          </button>

          <button 
             onClick={() => { setShowTraditions(!showTraditions); if(!showTraditions && !['analytic','continental'].includes(activeTab)) setActiveTab('analytic'); }}
             className={`px-3 py-1 rounded border text-[9px] uppercase tracking-widest transition-colors flex items-center gap-2 ${showTraditions ? 'bg-indigo-900/30 border-indigo-500 text-indigo-300' : 'border-slate-800 text-slate-600 hover:text-white'}`}
          >
            <BookOpen className="w-3 h-3" />
            {showTraditions ? 'Tradiciones: ON' : 'Tradiciones'}
          </button>

          <button 
            onClick={() => { 
                const newMode = !xPhiMode;
                setXPhiMode(newMode); 
                setActiveTab(newMode ? 'xphi' : 'engineering'); 
            }}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-bold tracking-widest uppercase transition-all border ${
              xPhiMode 
              ? 'bg-purple-500/10 border-purple-500 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
              : 'bg-white/5 border-white/10 text-slate-500 hover:text-white'
            }`}
          >
            <Fingerprint className="w-3 h-3" />
            {xPhiMode ? 'Lente X-Phi: ON' : 'Activar Auditoría'}
          </button>
        </div>
      </nav>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 md:p-12 items-center flex-grow">
        
        {/* COLUMNA IZQUIERDA: EL GRÁFICO SVG INTERACTIVO */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
          
          <div className="relative w-full aspect-square max-w-[600px]">
            <svg viewBox="0 0 800 800" className="w-full h-full overflow-visible font-sans">
              <defs>
                <filter id="glow"><feGaussianBlur stdDeviation="5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                <marker id="arrowEnd" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="#52525b" /></marker>
              </defs>

              {/* CAPA DE TRADICIONES (FONDO) - SWAPPED */}
              {showTraditions && (
                <g className="animate-in fade-in duration-700">
                    {/* Hemisferio Izquierdo: Analítica (Ciencia + Ingeniería) */}
                    <path 
                        d="M 400 750 A 350 350 0 0 1 400 50" // Medio círculo izquierdo
                        fill="none" stroke="#818cf8" strokeWidth="2" strokeDasharray="10 5" opacity="0.3"
                    />
                    <path 
                        d="M 400 400 L 400 750 A 350 350 0 0 1 400 50 Z" 
                        fill="#818cf8" opacity={activeTab === 'analytic' ? 0.15 : 0.05}
                        className="cursor-pointer hover:opacity-10 transition-opacity"
                        onClick={() => { setActiveTab('analytic'); setXPhiMode(false); }}
                    />
                    <text x="150" y="400" className="fill-indigo-400/50 text-xs font-bold uppercase tracking-widest -rotate-90" textAnchor="middle">Tradición Analítica (Logic)</text>

                    {/* Hemisferio Derecho: Continental (Arte + Diseño) */}
                    <path 
                        d="M 400 50 A 350 350 0 0 1 400 750" // Medio círculo derecho
                        fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="10 5" opacity="0.3"
                    />
                    <path 
                        d="M 400 400 L 400 50 A 350 350 0 0 1 400 750 Z" 
                        fill="#f87171" opacity={activeTab === 'continental' ? 0.15 : 0.05}
                        className="cursor-pointer hover:opacity-10 transition-opacity"
                        onClick={() => { setActiveTab('continental'); setXPhiMode(false); }}
                    />
                    <text x="650" y="400" className="fill-red-400/50 text-xs font-bold uppercase tracking-widest rotate-90" textAnchor="middle">Tradición Continental (Creative)</text>
                </g>
              )}

              {/* LÍNEAS DE EJES (Cruz Diagonal) */}
              <line x1="100" y1="100" x2="700" y2="700" stroke="#27272a" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="700" y1="100" x2="100" y2="700" stroke="#27272a" strokeWidth="1" strokeDasharray="4 4" />

              {/* Círculo Central y Anillo */}
              <circle cx="400" cy="400" r="140" fill="#09090b" stroke="#27272a" strokeWidth="1" />
              <circle cx="400" cy="400" r="160" fill="none" stroke="#27272a" strokeWidth="4" className="opacity-50" />

              {/* CUADRANTES INTERACTIVOS (SWAPPED) */}
              
              {/* 1. CIENCIA (Top Left / NO) - Antes Top Right */}
              <path 
                d="M 400 400 L 100 100 A 300 300 0 0 1 400 60 Z" // Wedge Top-Left
                fill={getFillColor('science')} stroke={getStrokeColor('science')} strokeWidth={activeTab === 'science' ? 2 : 0.5}
                transform="rotate(-45 400 400)" 
                className={`cursor-pointer transition-all duration-300 hover:opacity-100 ${xPhiMode || showTraditions ? 'opacity-30' : 'opacity-100'}`}
                onClick={() => { setActiveTab('science'); setXPhiMode(false); }}
              />
              <text x="240" y="220" className={`text-xl font-bold uppercase transition-colors select-none pointer-events-none ${activeTab === 'science' ? 'fill-emerald-400' : 'fill-slate-700'}`} textAnchor="middle">Ciencia</text>

              {/* 2. ARTE (Top Right / NE) - Antes Top Left */}
              <path 
                d="M 400 400 L 400 60 A 300 300 0 0 1 700 100 Z" // Wedge Top-Right
                fill={getFillColor('art')} stroke={getStrokeColor('art')} strokeWidth={activeTab === 'art' ? 2 : 0.5}
                transform="rotate(45 400 400)"
                className={`cursor-pointer transition-all duration-300 hover:opacity-100 ${xPhiMode || showTraditions ? 'opacity-30' : 'opacity-100'}`}
                onClick={() => { setActiveTab('art'); setXPhiMode(false); }}
              />
              <text x="560" y="220" className={`text-xl font-bold uppercase transition-colors select-none pointer-events-none ${activeTab === 'art' ? 'fill-rose-400' : 'fill-slate-700'}`} textAnchor="middle">Arte</text>

              {/* 3. DISEÑO (Bottom Right / SE) - Antes Bottom Left */}
              <path 
                d="M 400 400 L 700 700 A 300 300 0 0 1 400 740 Z" // Wedge Bottom-Right
                fill={getFillColor('design')} stroke={getStrokeColor('design')} strokeWidth={activeTab === 'design' ? 2 : 0.5}
                transform="rotate(-45 400 400)"
                className={`cursor-pointer transition-all duration-300 hover:opacity-100 ${xPhiMode || showTraditions ? 'opacity-30' : 'opacity-100'}`}
                onClick={() => { setActiveTab('design'); setXPhiMode(false); }}
              />
              <text x="560" y="580" className={`text-xl font-bold uppercase transition-colors select-none pointer-events-none ${activeTab === 'design' ? 'fill-amber-400' : 'fill-slate-700'}`} textAnchor="middle">Diseño</text>

              {/* 4. INGENIERÍA (Bottom Left / SO) - Antes Bottom Right */}
              <path 
                d="M 400 400 L 400 740 A 300 300 0 0 1 100 700 Z" // Wedge Bottom-Left
                fill={getFillColor('engineering')} stroke={getStrokeColor('engineering')} strokeWidth={activeTab === 'engineering' ? 2 : 0.5}
                transform="rotate(45 400 400)"
                className={`cursor-pointer transition-all duration-300 hover:opacity-100 ${xPhiMode || showTraditions ? 'opacity-30' : 'opacity-100'}`}
                onClick={() => { setActiveTab('engineering'); setXPhiMode(false); }}
              />
              <text x="240" y="580" className={`text-xl font-bold uppercase transition-colors select-none pointer-events-none ${activeTab === 'engineering' ? 'fill-blue-400' : 'fill-slate-700'}`} textAnchor="middle">Ingeniería</text>

              {/* Ejes de Texto - SWAPPED */}
              {/* Naturaleza (Izq) <-> Cultura (Der) */}
              <text x="400" y="80" textAnchor="middle" className="fill-slate-400 text-xs font-bold uppercase tracking-widest">Naturaleza ↔ Cultura</text>
              
              {/* EJE VERTICAL (MODIFICADO): MOVIDO A LA DERECHA */}
              <text x="720" y="400" textAnchor="middle" transform="rotate(-90 720 400)" className="fill-slate-400 text-xs font-bold uppercase tracking-widest">Producción ↔ Percepción</text>

              {/* Outputs (Cardinales INTERACTIVOS) */}
              
              {/* Información (Norte) */}
              <g className={`cursor-pointer transition-opacity ${xPhiMode || showTraditions ? 'opacity-30' : 'hover:opacity-100'}`} onClick={() => { setActiveTab('information'); setXPhiMode(false); }}>
                <text x="400" y="160" textAnchor="middle" className={`text-[12px] uppercase font-bold tracking-widest transition-colors ${activeTab === 'information' ? 'fill-cyan-400' : 'fill-slate-500 hover:fill-cyan-200'}`}>Información</text>
                <circle cx="400" cy="170" r="2" fill="currentColor" className={activeTab === 'information' ? 'text-cyan-400' : 'text-transparent'} />
              </g>

              {/* Utilidad (Sur) */}
              <g className={`cursor-pointer transition-opacity ${xPhiMode || showTraditions ? 'opacity-30' : 'hover:opacity-100'}`} onClick={() => { setActiveTab('utility'); setXPhiMode(false); }}>
                <text x="400" y="640" textAnchor="middle" className={`text-[12px] uppercase font-bold tracking-widest transition-colors ${activeTab === 'utility' ? 'fill-orange-400' : 'fill-slate-500 hover:fill-orange-200'}`}>Utilidad</text>
                 <circle cx="400" cy="630" r="2" fill="currentColor" className={activeTab === 'utility' ? 'text-orange-400' : 'text-transparent'} />
              </g>

              {/* Otros outputs pasivos - SWAPPED */}
              {/* Conociemiento (Izq) - Comportamiento (Der) */}
              <text x="180" y="400" textAnchor="middle" className="fill-slate-600 text-[10px] uppercase">Conocimiento</text>
              <text x="620" y="400" textAnchor="middle" className="fill-slate-600 text-[10px] uppercase">Comportamiento</text>

              {/* Eje Vertical Interno (Filosofía/Economía) - INTERACTIVOS */}
              <g 
                onClick={() => { setActiveTab('philosophy'); setXPhiMode(false); }}
                className={`cursor-pointer group opacity-80 hover:opacity-100 transition-opacity ${activeTab === 'philosophy' ? 'opacity-100' : ''}`}
              >
                 <text x="400" y="320" textAnchor="middle" className={`text-xs font-mono transition-colors ${activeTab === 'philosophy' ? 'fill-fuchsia-300 font-bold' : 'fill-purple-300/50 group-hover:fill-fuchsia-300'}`}>Philosophy (NA)</text>
                 <Brain x="390" y="280" className={`w-5 h-5 transition-colors ${activeTab === 'philosophy' ? 'text-fuchsia-400' : 'text-purple-500/30 group-hover:text-fuchsia-400'}`} />
              </g>
              
              <g 
                onClick={() => { setActiveTab('economy'); setXPhiMode(false); }}
                className={`cursor-pointer group opacity-80 hover:opacity-100 transition-opacity ${activeTab === 'economy' ? 'opacity-100' : ''}`}
              >
                 <text x="400" y="490" textAnchor="middle" className={`text-xs font-mono transition-colors ${activeTab === 'economy' ? 'fill-yellow-400 font-bold' : 'fill-purple-300/50 group-hover:fill-yellow-400'}`}>Economy (A)</text>
                 <Coins x="390" y="500" className={`w-5 h-5 transition-colors ${activeTab === 'economy' ? 'text-yellow-400' : 'text-purple-500/30 group-hover:text-yellow-400'}`} />
              </g>

              {/* Lógica Gates (A/NA) - Interactive with Legend Context */}
              {showLogic && !showTraditions && (
                <>
                  <g className={`cursor-help ${xPhiMode ? 'opacity-30' : ''}`} onClick={() => setActiveTab('philosophy')}>
                    <circle cx="350" cy="280" r="15" className="fill-black stroke-slate-700 hover:stroke-cyan-500 transition-colors" />
                    <text x="350" y="284" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono pointer-events-none">NA</text>
                    <circle cx="450" cy="280" r="15" className="fill-black stroke-slate-700 hover:stroke-cyan-500 transition-colors" />
                    <text x="450" y="284" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono pointer-events-none">NA</text>
                  </g>

                  <g className={`cursor-help ${xPhiMode ? 'opacity-30' : ''}`} onClick={() => setActiveTab('economy')}>
                    <circle cx="350" cy="520" r="15" className="fill-black stroke-slate-700 hover:stroke-orange-500 transition-colors" />
                    <text x="350" y="524" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono pointer-events-none">A</text>
                    <circle cx="450" cy="520" r="15" className="fill-black stroke-slate-700 hover:stroke-orange-500 transition-colors" />
                    <text x="450" y="524" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono pointer-events-none">A</text>
                  </g>
                </>
              )}

              {/* NÚCLEO X-PHI (Central Lense) */}
              <g 
                onClick={() => { 
                    setXPhiMode(true); 
                    setActiveTab('xphi'); 
                    setShowTraditions(false);
                }}
                className="cursor-pointer group"
                onMouseEnter={() => setHoveredTab('xphi')}
                onMouseLeave={() => setHoveredTab(null)}
              >
                <circle cx="400" cy="400" r={xPhiMode ? 65 : 50} 
                  className={`transition-all duration-500 ${activeTab === 'xphi' ? 'fill-purple-600 shadow-[0_0_50px_rgba(168,85,247,0.6)]' : 'fill-[#09090b] stroke-purple-500/30 group-hover:stroke-purple-500/80'}`} 
                  strokeWidth="2"
                  filter={activeTab === 'xphi' ? "url(#glow)" : ""}
                />
                <Eye 
                  x="382" y="382" width="36" height="36" 
                  className={`transition-all duration-500 pointer-events-none ${activeTab === 'xphi' ? 'text-white animate-pulse' : 'text-purple-500/50 group-hover:text-purple-400'}`} 
                />
                {activeTab === 'xphi' && (
                    <circle cx="400" cy="400" r="75" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="4 2" className="animate-[spin_10s_linear_infinite] opacity-50" />
                )}
              </g>

            </svg>
          </div>
          
          {/* LEYENDA LÓGICA */}
          {showLogic && !xPhiMode && !showTraditions && (
            <div className="absolute bottom-4 left-4 md:left-12 flex gap-4 text-[10px] font-mono bg-black/80 p-3 rounded-lg border border-white/10 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-500/50"></span>
                    <span className="text-slate-400"><strong className="text-cyan-400">NA</strong> = Non-Applied (Especulativo)</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500/50"></span>
                    <span className="text-slate-400"><strong className="text-orange-400">A</strong> = Applied (Instrumental)</span>
                </div>
            </div>
          )}
        </div>

        {/* COLUMNA DERECHA: PANEL DE ANÁLISIS DINÁMICO */}
        <div className="lg:col-span-6 h-[600px]">
          <div className={`h-full border rounded-3xl overflow-hidden flex flex-col transition-all duration-500 shadow-2xl
            ${activeTab === 'xphi' ? 'bg-[#1a0b2e] border-purple-500' : 
              activeTab === 'analytic' ? 'bg-[#0f1020] border-indigo-500/50' : 
              activeTab === 'continental' ? 'bg-[#200f0f] border-red-500/50' :
              activeTab === 'philosophy' ? 'bg-[#1a0b2e] border-fuchsia-500/50' :
              activeTab === 'economy' ? 'bg-[#1a1505] border-yellow-500/50' :
              'bg-[#0d0d12] border-white/5'}
          `}>
            
            {/* Cabecera del Panel */}
            <div className="p-8 border-b border-white/5 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] -mt-32 -mr-32 transition-colors duration-700 opacity-20 ${colors[activeTab]?.bg?.replace('bg-', 'bg-') || 'bg-slate-500'}`} />
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <h2 className={`text-3xl font-bold mb-2 transition-colors duration-300 ${colors[activeTab]?.main || 'text-white'}`}>
                    {content[activeTab].title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 uppercase tracking-widest mt-2">
                    <span className="bg-white/5 px-2 py-1 rounded border border-white/5">{content[activeTab].coords}</span>
                    <span className="text-slate-600">|</span>
                    <span>{content[activeTab].axis}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs text-slate-400 font-mono">
                     <span>Input: {content[activeTab].input}</span>
                     <ArrowRight className="w-3 h-3" />
                     <span className={activeTab === 'engineering' ? 'text-blue-400 font-bold' : activeTab === 'xphi' ? 'text-purple-300 font-bold' : ''}>Output: {content[activeTab].output}</span>
                  </div>
                </div>
                {activeTab === 'xphi' ? <Eye className="w-12 h-12 text-purple-500 animate-pulse" /> : 
                 activeTab === 'information' ? <Binary className="w-8 h-8 text-cyan-500" /> :
                 activeTab === 'utility' ? <Wrench className="w-8 h-8 text-orange-500" /> :
                 activeTab === 'analytic' ? <BrainCircuit className="w-10 h-10 text-indigo-400" /> :
                 activeTab === 'continental' ? <ScrollText className="w-10 h-10 text-red-400" /> :
                 activeTab === 'philosophy' ? <Scale className="w-10 h-10 text-fuchsia-400" /> :
                 activeTab === 'economy' ? <TrendingUp className="w-10 h-10 text-yellow-400" /> :
                 <Layers className="w-8 h-8 text-slate-700" />}
              </div>
            </div>

            {/* Contenido Scrollable */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
              
              <div className={`text-sm font-light leading-relaxed border-l-2 pl-4 italic ${
                  activeTab === 'xphi' ? 'text-purple-100 border-purple-500' : 
                  activeTab === 'analytic' ? 'text-indigo-200 border-indigo-500' :
                  activeTab === 'continental' ? 'text-red-200 border-red-500' :
                  activeTab === 'philosophy' ? 'text-fuchsia-200 border-fuchsia-500' :
                  activeTab === 'economy' ? 'text-yellow-200 border-yellow-500' :
                  'text-slate-300 border-white/10'
              }`}>
                {content[activeTab].desc}
              </div>

              {/* RENDERIZADO CONDICIONAL: MODO X-PHI (CORE) VS MODO NORMAL (ACP) */}
              
              {activeTab === 'xphi' ? (
                // --- MODO NÚCLEO X-PHI (Beneficio/Límite/Riesgo) ---
                <div className="space-y-4 animate-in fade-in slide-in-from-right-8">
                    {/* ... (Bloque X-Phi igual) ... */}
                    <div className="bg-emerald-900/20 border border-emerald-500/30 p-4 rounded-xl">
                        <h4 className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-widest mb-2">
                            {content.xphi.core_analysis.benefit.icon}
                            {content.xphi.core_analysis.benefit.title}
                        </h4>
                        <p className="text-emerald-100/80 text-xs leading-relaxed">{content.xphi.core_analysis.benefit.text}</p>
                    </div>
                    <div className="bg-amber-900/20 border border-amber-500/30 p-4 rounded-xl">
                        <h4 className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
                            {content.xphi.core_analysis.limitation.icon}
                            {content.xphi.core_analysis.limitation.title}
                        </h4>
                        <p className="text-amber-100/80 text-xs leading-relaxed">{content.xphi.core_analysis.limitation.text}</p>
                    </div>
                    <div className="bg-rose-900/20 border border-rose-500/30 p-4 rounded-xl">
                        <h4 className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-widest mb-2">
                            {content.xphi.core_analysis.risk.icon}
                            {content.xphi.core_analysis.risk.title}
                        </h4>
                        <p className="text-rose-100/80 text-xs leading-relaxed">{content.xphi.core_analysis.risk.text}</p>
                    </div>
                </div>
              ) : (
                // --- MODO NORMAL (ACP: Contexto, Analítica, Pragmática) ---
                <>
                  <div className="group">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${colors[activeTab]?.bg?.replace('/10', '') || 'bg-slate-500'}`}></span> (C) Contexto
                    </h4>
                    <p className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors duration-300 leading-relaxed">
                      {content[activeTab].acp.c}
                    </p>
                  </div>

                  <div className="group">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${colors[activeTab]?.bg?.replace('/10', '') || 'bg-slate-500'}`}></span> (A) Lógica
                    </h4>
                    <div className="bg-black/30 border border-white/5 p-4 rounded-xl font-mono text-xs text-slate-300 group-hover:border-white/10 transition-colors">
                      {content[activeTab].acp.a}
                    </div>
                  </div>

                  <div className="group">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${colors[activeTab]?.bg?.replace('/10', '') || 'bg-slate-500'}`}></span> (P) Pragmática
                    </h4>
                    <p className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors duration-300 leading-relaxed">
                      {content[activeTab].acp.p}
                    </p>
                  </div>

                  {/* Caja de Descubrimiento X-PHI (Auditoría) */}
                  <div className={`mt-8 p-6 rounded-2xl border transition-all duration-500 relative overflow-hidden cursor-pointer
                      ${activeTab === 'analytic' ? 'bg-indigo-900/10 border-indigo-500/30' : 
                        activeTab === 'continental' ? 'bg-red-900/10 border-red-500/30' : 
                        activeTab === 'philosophy' ? 'bg-fuchsia-900/10 border-fuchsia-500/30' :
                        activeTab === 'economy' ? 'bg-yellow-900/10 border-yellow-500/30' :
                        'bg-white/5 border-dashed border-white/10 hover:border-purple-500/30'}`}
                       onClick={() => { setXPhiMode(true); setActiveTab('xphi'); setShowTraditions(false); }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-1.5 rounded-lg bg-slate-800 text-slate-500">
                        <Microscope className="w-4 h-4" />
                      </div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        {['analytic', 'continental', 'philosophy', 'economy'].includes(activeTab) ? 'Crítica X-Phi' : 'Oportunidad de Investigación'}
                      </h4>
                    </div>
                    
                    <p className="text-xs italic leading-relaxed text-slate-400">
                      "{content[activeTab].xphi_audit}"
                    </p>
                    <div className="absolute bottom-2 right-2 text-[9px] text-purple-500 opacity-0 group-hover:opacity-100">Click para auditar →</div>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-6 text-center opacity-40">
        <p className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.3em]">
          PUCE // Philosophy & Math Lab // Ataraxia Engine
        </p>
      </footer>
    </div>
  );
};

export default App;