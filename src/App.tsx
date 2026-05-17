import { AnimatePresence, motion, animate } from 'motion/react';
import React, { useState, useRef } from 'react';

const WHATSAPP_NUMBER = '584243087887'; // Replace with actual number

export default function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    amount: '',
    method: 'Pago Móvil',
    refNumber: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [isMethodOpen, setIsMethodOpen] = useState(false);
  const destinationRef = useRef<HTMLElement>(null);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const destinationMsg =
      formData.method === 'Binance Pay'
        ? `Pay ID: 524350300\nTitular: Kuro Gateway`
        : `Banco: Banco Venezolano de Crédito\nTeléfono: 0424-3087887\nTitular: KuroGateway\nCédula: V-19561974`;

    const message = `
*Nueva Referencia de Pago*

*Datos del Cliente*
Nombre: ${formData.fullName}
Monto: ${formData.amount}
Método: ${formData.method}
Referencia: ${formData.refNumber}
Fecha: ${formData.date}

*Destino*
${destinationMsg}
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAF6] relative overflow-hidden">
      {/* Background Glow */}
      <motion.div
        key={`glow-${formData.method}`}
        initial={{ opacity: 0.05, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] blur-[120px] rounded-full pointer-events-none"
        style={{
          backgroundColor:
            formData.method === 'Binance Pay' ? '#FCD535' : '#FF5600',
        }}
      />

      {/* Ambient Flash */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`flash-${formData.method}`}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0 pointer-events-none z-0 mix-blend-multiply"
          style={{
            background:
              formData.method === 'Binance Pay'
                ? 'radial-gradient(circle at center, rgba(252,213,53,0.15) 0%, transparent 60%)'
                : 'radial-gradient(circle at center, rgba(255,86,0,0.1) 0%, transparent 60%)',
          }}
        />
      </AnimatePresence>

      <motion.div
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          layout: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
        }}
        className="w-full max-w-[480px] mx-auto px-6 pt-8 pb-12 space-y-12 relative z-10 flex flex-col"
      >
        {/* Logo / Marca */}
        <div className="flex items-center gap-2">
          <div className="w-[6px] h-[6px] rounded-full bg-[#FF5600]" />
          <span className="text-[14px] font-semibold text-[#111111] tracking-[-0.01em]">
            KuroGateway
          </span>
        </div>

        {/* Header / Hero */}
        <header className="space-y-4">
          <h1 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#111111]">
            KuroGateway Pay
          </h1>
          <p className="text-[15px] font-normal leading-[1.7] text-[#6B6B6B] max-w-[320px]">
            Checkout manual seguro para servicios de KuroGateway.
          </p>
        </header>

        {/* Content Container */}
        <div className="space-y-8">
          {/* Payment Destination (Dynamic Cards) */}
          <motion.section
            ref={destinationRef}
            layout
            className="bg-brand-surface/60 backdrop-blur-sm rounded-[2.5rem] p-8 sm:p-10 shadow-soft border border-white/40 overflow-hidden relative"
          >
            <motion.h2
              layout="position"
              className="text-[10px] uppercase tracking-[0.2em] text-brand-text/40 font-semibold mb-8 text-center"
            >
              Destino de {formData.method}
            </motion.h2>

            <div className="relative">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={formData.method}
                  initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {formData.method === 'Binance Pay' ? (
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex flex-col overflow-hidden bg-black/[0.02] border border-black/[0.03] rounded-2xl group hover:bg-black/[0.04] transition-colors cursor-pointer">
                        <div className="w-full aspect-square relative bg-white overflow-hidden p-6">
                          <img
                            src="/qr-image.png"
                            alt="Código QR Binance Pay"
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-[11px] text-white font-medium tracking-wide">
                              Escanear
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-center py-6 px-4 border-t border-black/[0.03]">
                          <span className="text-[9px] uppercase tracking-[0.15em] text-brand-text/50 font-bold">
                            Escanear Código QR
                          </span>
                          <p className="mt-2 text-[11px] text-brand-text/60 font-medium text-center">
                            El pago se realizará en la moneda{' '}
                            <span className="text-brand-text-dark font-bold">
                              USDT
                            </span>
                          </p>
                        </div>
                      </div>
                      <InfoCard label="ID de Binance Pay" value="524350300" />
                      <InfoCard label="Titular" value="Kuro Gateway" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4">
                      <InfoCard
                        label="Banco"
                        value="Banco Venezolano de Crédito"
                      />
                      <InfoCard label="Pago Móvil" value="0424-3087887" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InfoCard label="Titular" value="KuroGateway" />
                        <InfoCard label="Cédula" value="V-19561974" />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.section>

          {/* User Form Section */}
          <motion.section
            layout
            className="bg-brand-surface rounded-[2.5rem] p-8 sm:p-12 shadow-soft border border-black/[0.02]"
          >
            <motion.h2
              layout="position"
              className="text-[10px] uppercase tracking-[0.2em] text-brand-text/40 font-semibold mb-10 text-center"
            >
              Confirma Tu Pago
            </motion.h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <InputField
                label="Nombre Completo"
                name="fullName"
                value={formData.fullName}
                onChange={handleFormChange}
                placeholder="ej. Satoshi Nakamoto"
                required
              />

              <div className="flex flex-col sm:flex-row gap-8">
                <div className="flex-1">
                  <InputField
                    label="Monto"
                    name="amount"
                    value={formData.amount}
                    onChange={handleFormChange}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="flex-1 relative z-20">
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-brand-text/60 mb-3 font-semibold">
                    Método
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsMethodOpen(!isMethodOpen)}
                      className="w-full bg-black/[0.02] border border-black/[0.04] rounded-2xl px-5 py-4 text-sm font-medium text-brand-text-dark text-left focus:outline-none focus:ring-2 focus:ring-brand-accent/10 focus:border-brand-accent/20 transition-all cursor-pointer flex items-center justify-between"
                    >
                      {formData.method}
                      <svg
                        className={`w-4 h-4 text-brand-text/40 transition-transform duration-300 ${
                          isMethodOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    <AnimatePresence>
                      {isMethodOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsMethodOpen(false)}
                          />

                          <motion.div
                            initial={{
                              opacity: 0,
                              y: -10,
                              scale: 0.95,
                              filter: 'blur(8px)',
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              scale: 1,
                              filter: 'blur(0px)',
                            }}
                            exit={{
                              opacity: 0,
                              y: -10,
                              scale: 0.95,
                              filter: 'blur(8px)',
                            }}
                            transition={{
                              duration: 0.3,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute top-[calc(100%+8px)] left-0 w-full z-50 bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.12)] rounded-3xl p-1.5 overflow-hidden ring-1 ring-black/5"
                          >
                            {['Pago Móvil', 'Binance Pay'].map((method) => (
                              <button
                                key={method}
                                type="button"
                                onClick={() => {
                                  if (formData.method !== method) {
                                    setFormData({ ...formData, method });
                                    setTimeout(() => {
                                      if (destinationRef.current) {
                                        const rect =
                                          destinationRef.current.getBoundingClientRect();
                                        const targetPosition =
                                          window.scrollY + rect.top - 32;

                                        // Animar el scroll de manera fluida usando framer-motion
                                        animate(
                                          window.scrollY,
                                          targetPosition,
                                          {
                                            type: 'tween',
                                            ease: 'easeInOut',
                                            duration: 0.8,
                                            onUpdate: (latest) =>
                                              window.scrollTo(0, latest),
                                          }
                                        );
                                      }
                                    }, 400); // Dar tiempo a que termine el popLayout para evitar tirones
                                  }
                                  setTimeout(() => setIsMethodOpen(false), 150);
                                }}
                                className={`w-full text-left px-5 py-3 rounded-2xl text-sm font-medium transition-colors duration-300 relative ${
                                  formData.method === method
                                    ? 'text-[#FF5600]'
                                    : 'text-brand-text-dark hover:bg-white/40'
                                }`}
                              >
                                {formData.method === method && (
                                  <motion.div
                                    layoutId="active-method"
                                    className="absolute inset-0 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-2xl ring-1 ring-black/[0.04]"
                                    transition={{
                                      type: 'spring',
                                      bounce: 0.2,
                                      duration: 0.6,
                                    }}
                                  />
                                )}
                                <span className="relative z-10">{method}</span>
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <InputField
                  label="Número de Referencia"
                  name="refNumber"
                  value={formData.refNumber}
                  onChange={handleFormChange}
                  placeholder="Últimos 4-6 dígitos"
                  required
                />

                <InputField
                  label="Fecha de Pago"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="pt-8 space-y-4">
                <p className="text-[11px] text-center text-brand-text/50 font-light">
                  Se abrirá WhatsApp para enviar la referencia. Tu acceso será
                  confirmado manualmente después de la verificación del pago.
                </p>
                <button
                  type="submit"
                  className="w-full bg-brand-text-dark hover:bg-black text-white font-medium text-sm py-5 rounded-2xl shadow-xl shadow-black/5 hover:shadow-black/10 transition-all duration-500 transform hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-3 group"
                >
                  Enviar Referencia
                  <svg
                    className="w-5 h-5 text-brand-accent group-hover:translate-x-1.5 transition-transform duration-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </motion.section>
        </div>

        {/* Footer */}
        <footer className="py-12 border-t border-[#111111]/[0.03]">
          <div className="container">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-[5px] h-[5px] rounded-full bg-[#111111]/20" />
                <span className="text-[11px] text-[#6B6B6B]/60">
                  KuroGateway
                </span>
              </div>
              <p className="text-[11px] text-[#6B6B6B]/50">© 2026</p>
            </div>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={handleCopy}
      className="bg-black/[0.02] border border-black/[0.03] rounded-2xl px-6 py-4 space-y-1 group hover:bg-black/[0.03] transition-colors cursor-pointer relative"
    >
      <span className="block text-[9px] uppercase tracking-[0.15em] text-brand-text/40 font-bold">
        {label}
      </span>
      <span className="block text-sm font-medium text-brand-text-dark/90 pr-6">
        {value}
      </span>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-text/40 group-hover:text-brand-accent transition-colors">
        {copied ? (
          <svg
            className="w-4 h-4 text-green-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : (
          <svg
            className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-3">
      <label className="block text-[10px] uppercase tracking-[0.15em] text-brand-text/60 font-semibold">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-black/[0.02] border border-black/[0.04] rounded-2xl px-5 py-4 text-sm font-medium text-brand-text-dark placeholder:text-brand-text/30 focus:outline-none focus:ring-2 focus:ring-brand-accent/10 focus:border-brand-accent/20 hover:bg-black/[0.04] transition-all"
      />
    </div>
  );
}
