import React, { useState } from 'react';
import { CheckCircle2, MapPin, Building2 } from 'lucide-react';
import { LiquidMetalButton } from './ui/liquid-metal-button';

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

  const agencyData = {
    rio: {
      name: '40 Graus Models — Sede Rio de Janeiro',
      address: 'Av. das Américas, 500 – Shopping Downtown – Barra da Tijuca, RJ',
      phone: '+55 (21) 2537-9433',
      email: 'rio@40grausmodels.com',
      whatsappNum: '552125379433',
    },
    salvador: {
      name: '40 Graus Models — Unidade Salvador/BA',
      address: 'Avenida Oceânica, 551 – Edf. Barra Center – Barra, Salvador/BA',
      phone: '+55 (71) 3510-1792',
      email: 'bahia@40grausmodels.com',
      whatsappNum: '557135101792',
    },
  };

  const currentAgency = agencyData[selectedLocation];

  // Submit via Email
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const subject = encodeURIComponent(`Proposta de Booking - Modelo Marcos Café [${formData.jobType}]`);
    const body = encodeURIComponent(
      `Agência Destino: ${currentAgency.name}\n` +
      `Contratante / Produtor: ${formData.name || 'Não informado'}\n` +
      `E-mail de Contato: ${formData.email || 'Não informado'}\n` +
      `Tipo de Projeto: ${formData.jobType}\n\n` +
      `Detalhes da Produção:\n${formData.message || 'Sem detalhes informados'}`
    );

    window.open(`mailto:${currentAgency.email}?subject=${subject}&body=${body}`, '_blank');

    setTimeout(() => {
      setSubmitted(false);
      if (onCloseModal) onCloseModal();
    }, 4000);
  };

  // Submit via WhatsApp
  const handleWhatsAppSubmit = () => {
    const text = encodeURIComponent(
      `Olá! Gostaria de solicitar booking para o modelo Marcos Café via 40 Graus Models (${selectedLocation === 'rio' ? 'Rio de Janeiro' : 'Salvador'}).\n\n` +
      `*Contratante:* ${formData.name || 'Consulta Direta'}\n` +
      `*Projeto:* ${formData.jobType}\n` +
      `*Detalhes:* ${formData.message || 'Aguardando informações'}`
    );
    window.open(`https://wa.me/${currentAgency.whatsappNum}?text=${text}`, '_blank');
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
            SOLICITAR BOOKING<span className="text-[#FF3300]">.</span>
          </h2>
          <p className="text-xs font-mono text-white/60 tracking-wider uppercase">
            PREENCHA OS DADOS PARA CONTATO COM A AGÊNCIA
          </p>
        </div>

        {/* STEP 1: LOCATION SELECTOR PILLS */}
        <div className="mb-8 max-w-xl mx-auto text-center">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-4">
            "PASSO 1: SELECIONE A UNIDADE DA AGÊNCIA"
          </span>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedLocation('rio')}
              className={`px-6 py-3.5 rounded-full font-syne font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                selectedLocation === 'rio'
                  ? 'bg-[#FF3300] text-white border-[#FF3300] shadow-xl shadow-[#FF3300]/35 scale-[1.03]'
                  : 'bg-[#141418] text-white/60 border-white/15 hover:border-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>RIO DE JANEIRO (SEDE)</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedLocation('salvador')}
              className={`px-6 py-3.5 rounded-full font-syne font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                selectedLocation === 'salvador'
                  ? 'bg-[#FF3300] text-white border-[#FF3300] shadow-xl shadow-[#FF3300]/35 scale-[1.03]'
                  : 'bg-[#141418] text-white/60 border-white/15 hover:border-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>SALVADOR (BAHIA)</span>
            </button>
          </div>
        </div>

        {/* STEP 2: FORM CARD */}
        <div className="bg-[#141418] rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 max-w-2xl mx-auto text-left">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#FF3300] mx-auto" />
              <h3 className="font-syne font-extrabold text-2xl uppercase text-white">"PROPOSTA ENVIADA COM SUCESSO"</h3>
              <p className="text-sm text-white/70 font-light">
                Obrigado! O seu aplicativo de e-mail foi aberto direcionado para a agência <strong className="text-white">{currentAgency.name}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              
              {/* Active Location Info Bar */}
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-2">
                <div className="flex items-center gap-2 text-white/80">
                  <MapPin className="w-4 h-4 text-[#FF3300] shrink-0" />
                  <span className="font-bold text-white">{currentAgency.name}</span>
                </div>
                <span className="text-white/50 text-[11px]">{currentAgency.address}</span>
              </div>

              {/* Form Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-white/60 uppercase font-bold tracking-wider">
                    "SEU NOME / AGÊNCIA CONTRATANTE"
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
                    "SEU E-MAIL PROFISSIONAL"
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
                  "DETALHES DA PRODUÇÃO / DATAS"
                </label>
                <textarea
                  rows={4}
                  placeholder="Descreva o local da gravação, diárias previstas e detalhes da campanha..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none"
                />
              </div>

              {/* Model Registration Code Slot */}
              <div className="text-[11px] font-mono text-white/40 text-center">
                REGISTRO DO MODELO MARCOS CAFÉ: <span className="text-[#FF3300] font-bold">[AGUARDANDO NÚMERO CÓDIGO]</span>
              </div>

              {/* STEP 3: FINAL ACTION BUTTONS (RED FOR EMAIL, GREEN FOR WHATSAPP) */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                
                {/* Button 1: Submit via Email */}
                <LiquidMetalButton
                  label="ENVIAR POR E-MAIL"
                  width={240}
                  variant="red"
                  onClick={() => {
                    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
                    handleEmailSubmit(fakeEvent);
                  }}
                />

                {/* Button 2: Submit via WhatsApp */}
                <LiquidMetalButton
                  label="ENVIAR VIA WHATSAPP"
                  width={240}
                  variant="green"
                  onClick={handleWhatsAppSubmit}
                />

              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
