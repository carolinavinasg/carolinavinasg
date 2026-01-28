
import React, { useState, useEffect } from 'react';
import { 
  Target, 
  Calendar, 
  Briefcase, 
  Settings, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  Users, 
  Bot, 
  TrendingDown,
  MessageSquare,
  Sparkles,
  Search,
  FileText,
  Radar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  Radar as ReRadar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { INITIAL_PLAN } from './constants';
import { StrategicPlan } from './types';
import PlanSection from './components/PlanSection';
import { generatePlanAdvice } from './services/geminiService';

const TURNOVER_DATA = [
  { cause: 'Liderazgo', value: 35, color: '#3b82f6' },
  { cause: 'Compensación', value: 25, color: '#10b981' },
  { cause: 'Equilibrio Vida', value: 20, color: '#8b5cf6' },
  { cause: 'Crecimiento', value: 15, color: '#f59e0b' },
  { cause: 'Otros', value: 5, color: '#ef4444' },
];

const COMPETENCY_DATA = [
  { subject: 'Estrategia', A: 5, fullMark: 5 },
  { subject: 'Liderazgo', A: 4, fullMark: 5 },
  { subject: 'Analítica', A: 4, fullMark: 5 },
  { subject: 'Adaptabilidad', A: 5, fullMark: 5 },
  { subject: 'Comunicación', A: 3, fullMark: 5 },
];

const App: React.FC = () => {
  const [plan] = useState<StrategicPlan>(INITIAL_PLAN);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [userQuery, setUserQuery] = useState<string>('');

  const handleAskAI = async () => {
    if (!userQuery.trim()) return;
    setIsTyping(true);
    const planStr = JSON.stringify(plan);
    const advice = await generatePlanAdvice(userQuery, planStr);
    setAiResponse(advice);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-xl text-white">
                <Target size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                HR Strategy Hub
              </span>
            </div>
            <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
              <a href="#hito" className="hover:text-blue-600 transition-colors">Hito</a>
              <a href="#fases" className="hover:text-blue-600 transition-colors">Cronograma</a>
              <a href="#acciones" className="hover:text-blue-600 transition-colors">Tácticas</a>
              <a href="#recursos" className="hover:text-blue-600 transition-colors">Recursos</a>
            </div>
            <button 
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2"
            >
              <Bot size={16} /> AI Assistant
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Header Hero */}
        <section id="hito" className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-sm font-medium backdrop-blur-sm mb-6 border border-white/10">
              <Sparkles size={14} /> Hito Estratégico 2026
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
              Excelencia en Talento: Desde el Perfil hasta la Retención
            </h1>
            <p className="text-blue-50 text-lg md:text-xl leading-relaxed opacity-90">
              {plan.milestone}
            </p>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Users size={400} />
          </div>
        </section>

        {/* 4 Core Aspects Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PlanSection title="Perfiles Estratégicos" icon={<FileText size={24} />}>
            <p className="text-slate-600 text-sm mb-4">Competencias y niveles de dominio (1-5) para cargos clave y críticos.</p>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
              <Radar size={12} /> Niveles definidos
            </div>
          </PlanSection>
          <PlanSection title="Pruebas DISC" icon={<CheckCircle2 size={24} />}>
            <p className="text-slate-600 text-sm mb-4">Alineación con competencias organizacionales y perfiles de alto desempeño.</p>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-600">D</div>
              <div className="w-8 h-8 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-xs font-bold text-green-600">I</div>
              <div className="w-8 h-8 rounded-full bg-yellow-100 border-2 border-white flex items-center justify-center text-xs font-bold text-yellow-600">S</div>
              <div className="w-8 h-8 rounded-full bg-red-100 border-2 border-white flex items-center justify-center text-xs font-bold text-red-600">C</div>
            </div>
          </PlanSection>
          <PlanSection title="Reclutamiento IA" icon={<Bot size={24} />}>
            <p className="text-slate-600 text-sm mb-4">Filtrado inteligente y reducción de sesgos en la captación de talento.</p>
            <div className="flex items-center gap-2 text-xs font-medium text-blue-600 bg-blue-50 w-fit px-3 py-1 rounded-full">
              <Search size={12} /> AI Scanning Enabled
            </div>
          </PlanSection>
          <PlanSection title="Control de Rotación" icon={<TrendingDown size={24} />}>
            <p className="text-slate-600 text-sm mb-4">Seguimiento riguroso de causas raíz: Liderazgo y Compensación.</p>
            <div className="flex items-center gap-2 text-xs font-medium text-red-600 bg-red-50 w-fit px-3 py-1 rounded-full">
              <TrendingDown size={12} /> Target: -5PP 2026
            </div>
          </PlanSection>
        </div>

        {/* Competency Level Visualization Insert */}
        <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Ejemplo: Perfil Gerencial Estratégico</h3>
              <p className="text-slate-500 text-sm mb-6">Visualización de competencias clave y niveles de dominio esperados (Nivel 1 al 5).</p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={COMPETENCY_DATA}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 5]} hide />
                    <ReRadar
                      name="Nivel Deseado"
                      dataKey="A"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.5}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-1 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-700 text-sm mb-1">Cargos Clave Identificados</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">C-LEVEL</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">GERENCIAS</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">LÍDERES TÉCNICOS</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">VENTAS CLAVE</span>
                </div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <h4 className="font-bold text-emerald-800 text-sm mb-1">Niveles de Dominio</h4>
                <ul className="text-xs text-emerald-700 space-y-1">
                  <li>• <strong>Nivel 5 (Maestro):</strong> Referente interno y externo.</li>
                  <li>• <strong>Nivel 4 (Sobresaliente):</strong> Aplica y enseña a otros.</li>
                  <li>• <strong>Nivel 3 (Desarrollado):</strong> Autonomía total en la tarea.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Phases */}
        <section id="fases">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-800">Cronograma de Implementación</h2>
          </div>
          <div className="grid grid-cols-1 gap-8">
            {plan.phases.map((phase, idx) => (
              <div key={idx} className="relative pl-12 border-l-2 border-slate-200 group">
                <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-white border-4 border-blue-600 shadow-sm group-hover:scale-125 transition-transform" />
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {phase.timeline}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800">{phase.title}</h3>
                </div>
                <p className="text-slate-500 mb-6">{phase.description}</p>
                
                {/* Actions Table */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600 font-semibold uppercase tracking-tight">
                      <tr>
                        <th className="px-6 py-3">Acción Táctica</th>
                        <th className="px-6 py-3">Entregable</th>
                        <th className="px-6 py-3">Responsable</th>
                        <th className="px-6 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {phase.actions.map((action, aIdx) => (
                        <tr key={aIdx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-800">{action.task}</td>
                          <td className="px-6 py-4 text-slate-600 italic">{action.deliverable}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                                {action.responsible.charAt(0)}
                              </div>
                              <span className="text-xs text-slate-700">{action.responsible}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                              Pendiente
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resources & Bottlenecks */}
        <section id="recursos" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PlanSection title="Recursos Necesarios" icon={<Settings size={24} />}>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-500 uppercase mb-3 tracking-wide">Presupuesto Estimado</h4>
                <div className="p-4 bg-green-50 rounded-xl border border-green-100 flex items-center gap-3">
                  <div className="bg-green-600 p-2 rounded-lg text-white">
                    <Briefcase size={18} />
                  </div>
                  <span className="text-lg font-bold text-green-800">{plan.resources.budget}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase mb-3 tracking-wide">Talento Humano</h4>
                  <ul className="space-y-2">
                    {plan.resources.humanTalent.map((t, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                        <div className="w-1 h-1 rounded-full bg-blue-400" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase mb-3 tracking-wide">Herramientas</h4>
                  <ul className="space-y-2">
                    {plan.resources.tools.map((t, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                        <div className="w-1 h-1 rounded-full bg-indigo-400" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </PlanSection>

          <PlanSection title="Cuellos de Botella Previstos" icon={<AlertTriangle size={24} />} className="bg-orange-50/30 border-orange-100">
            <div className="space-y-4">
              {plan.bottlenecks.map((b, i) => (
                <div key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-orange-200 shadow-sm">
                  <div className="text-orange-500 flex-shrink-0">
                    <AlertTriangle size={20} />
                  </div>
                  <p className="text-sm text-slate-700 font-medium">{b}</p>
                </div>
              ))}
              <div className="mt-6 p-4 bg-blue-600 rounded-xl text-white">
                <p className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Pro-tip de Mitigación</p>
                <p className="text-sm leading-relaxed">Incluir a los líderes de área en el proceso de definición de competencias para asegurar 'buy-in' temprano.</p>
              </div>
            </div>
          </PlanSection>
        </section>

        {/* Rotation Insights */}
        <section className="bg-white rounded-2xl border border-slate-200 p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 w-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <TrendingDown className="text-red-500" /> Análisis de Causas de Retiro
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TURNOVER_DATA} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="cause" type="category" width={100} axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {TURNOVER_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <h3 className="font-bold text-slate-700">Planes de Acción Prioritarios</h3>
              <div className="grid grid-cols-1 gap-3">
                <div className="p-4 rounded-xl border-l-4 border-blue-500 bg-slate-50">
                  <h4 className="font-bold text-blue-800 text-sm">Liderazgo (35%)</h4>
                  <p className="text-xs text-slate-600 mt-1">Implementar feedbacks 360 y coaching ejecutivo obligatorio para supervisores con alta rotación.</p>
                </div>
                <div className="p-4 rounded-xl border-l-4 border-emerald-500 bg-slate-50">
                  <h4 className="font-bold text-emerald-800 text-sm">Compensación (25%)</h4>
                  <p className="text-xs text-slate-600 mt-1">Ajuste de beneficios extralegales enfocados en salud y bienestar familiar.</p>
                </div>
                <div className="p-4 rounded-xl border-l-4 border-violet-500 bg-slate-50">
                  <h4 className="font-bold text-violet-800 text-sm">Equilibrio Vida (20%)</h4>
                  <p className="text-xs text-slate-600 mt-1">Viernes flexible y programas de teletrabajo híbrido validados por objetivos.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Assistant Chat UI */}
        <section className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-blue-600 p-2 rounded-xl">
                <Bot size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Consultor Estratégico AI</h2>
                <p className="text-slate-400 text-sm">Optimiza tu plan con Gemini 3</p>
              </div>
            </div>

            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  placeholder="¿Cómo alinear los perfiles de cargo con la IA?"
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button 
                  onClick={handleAskAI}
                  disabled={isTyping}
                  className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-900/40"
                >
                  {isTyping ? "Consultando..." : "Consultar"}
                  <ChevronRight size={18} />
                </button>
              </div>

              {(aiResponse || isTyping) && (
                <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <MessageSquare size={16} />
                    </div>
                    <div className="space-y-4">
                      {isTyping ? (
                        <div className="flex gap-1 py-3">
                          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-75" />
                          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150" />
                        </div>
                      ) : (
                        <div className="prose prose-invert max-w-none text-slate-200 leading-relaxed text-sm">
                          {aiResponse.split('\n').map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Abstract BG Decor */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 blur-[80px] rounded-full -ml-32 -mb-32" />
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 text-center border-t border-slate-200 mt-12">
        <p className="text-slate-500 text-sm">
          Plan de Trabajo Estratégico de Selección & Retención © 2024 - Meta 2026
        </p>
        <p className="text-slate-400 text-xs mt-2">
          Perfiles Estratégicos • IA Recruitment • Turnover Analytics • Reducción 5PP
        </p>
      </footer>
    </div>
  );
};

export default App;
