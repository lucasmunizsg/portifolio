import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Project } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

/*
  Galeria em tela cheia com os prints de um projeto.
  Substitui o link para o GitHub nos projetos com repositório privado (Licits e Dimax),
  que levava o visitante a uma página 404.

  - Renderizada via portal no <body>: o carrossel usa transform (animate-marquee),
    o que quebraria o position: fixed se o modal ficasse dentro do card.
  - Teclado: Esc fecha, setas navegam. O foco vai para o botão de fechar ao abrir
    e volta para o elemento anterior ao fechar.
  - data-gallery: usado pelo ProjectsSection para não tratar cliques aqui como "clique fora".
*/

interface ProjectGalleryProps {
    project: Project;
    onClose: () => void;
}

const ProjectGallery: React.FC<ProjectGalleryProps> = ({ project, onClose }) => {
    const { t } = useLanguage();
    const images = project.gallery ?? [];
    const [index, setIndex] = useState(0);
    const closeRef = useRef<HTMLButtonElement>(null);

    const prev = useCallback(() => setIndex(i => (i - 1 + images.length) % images.length), [images.length]);
    const next = useCallback(() => setIndex(i => (i + 1) % images.length), [images.length]);

    useEffect(() => {
        // Guarda o foco anterior, trava a rolagem da página e foca o botão de fechar
        const previousFocus = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowLeft') prev();
            else if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus?.();
        };
    }, [onClose, prev, next]);

    if (images.length === 0) return null;
    const current = images[index];
    // Prints de celular são verticais: limitam pela altura para não estourar a tela
    const isPortrait = current.src.includes('mobile');

    return createPortal(
        <div
            data-gallery
            role="dialog"
            aria-modal="true"
            aria-label={`${t('projects.galleryTitle') as string}: ${project.title}`}
            className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
            onClick={onClose}
        >
            {/* Cabeçalho: nome do projeto, contador e botão de fechar */}
            <div className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-white/10" onClick={e => e.stopPropagation()}>
                <div className="flex flex-col">
                    <span className="font-label text-[10px] text-red-400 uppercase tracking-[0.3em] font-bold">
                        {t('projects.galleryTitle') as string}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl font-black text-white uppercase tracking-tight">
                        {project.title}
                    </h3>
                </div>
                <div className="flex items-center gap-6">
                    {/* Projetos no ar (ex: Tigest): a galeria mostra as telas e também leva ao sistema real */}
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-white/15 hover:border-red-400 text-xs uppercase tracking-widest text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
                            {t('projects.galleryLive') as string}
                            <span className="material-symbols-outlined text-base">arrow_outward</span>
                        </a>
                    )}
                    <span className="font-label text-xs text-zinc-400 tracking-widest" aria-live="polite">
                        {index + 1} / {images.length}
                    </span>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        aria-label={t('projects.galleryClose') as string}
                        className="w-11 h-11 rounded-full border border-white/15 hover:border-red-400 text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>
            </div>

            {/* Área principal: imagem atual com setas de navegação */}
            <div className="relative flex-1 flex items-center justify-center px-4 md:px-20 py-6 min-h-0">
                <button
                    type="button"
                    onClick={e => { e.stopPropagation(); prev(); }}
                    aria-label={t('projects.galleryPrev') as string}
                    className="absolute left-2 md:left-6 z-10 w-11 h-11 rounded-full bg-white/5 border border-white/15 hover:border-red-400 text-white flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                    <span className="material-symbols-outlined">chevron_left</span>
                </button>

                <AnimatePresence mode="wait">
                    <motion.figure
                        key={current.src}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col items-center gap-4 max-h-full"
                        onClick={e => e.stopPropagation()}
                    >
                        <img
                            src={current.src}
                            alt={current.caption}
                            className={`object-contain border border-white/10 shadow-[0_0_40px_rgba(239,68,68,0.15)] ${
                                isPortrait ? 'max-h-[65vh] w-auto' : 'max-h-[65vh] max-w-full'
                            }`}
                        />
                        <figcaption className="font-body text-sm text-zinc-300 text-center">
                            {current.caption}
                        </figcaption>
                    </motion.figure>
                </AnimatePresence>

                <button
                    type="button"
                    onClick={e => { e.stopPropagation(); next(); }}
                    aria-label={t('projects.galleryNext') as string}
                    className="absolute right-2 md:right-6 z-10 w-11 h-11 rounded-full bg-white/5 border border-white/15 hover:border-red-400 text-white flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </div>

            {/* Miniaturas: acesso direto a qualquer tela */}
            <div className="px-6 md:px-10 pb-6 overflow-x-auto" onClick={e => e.stopPropagation()}>
                <div className="flex gap-3 w-max mx-auto">
                    {images.map((img, i) => (
                        <button
                            key={img.src}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={img.caption}
                            aria-current={i === index}
                            className={`shrink-0 h-14 md:h-16 border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
                                i === index ? 'border-red-400 opacity-100' : 'border-white/10 opacity-40 hover:opacity-80'
                            }`}
                        >
                            <img src={img.src} alt="" loading="lazy" className="h-full w-auto object-cover" />
                        </button>
                    ))}
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ProjectGallery;
