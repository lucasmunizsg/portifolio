import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeAll, vi } from 'vitest';
import ProjectsSection from './ProjectsSection';
import { Project } from '../../types';
// ProjectsSection usa useLanguage() internamente, por isso precisa estar dentro do Provider nos testes
import { LanguageProvider } from '../../context/LanguageContext';

beforeAll(() => {
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: vi.fn().mockImplementation(query => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })),
    });
});

describe('ProjectsSection', () => {


    const mockProjects: Project[] = [
        {
            id: "1",
            title: "Project Alpha",
            description: "Description Alpha",
            technologies: ["React"],
            repoUrl: "http://github.com/test",
        },
        {
            id: "2",
            title: "Licits",
            description: "Description Beta",
            warningTag: "Trabalhando nisso",
            technologies: ["Vue"],
            repoUrl: "http://github.com/test2",
        }
    ];

    it('renders all projects', () => {
        render(
            <LanguageProvider>
                <ProjectsSection projects={mockProjects} />
            </LanguageProvider>
        );
        expect(screen.getAllByText('Project Alpha')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Licits')[0]).toBeInTheDocument();
    });

    it('renders warning tag when configured on a project', () => {
        // Verifica se a tag de aviso ("Trabalhando nisso") aparece nos cards com warningTag definido
        render(
            <LanguageProvider>
                <ProjectsSection projects={mockProjects} />
            </LanguageProvider>
        );
        expect(screen.getAllByText('Trabalhando nisso')[0]).toBeInTheDocument();
    });

    it('opens the screens gallery instead of the repository for projects with prints', () => {
        // Projetos com repositório privado (Licits, Dimax) mostram a galeria no segundo clique
        const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
        const withGallery: Project[] = [{
            id: "3",
            title: "Galeria Teste",
            description: "Projeto com prints",
            technologies: ["React"],
            repoUrl: "http://github.com/privado",
            gallery: [
                { src: "/projects/teste/01.webp", caption: "Primeira tela" },
                { src: "/projects/teste/02.webp", caption: "Segunda tela" }
            ]
        }];
        render(
            <LanguageProvider>
                <ProjectsSection projects={withGallery} />
            </LanguageProvider>
        );
        const card = screen.getAllByText('Galeria Teste')[0].closest('.project-card') as HTMLElement;
        fireEvent.click(card); // 1º clique: ativa o card
        fireEvent.click(card); // 2º clique: abre a galeria
        expect(openSpy).not.toHaveBeenCalled();
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(screen.getAllByText('Primeira tela')[0]).toBeInTheDocument();
        // Seta para a direita avança para a próxima tela; Esc fecha
        fireEvent.keyDown(window, { key: 'ArrowRight' });
        // O contador muda na hora; a imagem troca após a animação de saída
        expect(screen.getByText('2 / 2')).toBeInTheDocument();
        fireEvent.keyDown(window, { key: 'Escape' });
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        openSpy.mockRestore();
    });

    it('opens the live product instead of the repository when liveUrl is set', () => {
        // Projetos no ar (ex: Tigest) levam o visitante ao produto no 2º clique
        const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
        const live: Project[] = [{
            id: "4",
            title: "Produto No Ar",
            description: "Projeto publicado",
            technologies: ["Next.js"],
            repoUrl: "http://github.com/repo",
            liveUrl: "https://produto.exemplo/"
        }];
        render(
            <LanguageProvider>
                <ProjectsSection projects={live} />
            </LanguageProvider>
        );
        const card = screen.getAllByText('Produto No Ar')[0].closest('.project-card') as HTMLElement;
        fireEvent.click(card);
        fireEvent.click(card);
        expect(openSpy).toHaveBeenCalledWith("https://produto.exemplo/", '_blank', 'noopener,noreferrer');
        openSpy.mockRestore();
    });

    it('shows a link to the live app inside the gallery when liveUrl is set', () => {
        // Tigest: galeria com telas reais e botão para abrir o sistema no ar
        const project: Project[] = [{
            id: "5",
            title: "Sistema No Ar",
            description: "Projeto com telas e link",
            technologies: ["Next.js"],
            repoUrl: "http://github.com/repo",
            liveUrl: "https://produto.exemplo/",
            gallery: [{ src: "/projects/teste/01.webp", caption: "Painel" }]
        }];
        render(
            <LanguageProvider>
                <ProjectsSection projects={project} />
            </LanguageProvider>
        );
        const card = screen.getAllByText('Sistema No Ar')[0].closest('.project-card') as HTMLElement;
        fireEvent.click(card);
        fireEvent.click(card);
        const link = screen.getByRole('link', { name: /Abrir o sistema/ });
        expect(link).toHaveAttribute('href', 'https://produto.exemplo/');
    });

    it('renders project technologies', () => {
        render(
            <LanguageProvider>
                <ProjectsSection projects={mockProjects} />
            </LanguageProvider>
        );
        expect(screen.getAllByText('React')[0]).toBeInTheDocument();
        expect(screen.getAllByText('Vue')[0]).toBeInTheDocument();
    });

});
