import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { tigestDemo, demoCompany } from '../../data/tigestDemo';

/*
  Demo interativa do Tigest: simula o fluxo principal do sistema dentro do portfólio,
  com dados fictícios e estado só em memória (nada é enviado ao sistema real).

  Etapas: 1) cliente por CNPJ → 2) diagnóstico da máquina → 3) orçamento →
  4) portal do cliente com assinatura → 5) ordem de serviço.

  Mesmo padrão da ProjectGallery: portal no <body> (o carrossel usa transform),
  role="dialog", Esc fecha, foco no botão de fechar e data-gallery para o
  ProjectsSection não tratar cliques aqui como "clique fora".
*/

interface TigestDemoProps {
    liveUrl?: string;
    onClose: () => void;
}

// Atraso curto para simular consultas (CNPJ, análise da coleta)
const FAKE_DELAY_MS = 600;

const brl = (value: number) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// Cores de status com os tokens do design system do Tigest (--success, --warning, --danger)
const levelStyle: Record<'ok' | 'warn' | 'crit', string> = {
    ok: 'bg-[#6fd3b0]/10 text-[#6fd3b0] border-[#6fd3b0]/30',
    warn: 'bg-[#e8bd62]/10 text-[#e8bd62] border-[#e8bd62]/30',
    crit: 'bg-[#f2937c]/10 text-[#f2937c] border-[#f2937c]/30',
};

// Ícones (Material Symbols) do dock inferior, um por etapa, imitando a navegação do Tigest
const stepIcons = ['person_add', 'monitor_heart', 'request_quote', 'draw', 'build'];

const TigestDemo: React.FC<TigestDemoProps> = ({ liveUrl, onClose }) => {
    const { language } = useLanguage();
    const c = tigestDemo[language];

    const [step, setStep] = useState(0);
    const [maxStep, setMaxStep] = useState(0);
    const [cnpj, setCnpj] = useState(demoCompany.cnpj);
    const [lookup, setLookup] = useState<'idle' | 'loading' | 'done'>('idle');
    const [diag, setDiag] = useState<'idle' | 'loading' | 'done'>('idle');
    const [selected, setSelected] = useState<string[]>(c.services.map(s => s.id));
    const [signMode, setSignMode] = useState<'draw' | 'type'>('draw');
    const [hasDrawn, setHasDrawn] = useState(false);
    const [typedName, setTypedName] = useState('');
    const [portalMsg, setPortalMsg] = useState<string | null>(null);
    const [checked, setChecked] = useState<string[]>([]);
    const [pdfDone, setPdfDone] = useState(false);

    const closeRef = useRef<HTMLButtonElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const drawing = useRef(false);
    const timers = useRef<number[]>([]);

    const later = (fn: () => void) => {
        timers.current.push(window.setTimeout(fn, FAKE_DELAY_MS));
    };

    const goTo = useCallback((n: number) => {
        setStep(n);
        setMaxStep(m => Math.max(m, n));
    }, []);

    useEffect(() => {
        // Trava a rolagem, foca o botão de fechar e devolve o foco ao sair
        const previousFocus = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        const pending = timers.current;
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = previousOverflow;
            pending.forEach(id => window.clearTimeout(id));
            previousFocus?.focus?.();
        };
    }, [onClose]);

    const restart = () => {
        setStep(0); setMaxStep(0); setCnpj(demoCompany.cnpj); setLookup('idle'); setDiag('idle');
        setSelected(c.services.map(s => s.id)); setSignMode('draw'); setHasDrawn(false);
        setTypedName(''); setPortalMsg(null); setChecked([]); setPdfDone(false);
    };

    // ---- Assinatura desenhada (canvas com eventos de ponteiro: mouse, toque e caneta) ----
    const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const canvas = e.currentTarget;
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((e.clientX - rect.left) / rect.width) * canvas.width,
            y: ((e.clientY - rect.top) / rect.height) * canvas.height,
        };
    };
    const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const ctx = e.currentTarget.getContext('2d');
        if (!ctx) return;
        drawing.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        const p = point(e);
        ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#1e293b';
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
    };
    const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!drawing.current) return;
        const ctx = e.currentTarget.getContext('2d');
        if (!ctx) return;
        const p = point(e);
        ctx.lineTo(p.x, p.y); ctx.stroke();
        setHasDrawn(true);
    };
    const endDraw = () => { drawing.current = false; };
    const clearSignature = () => {
        const canvas = canvasRef.current;
        canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
        setHasDrawn(false); setTypedName('');
    };

    const signed = signMode === 'draw' ? hasDrawn : typedName.trim().length >= 3;
    const quoteItems = c.services.filter(s => selected.includes(s.id));
    const total = quoteItems.reduce((sum, s) => sum + s.price, 0);
    const toggle = (list: string[], id: string) => list.includes(id) ? list.filter(x => x !== id) : [...list, id];

    // Estilos copiados dos tokens do Tigest: accent branco (#fff/#121212), card #161616, linha #262626
    const primaryBtn = 'whitespace-nowrap px-5 py-2.5 rounded-full bg-white text-[#121212] text-sm font-semibold hover:bg-[#e5e5e3] transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70';
    const ghostBtn = 'whitespace-nowrap px-5 py-2.5 rounded-full bg-[#161616] border border-[#262626] text-sm font-semibold text-[#d2d2cf] hover:bg-[#242424] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70';
    const field = 'w-full rounded-xl bg-[#1c1c1c] border border-[#262626] px-3.5 py-2.5 text-sm text-[#ededeb] placeholder:text-[#8e8e8a] focus:outline-none focus:border-white/50';
    const box = 'rounded-2xl bg-[#1c1c1c] border border-[#262626]';

    const renderStep = () => {
        switch (step) {
            case 0:
                return (
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="demo-cnpj" className="text-xs uppercase tracking-widest text-[#a9a9a5]">{c.client.cnpjLabel}</label>
                            <div className="flex gap-3">
                                <input id="demo-cnpj" className={field} value={cnpj} onChange={e => setCnpj(e.target.value)} />
                                <button type="button" className={primaryBtn} disabled={lookup === 'loading'}
                                    onClick={() => { setLookup('loading'); later(() => setLookup('done')); }}>
                                    {lookup === 'loading' ? c.client.looking : c.client.lookup}
                                </button>
                            </div>
                        </div>
                        {lookup === 'done' && (
                            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
                                <span className="text-xs text-[#6fd3b0]">✓ {c.client.source}</span>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="demo-name" className="text-xs uppercase tracking-widest text-[#a9a9a5]">{c.client.nameLabel}</label>
                                    <input id="demo-name" className={field} defaultValue={demoCompany.name} />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="demo-address" className="text-xs uppercase tracking-widest text-[#a9a9a5]">{c.client.addressLabel}</label>
                                    <input id="demo-address" className={field} defaultValue={demoCompany.address} />
                                </div>
                                <div><button type="button" className={primaryBtn} onClick={() => goTo(1)}>{c.client.save}</button></div>
                            </motion.div>
                        )}
                    </div>
                );
            case 1:
                return (
                    <div className="flex flex-col gap-5">
                        <div className={`${box} px-4 py-3 text-sm text-[#d2d2cf]`}>{c.diagnosis.machine}</div>
                        {diag !== 'done' ? (
                            <div>
                                <button type="button" className={primaryBtn} disabled={diag === 'loading'}
                                    onClick={() => { setDiag('loading'); later(() => setDiag('done')); }}>
                                    {diag === 'loading' ? c.diagnosis.importing : c.diagnosis.import}
                                </button>
                            </div>
                        ) : (
                            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5">
                                <ul className="flex flex-col gap-2">
                                    {c.diagnosis.metrics.map(m => (
                                        <li key={m.label} className="flex items-center justify-between gap-4 text-sm">
                                            <span className="text-[#a9a9a5]">{m.label}</span>
                                            <span className={`px-2 py-0.5 border text-xs ${levelStyle[m.level]}`}>{m.value}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex items-center gap-3 text-sm">
                                    <span className="text-[#a9a9a5]">{c.diagnosis.status}:</span>
                                    <span className={`px-2.5 py-1 border font-bold uppercase tracking-widest text-xs ${levelStyle.crit}`}>{c.diagnosis.critical}</span>
                                </div>
                                <fieldset className="flex flex-col gap-2">
                                    <legend className="text-xs uppercase tracking-widest text-[#a9a9a5] mb-2">{c.diagnosis.recommended}</legend>
                                    {c.services.map(s => (
                                        <label key={s.id} className="flex items-center gap-3 text-sm text-[#d2d2cf] cursor-pointer">
                                            <input type="checkbox" className="accent-white w-4 h-4" checked={selected.includes(s.id)}
                                                onChange={() => setSelected(list => toggle(list, s.id))} />
                                            {s.name}
                                        </label>
                                    ))}
                                </fieldset>
                                <div><button type="button" className={primaryBtn} disabled={selected.length === 0} onClick={() => goTo(2)}>{c.diagnosis.draftQuote}</button></div>
                            </motion.div>
                        )}
                    </div>
                );
            case 2:
                return (
                    <div className="flex flex-col gap-5">
                        {quoteItems.length === 0 ? (
                            <p className="text-sm text-[#e8bd62]">{c.quote.empty}</p>
                        ) : (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-left text-xs uppercase tracking-widest text-[#a9a9a5] border-b border-[#262626]">
                                        <th className="py-2 font-medium">{c.quote.item}</th>
                                        <th className="py-2 font-medium text-right">{c.quote.price}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {quoteItems.map(s => (
                                        <tr key={s.id} className="border-b border-[#262626]/60">
                                            <td className="py-2.5 text-[#d2d2cf]">{s.name}</td>
                                            <td className="py-2.5 text-right text-[#d2d2cf] font-mono">{brl(s.price)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td className="pt-3 font-bold text-white">{c.quote.total}</td>
                                        <td className="pt-3 text-right font-bold text-white font-mono">{brl(total)}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        )}
                        <div><button type="button" className={primaryBtn} disabled={quoteItems.length === 0} onClick={() => goTo(3)}>{c.quote.send}</button></div>
                    </div>
                );
            case 3:
                return (
                    <div className="flex flex-col gap-5">
                        <div className="text-xs font-mono text-[#a9a9a5] px-3.5 py-2.5 rounded-full bg-[#1c1c1c] border border-[#262626] truncate">🔒 {c.portal.link}</div>
                        {/* Documento como o cliente vê: fundo claro, igual a uma folha */}
                        <div className="bg-[#f5f5f3] text-[#1f1f1f] rounded-2xl p-5 text-sm flex flex-col gap-2">
                            <strong>{c.portal.docTitle}</strong>
                            {quoteItems.map(s => (
                                <div key={s.id} className="flex justify-between gap-4"><span>{s.name}</span><span className="font-mono">{brl(s.price)}</span></div>
                            ))}
                            <div className="flex justify-between gap-4 border-t border-zinc-300 pt-2 font-bold"><span>{c.quote.total}</span><span className="font-mono">{brl(total)}</span></div>
                        </div>
                        <div className="flex gap-2" role="tablist">
                            {(['draw', 'type'] as const).map(mode => (
                                <button key={mode} type="button" role="tab" aria-selected={signMode === mode}
                                    onClick={() => setSignMode(mode)}
                                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border ${signMode === mode ? 'border-white bg-white text-[#121212]' : 'border-[#262626] bg-[#161616] text-[#a9a9a5]'}`}>
                                    {mode === 'draw' ? c.portal.signDraw : c.portal.signType}
                                </button>
                            ))}
                            <button type="button" onClick={clearSignature} className="ml-auto text-xs text-[#a9a9a5] hover:text-white">{c.portal.clear}</button>
                        </div>
                        {signMode === 'draw' ? (
                            <canvas ref={canvasRef} width={600} height={150}
                                aria-label={c.portal.signDraw}
                                className="w-full h-[120px] rounded-2xl bg-white touch-none cursor-crosshair"
                                onPointerDown={startDraw} onPointerMove={moveDraw} onPointerUp={endDraw} onPointerLeave={endDraw} />
                        ) : (
                            <input className={`${field} text-lg italic`} placeholder={c.portal.typePlaceholder}
                                value={typedName} onChange={e => setTypedName(e.target.value)} aria-label={c.portal.typePlaceholder} />
                        )}
                        {portalMsg && <p className="text-sm text-[#e8bd62]" role="status">{portalMsg}</p>}
                        <div className="flex gap-3">
                            <button type="button" className={primaryBtn}
                                onClick={() => { if (!signed) { setPortalMsg(c.portal.needSignature); return; } setPortalMsg(null); goTo(4); }}>
                                {c.portal.approve}
                            </button>
                            <button type="button" className={ghostBtn} onClick={() => setPortalMsg(c.portal.rejected)}>{c.portal.reject}</button>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="flex flex-col gap-5">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className={`${box} px-4 py-3`}>
                                <span className="block text-xs uppercase tracking-widest text-[#a9a9a5]">OS</span>
                                <span className="font-mono text-white">{c.order.number}</span>
                            </div>
                            <div className={`${box} px-4 py-3`}>
                                <span className="block text-xs uppercase tracking-widest text-[#a9a9a5]">{c.order.statusLabel}</span>
                                <span className="text-[#e8bd62]">{c.order.status}</span>
                            </div>
                        </div>
                        <p className="text-xs text-[#6fd3b0]">✓ {c.order.signedBy}{signMode === 'type' && typedName ? ` · ${typedName}` : ''}</p>
                        <fieldset className="flex flex-col gap-2">
                            <legend className="text-xs uppercase tracking-widest text-[#a9a9a5] mb-2">{c.order.checklist}</legend>
                            {quoteItems.map(s => (
                                <label key={s.id} className="flex items-center gap-3 text-sm text-[#d2d2cf] cursor-pointer">
                                    <input type="checkbox" className="accent-[#6fd3b0] w-4 h-4" checked={checked.includes(s.id)}
                                        onChange={() => setChecked(list => toggle(list, s.id))} />
                                    <span className={checked.includes(s.id) ? 'line-through text-[#8e8e8a]' : ''}>{s.name}</span>
                                </label>
                            ))}
                        </fieldset>
                        <div className="flex flex-wrap gap-3 items-center">
                            <button type="button" className={primaryBtn} onClick={() => setPdfDone(true)}>{c.order.pdf}</button>
                            <button type="button" className={ghostBtn} onClick={restart}>{c.restart}</button>
                        </div>
                        {pdfDone && <p className="text-sm text-[#d2d2cf]" role="status">{c.order.pdfDone}</p>}
                        <p className="text-sm font-medium text-white">{c.order.done}</p>
                    </div>
                );
        }
    };

    const titles = [c.client, c.diagnosis, c.quote, c.portal, c.order];

    return createPortal(
        <div data-gallery role="dialog" aria-modal="true" aria-label={`${c.badge}: Tigest`}
            className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm" onClick={onClose}>
            {/* Cabeçalho: selo de demo, aviso de dados fictícios, link para o sistema e fechar */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-10 py-4 border-b border-white/10" onClick={e => e.stopPropagation()}>
                <div className="flex flex-col">
                    <span className="font-label text-[10px] text-red-400 uppercase tracking-[0.3em] font-bold">{c.badge}</span>
                    <h3 className="font-display text-xl md:text-2xl font-black text-white uppercase tracking-tight">Tigest</h3>
                    <span className="text-xs text-[#8e8e8a]">{c.disclaimer}</span>
                </div>
                <div className="flex items-center gap-3">
                    {liveUrl && (
                        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                            {c.openLive} ↗
                        </a>
                    )}
                    <button ref={closeRef} type="button" onClick={onClose} aria-label={c.close}
                        className="w-11 h-11 rounded-full border border-white/15 hover:border-red-400 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-4 md:px-10 py-6" onClick={e => e.stopPropagation()}>
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
                    {/* Etapas: dá para voltar a qualquer etapa já alcançada */}
                    {/* No celular a lista some: a navegação fica no dock, como no Tigest */}
                    <nav aria-label="Etapas" className="hidden md:block md:w-56 shrink-0">
                        <ol className="flex md:flex-col gap-2 overflow-x-auto">
                            {c.steps.map((label, i) => {
                                const reachable = i <= maxStep;
                                return (
                                    <li key={label} className="shrink-0">
                                        <button type="button" disabled={!reachable} onClick={() => setStep(i)}
                                            aria-current={i === step ? 'step' : undefined}
                                            className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm border transition-colors ${
                                                i === step ? 'border-red-400/60 bg-red-500/10 text-white'
                                                    : reachable ? 'border-white/10 text-[#d2d2cf] hover:border-white/30'
                                                        : 'border-white/5 text-zinc-600 cursor-not-allowed'}`}>
                                            <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                                                i < maxStep || (i === 4 && maxStep === 4) ? 'bg-emerald-500/20 text-[#6fd3b0]' : 'bg-white/5'}`}>
                                                {i < maxStep ? '✓' : i + 1}
                                            </span>
                                            {label}
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>

                    {/* "Janela" do sistema simulado */}
                    {/* "Janela" do sistema simulado, com o visual do Tigest: fundo #0b0b0b, cards #161616 e Inter */}
                    <section className="relative flex-1 min-w-0 rounded-[28px] border border-[#262626] bg-[#0b0b0b] text-[#ededeb] overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {/* Cabeçalho do app: logo da empresa (fictícia) e avatar */}
                        <div className="flex items-center gap-3 px-5 md:px-7 pt-5">
                            <span className="w-10 h-10 rounded-xl bg-white text-[#121212] flex items-center justify-center text-sm font-bold">EE</span>
                            <span className="text-[15px] font-semibold">Empresa Exemplo</span>
                            <span className="ml-auto w-10 h-10 rounded-full bg-gradient-to-br from-[#e8bd62] via-[#f2937c] to-[#3a3a3a] border border-[#262626]" aria-hidden="true" />
                        </div>
                        <div className="px-5 md:px-7 pt-6 pb-28 flex flex-col gap-5">
                            <div>
                                <h4 className="text-[26px] leading-tight font-semibold">{titles[step].title}</h4>
                                <p className="text-sm text-[#a9a9a5] mt-1.5">{titles[step].hint}</p>
                            </div>
                            <AnimatePresence mode="wait">
                                <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2 }}
                                    className="rounded-[22px] bg-[#161616] p-5 md:p-6 shadow-[0_1px_0_rgb(255_255_255/0.05)_inset,0_24px_48px_-30px_rgb(0_0_0/0.8)]">
                                    {renderStep()}
                                </motion.div>
                            </AnimatePresence>
                            {step > 0 && (
                                <div>
                                    <button type="button" className="text-xs text-[#a9a9a5] hover:text-white" onClick={() => setStep(step - 1)}>← {c.back}</button>
                                </div>
                            )}
                        </div>
                        {/* Dock flutuante, como a navegação inferior do Tigest: um ícone por etapa */}
                        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1.5 rounded-full bg-[#1c1c1c] border border-[#262626] shadow-[0_24px_60px_-18px_rgb(0_0_0/0.7)]">
                            {stepIcons.map((icon, i) => (
                                <button key={icon} type="button" disabled={i > maxStep} onClick={() => setStep(i)}
                                    aria-label={c.steps[i]} title={c.steps[i]}
                                    className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
                                        i === step ? 'bg-[#2e2e2e] text-white' : 'text-[#a9a9a5] hover:bg-[#242424]'}`}>
                                    <span className="material-symbols-outlined text-[22px]">{icon}</span>
                                    {i === step && <span className="absolute bottom-1 w-1 h-1 rounded-full bg-white" />}
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default TigestDemo;
