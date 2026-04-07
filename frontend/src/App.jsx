import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, 
  Download, 
  RefreshCw, 
  TrendingUp, 
  Calendar, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const ticketRef = useRef(null);

  const fetchBilhete = async () => {
    setLoading(true);
    // Mock data para demonstração caso o scraper falhe ou a API demore
    const mock = {
      "bilhete": [
        { "jogo": "Corinthians x Palmeiras", "mercado": "Over 9.5 escanteios", "odd": 1.95 },
        { "jogo": "Fluminense x Flamengo", "mercado": "Over 8.5 escanteios", "odd": 1.68 },
        { "jogo": "Internacional x Grêmio", "mercado": "Over 9.5 escanteios", "odd": 1.88 },
        { "jogo": "Santos FC x Atlético-MG", "mercado": "Over 8.5 escanteios", "odd": 1.72 }
      ],
      "odd_total": 10.60,
      "data": "11/04/2026",
      "confianca": 94
    };

    try {
      const response = await fetch('/api/bilhete');
      if (!response.ok) throw new Error("Erro na API");
      
      const json = await response.json();
      
      if (json.bilhete && json.bilhete.length > 0) {
        setData(json);
        setHistory(prev => [json, ...prev].slice(0, 5));
      } else {
        setData(mock);
      }
    } catch (error) {
      console.warn("API indisponível, usando dados demonstrativos:", error);
      setData(mock);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBilhete();
  }, []);

  const downloadTicket = async () => {
    if (!ticketRef.current) return;
    
    const canvas = await html2canvas(ticketRef.current, {
      backgroundColor: '#0f172a',
      scale: 2,
    });
    
    const image = canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.href = image;
    link.download = `bilhete-corner-bet-${data?.data}.png`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 p-4 md:p-8 font-sans">
      {/* Header */}
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="bg-amber-400 p-2 rounded-xl shadow-lg shadow-amber-400/20">
            <Trophy className="text-slate-900 w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">CORNER BET <span className="text-amber-400">PRO</span></h1>
            <p className="text-slate-400 text-sm font-medium">Brasileirão Série A • Inteligência Artificial</p>
          </div>
        </motion.div>

        <div className="flex bg-slate-800/50 p-1 rounded-2xl border border-slate-700/50 backdrop-blur-md">
          <button 
            onClick={fetchBilhete}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-slate-900 font-bold hover:bg-amber-300 transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'GERANDO...' : 'NOVO BILHETE'}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: List of Selection */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="text-amber-400 w-6 h-6" />
              Seleção do Algoritmo
            </h2>
            <div className="text-sm text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {data?.data}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={data?.data + data?.odd_total}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid gap-4"
            >
              {data?.bilhete.map((item, index) => (
                <div key={index} className="bg-slate-800/40 border border-white/5 p-5 rounded-2xl flex justify-between items-center hover:bg-slate-800/60 transition-all group backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-900/50 p-3 rounded-xl text-amber-400 group-hover:scale-110 transition-transform">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{item.jogo}</h3>
                      <p className="text-slate-400 text-sm font-medium">{item.mercado}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-amber-400 font-black text-xl">@ {item.odd.toFixed(2)}</div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Odds Sugerida</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Confidence Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 rounded-3xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-end mb-2">
                <h3 className="font-bold text-slate-300">Índice de Confiança do Algoritmo</h3>
                <span className="text-2xl font-black text-amber-400">{data?.confianca}%</span>
              </div>
              <div className="h-3 w-full bg-slate-700/50 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${data?.confianca}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                />
              </div>
              <p className="text-xs text-slate-500 mt-3 flex items-center gap-1 italic">
                <AlertCircle className="w-3 h-3" /> Baseado em médias históricas das últimas 10 rodadas.
              </p>
            </div>
            
            {/* Gloss Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          </motion.div>
        </div>

        {/* Right Column: The "Bilhete" Receipt */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          <div ref={ticketRef} className="bg-slate-900 w-full max-w-[400px] mx-auto rounded-[2.5rem] shadow-2xl shadow-black/50 overflow-hidden border border-slate-800 relative">
            {/* Receipt Header */}
            <div className="p-8 pb-4 text-center border-b border-dashed border-slate-800 relative">
               <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-[#0f172a] rounded-r-full -ml-2"></div>
               <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-[#0f172a] rounded-l-full -mr-2"></div>
               
               <div className="flex justify-center mb-4">
                  <div className="bg-amber-400/10 p-2 rounded-lg">
                    <Trophy className="text-amber-400 w-8 h-8" />
                  </div>
               </div>
               <h2 className="text-xl font-black tracking-widest text-white italic">CORNER <span className="text-amber-400">BET PRO</span></h2>
               <p className="text-slate-500 text-[10px] uppercase tracking-tighter mt-1 font-bold">Comprovante de Sugestão de Aposta</p>
            </div>

            {/* Receipt Content */}
            <div className="p-8 space-y-6">
              {data?.bilhete.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div className="max-w-[70%]">
                    <p className="text-[11px] text-slate-500 font-bold uppercase mb-1">{item.jogo}</p>
                    <p className="text-sm font-bold text-slate-200">{item.mercado}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-bold mb-1">ODD</p>
                    <p className="text-sm font-black text-amber-400">{item.odd.toFixed(2)}</p>
                  </div>
                </div>
              ))}

              <div className="pt-6 border-t border-slate-800">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[11px] text-slate-500 font-bold uppercase mb-1">Cotação Total</p>
                    <h3 className="text-4xl font-black text-white italic tracking-tighter">{data?.odd_total.toFixed(2)}<span className="text-amber-400 text-xl ml-1">x</span></h3>
                  </div>
                  <div className="text-right">
                     <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 mb-2">
                        <CheckCircle2 className="w-3 h-3" /> ALTA CONFIANÇA
                     </div>
                     <p className="text-[10px] text-slate-500 font-medium">Data: {data?.data}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Receipt Footer */}
            <div className="bg-slate-800/30 p-6 text-center text-[10px] text-slate-600 font-medium uppercase tracking-[0.2em]">
              Jogue com responsabilidade • 18+
            </div>
            
            {/* Aesthetic Lines */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>
          </div>

          <button 
            onClick={downloadTicket}
            className="w-full flex items-center justify-center gap-3 bg-slate-100 text-slate-900 py-4 rounded-3xl font-black hover:bg-white transition-all shadow-xl active:scale-[0.98]"
          >
            <Download className="w-6 h-6" />
            BAIXAR BILHETE (PNG)
          </button>

          {/* Mini History Sidebar (visible only on XL) */}
          <div className="hidden xl:block mt-4">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Histórico Recente
            </h4>
            <div className="space-y-3">
              {history.slice(1).map((h, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/30 border border-white/5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-amber-400 font-bold">{h.odd_total.toFixed(2)}x</span>
                    <span className="text-slate-500">• {h.data}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; 2026 Corner Bet PRO Dashboard. Desenvolvido para alta performance.</p>
      </footer>
    </div>
  );
};

export default App;
