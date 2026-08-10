import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare } from 'lucide-react';

interface BookingSectionProps {
  onCloseModal?: () => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onCloseModal }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    jobType: 'Editorial de Moda',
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
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono tracking-[0.25em] text-[#FF3300] uppercase font-bold block">
            "DIRECT AGENCY BOOKING"
          </span>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-white">
            SOLICITAR BOOKING<span className="text-[#FF3300]">.</span>
          </h2>
          <p className="text-xs font-mono text-white/60 tracking-wider uppercase">
            ATENDIMENTO EXCLUSIVO PARA MARCAS, PRODUTORAS & AGÊNCIAS DE MODA
          </p>
        </div>

        {/* Clean OFF-WHITE Industrial Card (Max width 650px) */}
        <div className="bg-[#141418] rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 max-w-2xl mx-auto text-left">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#FF3300] mx-auto" />
              <h3 className="font-syne font-extrabold text-2xl uppercase text-white">"SOLICITAÇÃO ENVIADA COM SUCESSO"</h3>
              <p className="text-sm text-white/70 font-light">
                Obrigado pelo contato! A equipe do modelo Marcos retornará a sua proposta em breve.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                    "NOME / AGÊNCIA"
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
                  <span>ENVIAR PROPOSTA</span>
                  <Send className="w-4 h-4" />
                </button>

                <a
                  href="https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20consultar%20disponibilidade%20para%20o%20modelo%20Marcos."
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
