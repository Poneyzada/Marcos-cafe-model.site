import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, MapPin, Phone, Mail, Building2 } from 'lucide-react';

interface BookingSectionProps {
  onCloseModal?: () => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onCloseModal }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    jobType: 'Editorial de Moda',
    agencyLocation: 'Rio de Janeiro (Sede)',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      if (onCloseModal) onCloseModal();
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0D0E] text-white border-t border-white/10 relative overflow-hidden select-none">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono tracking-[0.25em] text-[#FF3300] uppercase font-bold block">
            "MOTHER AGENCY & DIRECT BOOKING"
          </span>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-white">
            AGENCIAMENTO & CONTATO<span className="text-[#FF3300]">.</span>
          </h2>
          <p className="text-xs font-mono text-white/60 tracking-wider uppercase">
            ATENDIMENTO EXCLUSIVO VIA 40 GRAUS MODELS — RIO DE JANEIRO & SALVADOR
          </p>
        </div>

        {/* ======================================================== */}
        {/* 40 GRAUS MODELS OFFICIAL AGENCY CARDS */}
        {/* ======================================================== */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Agency 1: Rio de Janeiro */}
          <div className="bg-[#141418] rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-[#FF3300]/50 transition-all space-y-4 text-left group">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF3300]/15 border border-[#FF3300]/30 text-[#FF3300] text-[10px] font-mono font-bold uppercase tracking-widest">
                <Building2 className="w-3.5 h-3.5" />
                <span>SEDE RIO DE JANEIRO</span>
              </div>
              <span className="text-[10px] font-mono text-white/40">40 GRAUS MODELS</span>
            </div>

            <h3 className="font-syne font-extrabold text-xl text-white uppercase group-hover:text-[#FF3300] transition-colors">
              RIO DE JANEIRO / RJ
            </h3>

            <div className="space-y-2 text-xs font-mono text-white/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF3300] shrink-0 mt-0.5" />
                <span>Av. das Américas, 500 – BL. 22D SL. 320 – Shopping Downtown – Barra da Tijuca – Rio de Janeiro/RJ – CEP: 22640-100</span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#FF3300] shrink-0" />
                <span className="text-white font-bold">+55 (21) 2537-9433 | (21) 3689-1841</span>
              </div>
            </div>
          </div>

          {/* Agency 2: Salvador / BA */}
          <div className="bg-[#141418] rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-[#FF3300]/50 transition-all space-y-4 text-left group">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF3300]/15 border border-[#FF3300]/30 text-[#FF3300] text-[10px] font-mono font-bold uppercase tracking-widest">
                <Building2 className="w-3.5 h-3.5" />
                <span>UNIDADE SALVADOR</span>
              </div>
              <span className="text-[10px] font-mono text-white/40">40 GRAUS MODELS</span>
            </div>

            <h3 className="font-syne font-extrabold text-xl text-white uppercase group-hover:text-[#FF3300] transition-colors">
              SALVADOR / BAHIA
            </h3>

            <div className="space-y-2 text-xs font-mono text-white/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF3300] shrink-0 mt-0.5" />
                <span>Avenida Oceânica, 551 – sala 214 – Edf. Barra Center – Barra, Salvador/BA – CEP: 40140-900</span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#FF3300] shrink-0" />
                <span className="text-white font-bold">+55 (71) 3510-1792</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF3300] shrink-0" />
                <a href="mailto:bahia@40grausmodels.com" className="text-[#FF3300] underline font-bold hover:opacity-80">
                  bahia@40grausmodels.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Form Container */}
        <div className="bg-[#141418] rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 max-w-2xl mx-auto text-left">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#FF3300] mx-auto" />
              <h3 className="font-syne font-extrabold text-2xl uppercase text-white">"PROPOSTA ENVIADA COM SUCESSO"</h3>
              <p className="text-sm text-white/70 font-light">
                Obrigado pelo contato! A equipe da 40 Graus Models e do modelo Marcos Café retornará a sua proposta em breve.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-[#FF3300] font-bold text-center">
                📌 NÚMERO DE REGISTRO DO MODELO: <span className="text-white font-normal">[AGUARDANDO CÓDIGO MARCOS CAFÉ]</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                    "NOME / AGÊNCIA CONTRATANTE"
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Marca de Moda / Produtor"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                    "E-MAIL PROFISSIONAL"
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contato@agencia.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                    "TIPO DE PROJETO"
                  </label>
                  <select
                    value={formData.jobType}
                    onChange={e => setFormData({ ...formData, jobType: e.target.value })}
                    className="w-full cursor-pointer"
                  >
                    <option value="Editorial de Moda" className="bg-[#141418] text-white">Editorial de Moda</option>
                    <option value="Campanha Publicitária" className="bg-[#141418] text-white">Campanha Publicitária</option>
                    <option value="Desfile / Runway" className="bg-[#141418] text-white">Desfile / Runway</option>
                    <option value="Beachwear / Swimwear" className="bg-[#141418] text-white">Beachwear / Swimwear</option>
                    <option value="Lookbook / E-commerce" className="bg-[#141418] text-white">Lookbook / E-commerce</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                    "UNIDADE / LOCAL DO BOOKING"
                  </label>
                  <select
                    value={formData.agencyLocation}
                    onChange={e => setFormData({ ...formData, agencyLocation: e.target.value })}
                    className="w-full cursor-pointer"
                  >
                    <option value="Rio de Janeiro (Sede)" className="bg-[#141418] text-white">Rio de Janeiro (Sede Barra)</option>
                    <option value="Salvador (Bahia)" className="bg-[#141418] text-white">Salvador (Bahia Barra)</option>
                    <option value="Internacional / Viagem" className="bg-[#141418] text-white">Internacional / Viagem</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                  "DETALHES DA PRODUÇÃO"
                </label>
                <textarea
                  rows={4}
                  placeholder="Descreva o local da gravação, diárias previstas e detalhes da campanha..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto font-syne uppercase text-xs tracking-widest shadow-xl shadow-[#FF3300]/25"
                >
                  <span>ENVIAR PROPOSTA PARA A AGÊNCIA</span>
                  <Send className="w-4 h-4" />
                </button>

                <a
                  href="https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20consultar%20disponibilidade%20para%20o%20modelo%20Marcos%20Café%20via%2040%20Graus%20Models."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full sm:w-auto font-syne uppercase text-xs tracking-widest shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WHATSAPP DIRETO</span>
                </a>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
