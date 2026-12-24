import { Profile, Project, Experience, Education, Skill, ResumeVersion, SocialLink } from '../types';
import { LINKS } from '../config/links';

export const profileDataEn: Profile = {
    name: "Lucas Muniz",
    role: "Software Developer",
    bio: "Software Developer, Network and Computer Infrastructure analyst. I combine analytical thinking and business vision to create modern solutions using current tools, always seeking the best solution for each business, thus solving complex problems and generating real value.",
    email: LINKS.email,
    phone: LINKS.phone
};

export const projectsDataEn: Project[] = [
    {
        id: "1",
        title: "Lessons Platform",
        description: "Management system for independent teachers integrated with AI. (In production)",
        summary: "",
        technologies: ["TypeScript", "Tailwind", "PostgreSQL", "Firebase", "Claude", "Gemini API"],
        repoUrl: LINKS.github,
        liveUrl: "",
        // Default cover (progress.jpg), since this project doesn't have its own image yet
        imageUrl: "/progress.jpg"
    },
    {
        id: "2",
        // Renomeado de "Oportunidade Certa" para "Licits" (nome próprio da marca), com tag de aviso "Working on it"
        title: "Licits",
        // Descrição e stack atualizadas a partir do levantamento do repositório (Habilidades-Licits-Dimax.md)
        description: "B2B SaaS that monitors Brazil's public procurement portal (PNCP) and alerts suppliers to matching bids, with a bid pipeline, PDF dossiers and AI-powered tender analysis. Since 03/2026; pre-launch, already in real use by my own company.",
        summary: "",
        warningTag: "Working on it",
        technologies: ["React", "TypeScript", "Tailwind", "FastAPI", "Python", "PostgreSQL", "Supabase", "Docker", "Claude", "Gemini", "Maritaca"],
        repoUrl: LINKS.github,
        // Capa recortada (4:5) do print real do dashboard; demais prints em public/projects/licits/
        imageUrl: "/projects/licits/capa.webp",
        // Prints reais (dados de exemplo) exibidos na galeria; o repositório é privado
        gallery: [
            { src: "/projects/licits/00-landing.webp", caption: "Landing page" },
            { src: "/projects/licits/02-dashboard.webp", caption: "Dashboard with today's opportunities" },
            { src: "/projects/licits/03-oportunidades.webp", caption: "Searching opportunities on PNCP" },
            { src: "/projects/licits/04-detalhe-visao-geral.webp", caption: "Bid details" },
            { src: "/projects/licits/05-detalhe-itens.webp", caption: "Bid items" },
            { src: "/projects/licits/06-detalhe-analise-ia.webp", caption: "AI-generated tender analysis" },
            { src: "/projects/licits/07-funil.webp", caption: "Bid pipeline" },
            { src: "/projects/licits/08-alertas.webp", caption: "Keyword alerts" },
            { src: "/projects/licits/09-perfil-equipe.webp", caption: "Company team and invites" },
            { src: "/projects/licits/10-assinatura.webp", caption: "Plans and subscription" },
            { src: "/projects/licits/12-mobile-dashboard.webp", caption: "Mobile dashboard" },
            { src: "/projects/licits/11-mobile-oportunidades.webp", caption: "Mobile opportunities" },
            { src: "/projects/licits/13-mobile-funil.webp", caption: "Mobile pipeline" },
            { src: "/projects/licits/01-login.webp", caption: "Login" }
        ],
    },
    {
        id: "3",
        // Projeto "Dimax" com tag de aviso "Working on it"
        title: "Dimax",
        // Descrição e stack atualizadas a partir do levantamento do repositório (Habilidades-Licits-Dimax.md)
        description: "Personal and shared finance PWA (workspaces) with cards and bills, Open Finance, recurring billing and an AI assistant with tool calling. Since 11/2025; pre-launch, already managing my finances and those of invited members.",
        summary: "",
        warningTag: "Working on it",
        technologies: ["React", "TypeScript", "Tailwind", "Firebase", "Vercel", "PWA", "Open Finance", "Gemini"],
        repoUrl: LINKS.github,
        // Capa recortada (4:5) do print real do dashboard; demais prints em public/projects/dimax/
        imageUrl: "/projects/dimax/capa.webp",
        // Prints reais (dados de exemplo) exibidos na galeria; o repositório é privado
        gallery: [
            { src: "/projects/dimax/01-dashboard.webp", caption: "Dashboard" },
            { src: "/projects/dimax/02-analytics.webp", caption: "Spending analysis and forecast" },
            { src: "/projects/dimax/03-lancamentos.webp", caption: "Transactions" },
            { src: "/projects/dimax/04-assinaturas.webp", caption: "Subscriptions and recurring bills" },
            { src: "/projects/dimax/05-cartoes.webp", caption: "Cards and bills" },
            { src: "/projects/dimax/06-parcelamentos.webp", caption: "Installments" },
            { src: "/projects/dimax/07-objetivos.webp", caption: "Goals" },
            { src: "/projects/dimax/08-simulador.webp", caption: "Purchase simulator" },
            { src: "/projects/dimax/09-lista-de-compras.webp", caption: "Real-time collaborative shopping list" },
            { src: "/projects/dimax/10-planos.webp", caption: "Plans" },
            { src: "/projects/dimax/00-login.webp", caption: "Login" }
        ],
    },
    {
        // Novo projeto Tigest (fonte: resume-source/Habilidades-Tigest.md). Capa: print do painel simulado na apresentação do Tigest (dados fictícios)
        id: "tigest",
        title: "Tigest",
        description: "Multi-tenant management and documentation system for IT service providers: work orders, quotes, technical documents with PDF and client e-signature by link, asset rental and automated machine diagnostics. Since 09/2026; already live and in use.",
        summary: "",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind", "PostgreSQL", "Prisma", "Neon", "Vercel"],
        repoUrl: LINKS.github,
        // Produto no ar: o botão "Abrir o sistema" da galeria leva ao site
        liveUrl: "https://tigest.vercel.app/",
        imageUrl: "/projects/tigest/capa.jpg",
        // Telas reais do sistema (dados de teste; CNPJ, endereço, telefones e chave PIX borrados)
        gallery: [
            { src: "/projects/tigest/01-painel.webp", caption: "Dashboard with metrics and work-order flow" },
            { src: "/projects/tigest/02-clientes.jpg", caption: "Clients with service history" },
            { src: "/projects/tigest/03-patrimonio.webp", caption: "Assets and machine status" },
            { src: "/projects/tigest/04-ordens-de-servico.webp", caption: "Work orders and document flow" },
            { src: "/projects/tigest/05-os-detalhe.webp", caption: "Work order details with linked documents" },
            { src: "/projects/tigest/06-os-documento.webp", caption: "Work order document ready for A4/PDF" },
            { src: "/projects/tigest/07-orcamentos.webp", caption: "Proposals and quotes" },
            { src: "/projects/tigest/08-orcamento-detalhe.webp", caption: "Quote with conversion to work order" },
            { src: "/projects/tigest/09-orcamento-documento.webp", caption: "Quote document with items and total" },
            { src: "/projects/tigest/10-laudos.webp", caption: "Technical reports and diagnostics collector" }
        ]
    },
    {
        id: "4",
        // Renamed from "Agricultural Assistant" to "Agrogest"
        title: "Agrogest",
        description: "Resource and proposal management for agricultural-sector companies, with an AI assistant and workflows. (In production)",
        summary: "",
        technologies: ["TypeScript", "Tailwind", "PostgreSQL", "Firebase", "Claude"],
        repoUrl: LINKS.github,
        imageUrl: "/Agrogest.png"
    },
    {
        id: "5",
        title: "Pixels Art",
        description: "Game to change the colors of a square.",
        summary: "",
        technologies: ["HTML", "CSS", "JavaScript"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "6",
        title: "Unit Test",
        description: "Unit tests written for a pre-existing codebase.",
        summary: "",
        technologies: ["JavaScript"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "7",
        title: "Shopping Cart",
        description: "E-commerce page with options to add and remove products from the cart, consuming the Mercado Livre API.",
        summary: "",
        technologies: ["JavaScript", "Mercado Livre API"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "8",
        title: "PowerBI Analyst",
        description: "Dynamic dashboard for detailed analysis of a spreadsheet.",
        summary: "",
        technologies: ["Power BI"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "9",
        title: "ETL with AI and Python",
        description: "Automation to create personalized investment prompts via OpenAI and Deep IA APIs.",
        summary: "",
        technologies: ["Python", "OpenAI", "Deep IA"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "10",
        title: "Buzzfeed Quiz",
        description: "Buzzfeed clone built with Angular, exploring dynamic components.",
        summary: "",
        technologies: ["Angular"],
        imageUrl: "/progress.jpg",
        repoUrl: LINKS.github
    }
];

export const experiencesDataEn: Experience[] = [
    {
        id: "1",
        company: "ACRESC",
        role: "Network and Computer Infrastructure Analyst",
        startDate: "03/2025",
        endDate: "Present",
        description: "Responsible for network and computer infrastructure (maintenance and upgrades) in Alagoas."
    },
    {
        id: "2",
        company: "Freelancer",
        role: "Software Developer",
        startDate: "05/2024",
        // Updated to "Present": freelance work continues in parallel with the ACRESC role
        endDate: "Present",
        description: "Improvements to internal development systems, working remotely."
    },
    {
        id: "3",
        company: "InforSistemas",
        role: "Systems Support Analyst",
        startDate: "10/2020",
        endDate: "04/2022",
        description: "Remote support for ERP and POS systems, computer maintenance and repair in Alagoas."
    },
    {
        id: "4",
        company: "Conterrânea",
        role: "Commercial and Finance Sector",
        startDate: "04/2019",
        endDate: "08/2020",
        description: "Commercial negotiations, account management, social media and organic sales marketing, finance and payments, customer service in Alagoas."
    },
    {
        id: "5",
        company: "Conterrânea",
        role: "Agricultural Credit Analyst",
        startDate: "09/2018",
        endDate: "04/2019",
        description: "Agricultural credit analysis alongside Banco do Brasil and Banco do Nordeste, in Arapiraca-AL."
    }
];

export const educationDataEn: Education[] = [
    {
        id: "1",
        institution: "Harvard University",
        course: "CS50: Introduction to Computer Science",
        status: "In progress",
        year: "Current"
    },
    {
        id: "2",
        institution: "TBA",
        course: "English Course (Oxford Method)",
        status: "In progress",
        year: "Current"
    },
    {
        id: "3",
        institution: "OneBit Code",
        course: "Front-End Web Development",
        status: "In progress",
        year: "Current"
    },
    {
        id: "4",
        institution: "DIO",
        course: "Front-End Development Bootcamp with Angular",
        status: "Completed",
        year: "2024"
    },
    {
        id: "5",
        institution: "Santander Bootcamp",
        course: "Winner - 4th Data Science with Python Bootcamp (AI Project)",
        status: "Award",
        year: "2023"
    },
    {
        id: "6",
        institution: "DIO",
        course: "Data Science with Python Bootcamp",
        status: "Completed",
        year: "2023"
    },
    {
        id: "7",
        institution: "Trybe",
        course: "Web Development Fundamentals",
        status: "Completed",
        year: "2023"
    },
    {
        id: "8",
        institution: "Microlins",
        course: "Computer Science Course",
        status: "Completed",
        year: "2018"
    }
];

export const skillsDataEn: Skill[] = [
    { id: "1", name: "HTML", category: "Language", yearLearned: 2019, usageTime: "5+ years of use" },
    { id: "2", name: "CSS", category: "Language", yearLearned: 2019, usageTime: "5+ years of use" },
    { id: "3", name: "JavaScript (ES6+)", category: "Language", yearLearned: 2020, usageTime: "2+ years of use" },
    { id: "4", name: "DOM", category: "Language", yearLearned: 2020, usageTime: "2+ years of use" },
    { id: "5", name: "TypeScript", category: "Language", yearLearned: 2023, usageTime: "2+ years of use" },
    { id: "6", name: "MySQL", category: "Language", yearLearned: 2021, usageTime: "2+ years of use" },
    { id: "7", name: "React", category: "Language", yearLearned: 2022, usageTime: "2+ years of use" },
    { id: "8", name: "Angular", category: "Language", yearLearned: 2023, usageTime: "2+ years of use" },
    { id: "9", name: "Redux", category: "Language", yearLearned: 2023, usageTime: "2+ years of use" },
    { id: "10", name: "SQL & NoSQL", category: "Language", yearLearned: 2021, usageTime: "2+ years of use" },
    { id: "11", name: "Git", category: "Language", yearLearned: 2020, usageTime: "2+ years of use" },
    { id: "12", name: "Python", category: "Language", yearLearned: 2022, usageTime: "2+ years of use" },
    // Categoria atualizada de "Progress" para "Study": mantém os itens anteriores e adiciona "AI Automation"
    { id: "13", name: "OOP", category: "Study", yearLearned: 2022, usageTime: "2+ years of learning" },
    { id: "14", name: "UnitTest, Cypress", category: "Study", yearLearned: 2023, usageTime: "2+ years of learning" },
    { id: "15", name: "Intro to Machine Learning", category: "Study", yearLearned: 2023, usageTime: "2+ years of learning" },
    { id: "16", name: "Computer Science", category: "Study", yearLearned: 2024, usageTime: "2+ years of learning" },
    { id: "17", name: "Agile Methodologies", category: "Study", yearLearned: 2018, usageTime: "2+ years of learning" },
    { id: "18", name: "Power BI", category: "Study", yearLearned: 2023, usageTime: "2+ years of learning" },
    { id: "19", name: "English", category: "Study", yearLearned: 2025, usageTime: "2+ years of learning" },
    // Palavra-chave de IA (OpenAI, Gemini, Claude): já usada nos projetos e relevante para triagem de recrutadores/ATS
    // Renomeado para o termo buscado por recrutadores: "AI & Prompt Engineering"
    { id: "20", name: "AI & Prompt Engineering (Claude, Gemini, OpenAI)", category: "Language", yearLearned: 2023, usageTime: "2+ years of use" },
    // Novo card adicionado à seção de Study (Estudo)
    { id: "21", name: "AI Automation", category: "Study", yearLearned: 2025, usageTime: "2+ years of learning" },
    // Novos cards vindos do Licits e do Dimax. O tempo de uso cita o projeto, pois as datas ainda não foram levantadas;
    // yearLearned serve só para ordenar os cards
    { id: "22", name: "Software Architecture", category: "Language", yearLearned: 2025, usageTime: "Licits & Dimax (layered, multi-tenant, ADRs)" },
    { id: "23", name: "FastAPI", category: "Language", yearLearned: 2025, usageTime: "Used in Licits" },
    { id: "24", name: "PostgreSQL & Supabase", category: "Language", yearLearned: 2025, usageTime: "Used in Licits" },
    { id: "25", name: "Firebase", category: "Language", yearLearned: 2025, usageTime: "Used in Dimax" },
    { id: "26", name: "Docker & GitHub Actions", category: "Language", yearLearned: 2025, usageTime: "Deploy & CI for Licits and Dimax" },
    { id: "27", name: "Testing (Pytest, Vitest, Playwright)", category: "Language", yearLearned: 2025, usageTime: "About 4,700 tests across Licits, Dimax and Tigest" },
    { id: "28", name: "Data Science with Python", category: "Study", yearLearned: 2023, usageTime: "DIO bootcamp & Santander award" },
    // Cards vindos do Tigest
    { id: "29", name: "Next.js & Prisma", category: "Language", yearLearned: 2026, usageTime: "Used in Tigest" },
    { id: "30", name: "Application Security (OWASP)", category: "Language", yearLearned: 2026, usageTime: "Tigest, Licits & Dimax" }
];

export const resumeDataEn: ResumeVersion[] = [
    {
        id: "1",
        title: "Full Resume (PT-BR)",
        description: "Detailed version containing all experiences, technologies, and academic background.",
        fileUrl: LINKS.resumes.pt,
        language: "PT-BR"
    },
    {
        id: "2",
        title: "Full Resume (EN-US)",
        description: "Detailed version covering all professional experiences, technologies, and academic background.",
        fileUrl: LINKS.resumes.en,
        language: "EN"
    }
];

export const socialDataEn: SocialLink[] = [
    { id: "1", platform: "GitHub", url: LINKS.github, iconName: "github" },
    { id: "2", platform: "LinkedIn", url: LINKS.linkedin, iconName: "linkedin" }
];
