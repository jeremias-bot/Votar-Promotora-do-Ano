
import React, { useState, useCallback, useMemo } from 'react';
import { SurveyStep, SurveyData, Nominee } from './types';
import { NOMINEES, RATING_CATEGORIES } from './constants';
import NomineeGrid from './components/NomineeGrid';
import StarRating from './components/StarRating';
import { generateAwardSummary } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<SurveyStep>(SurveyStep.WELCOME);
  const [loading, setLoading] = useState(false);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [formData, setFormData] = useState<SurveyData>({
    nomineeId: '',
    professionalism: 0,
    dedication: 0,
    performance: 0,
    impact: 0,
    comments: '',
    voterName: ''
  });

  const selectedNominee = useMemo(() => 
    NOMINEES.find(n => n.id === formData.nomineeId), 
    [formData.nomineeId]
  );

  const updateFormData = (updates: Partial<SurveyData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (step === SurveyStep.WELCOME) setStep(SurveyStep.SELECT_NOMINEE);
    else if (step === SurveyStep.SELECT_NOMINEE) setStep(SurveyStep.EVALUATE);
    else if (step === SurveyStep.EVALUATE) setStep(SurveyStep.COMMENTS);
    else if (step === SurveyStep.COMMENTS) setStep(SurveyStep.REVIEW);
  };

  const handleBack = () => {
    if (step === SurveyStep.SELECT_NOMINEE) setStep(SurveyStep.WELCOME);
    else if (step === SurveyStep.EVALUATE) setStep(SurveyStep.SELECT_NOMINEE);
    else if (step === SurveyStep.COMMENTS) setStep(SurveyStep.EVALUATE);
    else if (step === SurveyStep.REVIEW) setStep(SurveyStep.COMMENTS);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (selectedNominee) {
        const summary = await generateAwardSummary(formData, selectedNominee);
        setAiSummary(summary);
      }
      setStep(SurveyStep.SUCCESS);
    } catch (error) {
      console.error("Submission failed", error);
    } finally {
      setLoading(false);
    }
  };

  const isEvaluateComplete = formData.professionalism > 0 && 
                            formData.dedication > 0 && 
                            formData.performance > 0 && 
                            formData.impact > 0;

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 bg-slate-50">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-block p-2 px-4 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-4 uppercase tracking-wider">
            Reconhecimento de Excelência
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Promotora do Ano 2025
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Valorize o profissionalismo, a dedicação e o impacto positivo das nossas embaixadoras.
          </p>
        </header>

        {/* Progress Bar */}
        {step !== SurveyStep.SUCCESS && step !== SurveyStep.WELCOME && (
          <div className="mb-8 flex justify-center items-center gap-2">
            {[SurveyStep.SELECT_NOMINEE, SurveyStep.EVALUATE, SurveyStep.COMMENTS, SurveyStep.REVIEW].map((s, idx) => (
              <React.Fragment key={s}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  step === s ? 'bg-indigo-600 text-white scale-110 shadow-lg' : idx < [SurveyStep.SELECT_NOMINEE, SurveyStep.EVALUATE, SurveyStep.COMMENTS, SurveyStep.REVIEW].indexOf(step) ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {idx + 1}
                </div>
                {idx < 3 && <div className={`h-1 w-8 rounded-full ${idx < [SurveyStep.SELECT_NOMINEE, SurveyStep.EVALUATE, SurveyStep.COMMENTS, SurveyStep.REVIEW].indexOf(step) ? 'bg-green-500' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Content Screens */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8 md:p-12">
            
            {step === SurveyStep.WELCOME && (
              <div className="text-center space-y-8 animate-fadeIn">
                <div className="flex justify-center">
                  <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl shadow-indigo-200">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900">Sua opinião é fundamental</h2>
                  <p className="text-gray-600 leading-relaxed text-left">
                    Este formulário tem como objetivo recolher opiniões para a eleição da <strong>Promotora do Ano 2025</strong>, 
                    reconhecendo o profissionalismo, dedicação, desempenho e impacto positivo demonstrados ao longo do ano.
                  </p>
                  <p className="text-gray-600 leading-relaxed text-left">
                    Todas as respostas serão tratadas de forma confidencial. Garantimos um processo de avaliação justo e transparente.
                  </p>
                </div>
                <button
                  onClick={handleNext}
                  className="w-full sm:w-auto px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-indigo-200"
                >
                  Começar Votação
                </button>
              </div>
            )}

            {step === SurveyStep.SELECT_NOMINEE && (
              <div className="space-y-8 animate-slideIn">
                <h2 className="text-2xl font-bold text-gray-900 text-center">Quem deseja nomear?</h2>
                <NomineeGrid 
                  selectedId={formData.nomineeId} 
                  onSelect={(id) => updateFormData({ nomineeId: id })}
                />
                <div className="flex justify-between pt-8">
                  <button onClick={handleBack} className="px-6 py-3 font-semibold text-gray-600 hover:text-gray-900">Voltar</button>
                  <button
                    disabled={!formData.nomineeId}
                    onClick={handleNext}
                    className={`px-8 py-3 rounded-xl font-bold transition-all ${
                      formData.nomineeId ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Próximo Passo
                  </button>
                </div>
              </div>
            )}

            {step === SurveyStep.EVALUATE && (
              <div className="space-y-8 animate-slideIn">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900">Como avalia o desempenho de {selectedNominee?.name}?</h2>
                  <p className="text-gray-500 mt-2">Atribua uma classificação de 1 a 5 estrelas.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RATING_CATEGORIES.map((cat) => (
                    <StarRating
                      key={cat.key}
                      label={cat.label}
                      description={cat.description}
                      value={(formData as any)[cat.key]}
                      onChange={(val) => updateFormData({ [cat.key]: val })}
                    />
                  ))}
                </div>
                <div className="flex justify-between pt-8 border-t">
                  <button onClick={handleBack} className="px-6 py-3 font-semibold text-gray-600 hover:text-gray-900">Voltar</button>
                  <button
                    disabled={!isEvaluateComplete}
                    onClick={handleNext}
                    className={`px-8 py-3 rounded-xl font-bold transition-all ${
                      isEvaluateComplete ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Continuar
                  </button>
                </div>
              </div>
            )}

            {step === SurveyStep.COMMENTS && (
              <div className="space-y-8 animate-slideIn">
                <h2 className="text-2xl font-bold text-gray-900">Comentários Adicionais</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Seu Nome (Opcional)</label>
                    <input
                      type="text"
                      value={formData.voterName}
                      onChange={(e) => updateFormData({ voterName: e.target.value })}
                      placeholder="Ex: João Silva"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Por que esta promotora merece ganhar?</label>
                    <textarea
                      rows={5}
                      value={formData.comments}
                      onChange={(e) => updateFormData({ comments: e.target.value })}
                      placeholder="Partilhe exemplos concretos do seu excelente trabalho..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                </div>
                <div className="flex justify-between pt-8 border-t">
                  <button onClick={handleBack} className="px-6 py-3 font-semibold text-gray-600 hover:text-gray-900">Voltar</button>
                  <button
                    disabled={!formData.comments.trim()}
                    onClick={handleNext}
                    className={`px-8 py-3 rounded-xl font-bold transition-all ${
                      formData.comments.trim() ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Rever Voto
                  </button>
                </div>
              </div>
            )}

            {step === SurveyStep.REVIEW && (
              <div className="space-y-8 animate-slideIn">
                <h2 className="text-2xl font-bold text-gray-900 text-center">Confirmar Nomeação</h2>
                <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 space-y-6">
                  <div className="flex items-center gap-6">
                    <img src={selectedNominee?.imageUrl} className="w-20 h-20 rounded-full border-4 border-white shadow-sm" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{selectedNominee?.name}</h3>
                      <p className="text-indigo-600">{selectedNominee?.role}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {RATING_CATEGORIES.map(cat => (
                      <div key={cat.key} className="bg-white p-3 rounded-xl text-center shadow-sm">
                        <div className="text-indigo-600 font-black text-xl">{(formData as any)[cat.key]}★</div>
                        <div className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">{cat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm italic text-gray-600 text-sm">
                    "{formData.comments}"
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-100 flex items-center justify-center"
                  >
                    {loading ? (
                      <div className="flex items-center gap-3">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processando Voto...
                      </div>
                    ) : 'Confirmar e Enviar'}
                  </button>
                  <button onClick={handleBack} disabled={loading} className="py-2 font-semibold text-gray-500 hover:text-gray-800">Editar Detalhes</button>
                </div>
              </div>
            )}

            {step === SurveyStep.SUCCESS && (
              <div className="text-center space-y-8 animate-bounceIn">
                <div className="flex justify-center">
                  <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-100">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl font-black text-gray-900">Voto Registado!</h2>
                  <p className="text-gray-600">Obrigado por ajudar a valorizar a excelência.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-8 rounded-3xl relative overflow-hidden text-left">
                  <div className="absolute top-0 right-0 p-4">
                    <svg className="w-8 h-8 text-indigo-100" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 17.2091 21.2261 19 19.017 19H17.017L14.017 21ZM1 21L1 18C1 16.8954 1.89543 16 3 16H6C6.55228 16 7 15.5523 7 15V9C7 8.44772 6.55228 8 6 8H3C1.89543 8 1 7.10457 1 6V5C1 3.89543 1.89543 3 3 3H6C8.20914 3 10 4.79086 10 7V15C10 17.2091 8.20914 19 6 19H4L1 21Z" /></svg>
                  </div>
                  <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-4">Análise de IA (Gemini)</h4>
                  <p className="text-gray-700 leading-relaxed italic relative z-10">
                    {aiSummary}
                  </p>
                </div>

                <button
                  onClick={() => window.location.reload()}
                  className="px-8 py-3 bg-gray-900 text-white font-bold rounded-2xl transition-all hover:bg-black"
                >
                  Nova Votação
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-400 text-xs">
          <p>© 2025 Gala de Prémios - Promotora do Ano. Todos os direitos reservados.</p>
          <p className="mt-1">Inovando através do reconhecimento e da meritocracia.</p>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
        .animate-slideIn { animation: slideIn 0.4s ease-out forwards; }
        .animate-bounceIn { animation: bounceIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>
    </div>
  );
};

export default App;
