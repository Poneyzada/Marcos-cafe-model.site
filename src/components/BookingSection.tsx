import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Mail, Building2, MapPin, Phone } from 'lucide-react';

interface BookingSectionProps {
  onCloseModal?: () => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onCloseModal }) => {
  const [submitted, setSubmitted] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<'rio' | 'salvador'>('rio');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    jobType: 'Editorial de Moda',
    message: '',
  });

  // Dynamic Agency Data based on Selection
  const agencyInfo = {
    rio: {
      name: '40 Graus Models — Sede Rio de Janeiro',
      address: 'Av. das Américas, 500 – BL. 22D SL. 320 – Shopping Downtown – Barra da Tijuca, Rio de Janeiro/RJ – CEP: 22640-100',
      phoneText: '+55 (21) 2537-9433 | (21) 3689-1841',
      whatsappNum: '552125379433',
      email: 'rio@40grausmodels.com',
      whatsappMsg: encodeURIComponent(
        `Olá! Gostaria de consultar disponibilidade e booking para o modelo Marcos Café via 40 Graus Models (Sede Rio de Janeiro).`
      ),
    },
    salvador: {
      name: '40 Graus Models — Unidade Salvador/BA',
      address: 'Avenida Oceânica, 551 – sala 214 – Edf. Barra Center – Barra, Salvador/BA – CEP: 40140-900',
      phoneText: '+55 (71) 3510-1792',
      whatsappNum: '557135101792',
      email: 'bahia@40grausmodels.com',
      whatsappMsg: encodeURIComponent(
        `Olá! Gostaria de consultar disponibilidade e booking para o modelo Marcos Café via 40 Graus Models (Unidade Salvador/BA).`
      ),
    },
  };

  const currentAgency = agencyInfo[selectedLocation];

  // Handle Form Submission via Direct Email Link
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const emailSubject = encodeURIComponent(`Proposta de Booking - Modelo Marcos Café [${formData.jobType}]`);
    const emailBody = encodeURIComponent(
      `Agência Destino: ${currentAgency.name}\n` +
      `Contratante / Produtor: ${formData.name}\n` +
      `E-mail de Contato: ${formData.email}\n` +
      `Tipo de Projeto: ${formData.jobType}\n\n` +
      `Detalhes da Produção:\n${formData.message}`
    );

    window.open(`mailto:${currentAgency.email}?subject=${emailSubject}&body=${emailBody}`, '_blank');

    setTimeout(() => {
      setSubmitted(false);
      if (onCloseModal) onCloseModal();
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0D0E] text-white border-t border-white/10 relative overflow-hidden select-none">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF3300]/15 border border-[#FF3300]/30 text-[#FF3300] text-xs font-mono font-bold uppercase tracking-widest">
            <Building2 className="w-3.5 h-3.5" />
            <span>MOTHER AGENCY: 40 GRAUS MODELS</span>
          </div>
          <h2 className="font-syne font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-white">
            AGENCIAMENTO & BOOKING<span className="text-[#FF3300]">.</span>
          </h2>
          <p className="text-xs font-mono text-white/60 tracking-wider uppercase">
            SELECIONE A UNIDADE DA AGÊNCIA PARA CONTATO DIRETO
          </p>
        </div>

        {/* Dynamic Location Selector Tabs */}
        <div className="mb-8 max-w-lg mx-auto grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedLocation('rio')}
            className={`p-4 rounded-2xl font-syne font-bold text-xs uppercase tracking-wider transition-all border flex items-center justify-center gap-2 ${
              selectedLocation === 'rio'
                ? 'bg-[#FF3300] text-white border-[#FF3300] shadow-xl shadow-[#FF3300]/30 scale-[1.02]'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>RIO DE JANEIRO (SEDE)</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedLocation('salvador')}
            className={`p-4 rounded-2xl font-syne font-bold text-xs uppercase tracking-wider transition-all border flex items-center justify-center gap-2 ${
              selectedLocation === 'salvador'
                ? 'bg-[#FF3300] text-white border-[#FF3300] shadow-xl shadow-[#FF3300]/30 scale-[1.02]'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>SALVADOR (BAHIA)</span>
          </button>
        </div>

        {/* Selected Agency Information Card */}
        <div className="mb-10 bg-[#141418] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4 text-left shadow-xl max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono text-[#FF3300] uppercase font-bold tracking-widest block">"UNIDADE SELECIONADA"</span>
              <h3 className="font-syne font-extrabold text-xl text-white uppercase">{currentAgency.name}</h3>
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-white/5 rounded-full border border-white/10 text-white/70 w-fit">
              40 GRAUS MODELS
            </span>
          </div>

          <div className="space-y-2 text-xs font-mono text-white/70">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FF3300] shrink-0 mt-0.5" />
              <span>{currentAgency.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#FF3300] shrink-0" />
              <span className="text-white font-bold">{currentAgency.phoneText}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#FF3300] shrink-0" />
              <a href={`mailto:${currentAgency.email}`} className="text-[#FF3300] underline font-bold hover:opacity-80">
                {currentAgency.email}
              </a>
            </div>
          </div>

          {/* Quick Direct CTA Buttons for Selected Location */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`https://wa.me/${currentAgency.whatsappNum}?text=${currentAgency.whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full font-syne uppercase text-xs tracking-widest shadow-lg flex items-center justify-center gap-2 py-3.5 rounded-xl"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WHATSAPP {selectedLocation === 'rio' ? 'RIO' : 'BAHIA'}</span>
            </a>

            <a
              href={`mailto:${currentAgency.email}?subject=${encodeURIComponent(`Consulta de Booking - Marcos Café`)}`}
              className="btn-primary w-full font-syne uppercase text-xs tracking-widest shadow-lg flex items-center justify-center gap-2 py-3.5 rounded-xl !bg-white/10 hover:!bg-white/20 !text-white border border-white/20"
            >
              <Mail className="w-4 h-4 text-[#FF3300]" />
              <span>ENVIAR E-MAIL DIRETO</span>
            </a>
          </div>
        </div>

        {/* Detailed Proposal Form Container */}
        <div className="bg-[#141418] rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 max-w-2xl mx-auto text-left">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#FF3300] mx-auto" />
              <h3 className="font-syne font-extrabold text-2xl uppercase text-white">"PROPOSTA REGISTRADA COM SUCESSO"</h3>
              <p className="text-sm text-white/70 font-light">
                Obrigado pelo contato! O seu aplicativo de e-mail foi aberto com os dados direcionados para a agência <strong className="text-white">{currentAgency.name}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-[#FF3300] font-bold text-center">
                📌 REGISTRO DO MODELO MARCOS CAFÉ: <span className="text-white font-normal">[AGUARDANDO NÚMERO CÓDIGO]</span>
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

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary w-full font-syne uppercase text-xs tracking-widest shadow-xl shadow-[#FF3300]/25 flex items-center justify-center gap-2 py-4 rounded-xl"
                >
                  <span>ENVIAR PROPOSTA COMPLETA VIA E-MAIL</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
