import { Profile, Project, Experience, Education, Skill, ResumeVersion, SocialLink } from '../types';
import { LINKS } from '../config/links';

export const profileData: Profile = {
    name: "Lucas Muniz",
    role: "Desenvolvedor de Software",

    bio: "Desenvolvedor de Software, analista de Infraestrutura de Rede e Computadores. Combino pensamento analítico e visão de negócio para criar soluções modernas usando ferramentas atuais, buscando sempre a melhor solução para cada negócio, visando assim resolver problemas complexos e gerar valor real.",
    email: LINKS.email,
    phone: LINKS.phone
};

export const projectsData: Project[] = [
    {
        id: "1",
        title: "Plataforma Aulas",
        description: "Sistema de gestão para professores autônomos integrado com IA. (Em produção)",
        summary: "",
        technologies: ["TypeScript", "Tailwind", "PostgreSQL", "Firebase", "Claude", "Gemini API"],
        repoUrl: LINKS.github,
        liveUrl: "",
        // Capa padrao (progress.jpg), pois este projeto ainda nao tem uma imagem propria
        imageUrl: "/progress.jpg"
    },
    {
        id: "2",
        // Renomeado de "Oportunidade Certa" para "Licits", com tag de aviso "Trabalhando nisso"
        title: "Licits",
        // Descrição e stack atualizadas a partir do levantamento do repositório (Habilidades-Licits-Dimax.md)
        description: "SaaS B2B que monitora as contratações do PNCP e avisa as empresas fornecedoras das oportunidades que batem com seus alertas, com funil de acompanhamento, dossiê em PDF e análise de editais com IA. Desde 03/2026; pré-lançamento, já em uso real pela minha empresa.",
        summary: "",
        warningTag: "Trabalhando nisso",
        technologies: ["React", "TypeScript", "Tailwind", "FastAPI", "Python", "PostgreSQL", "Supabase", "Docker", "Claude", "Gemini", "Maritaca"],
        repoUrl: LINKS.github,
        // Capa recortada (4:5) do print real do dashboard; demais prints em public/projects/licits/
        imageUrl: "/projects/licits/capa.webp",
        // Prints reais (dados de exemplo) exibidos na galeria; o repositório é privado
        gallery: [
            { src: "/projects/licits/00-landing.webp", caption: "Página inicial" },
            { src: "/projects/licits/02-dashboard.webp", caption: "Dashboard com as oportunidades do dia" },
            { src: "/projects/licits/03-oportunidades.webp", caption: "Busca de oportunidades no PNCP" },
            { src: "/projects/licits/04-detalhe-visao-geral.webp", caption: "Detalhe da licitação" },
            { src: "/projects/licits/05-detalhe-itens.webp", caption: "Itens da licitação" },
            { src: "/projects/licits/06-detalhe-analise-ia.webp", caption: "Análise do edital gerada por IA" },
            { src: "/projects/licits/07-funil.webp", caption: "Funil de acompanhamento" },
            { src: "/projects/licits/08-alertas.webp", caption: "Alertas por palavras-chave" },
            { src: "/projects/licits/09-perfil-equipe.webp", caption: "Equipe da empresa e convites" },
            { src: "/projects/licits/10-assinatura.webp", caption: "Planos e assinatura" },
            { src: "/projects/licits/12-mobile-dashboard.webp", caption: "Dashboard no celular" },
            { src: "/projects/licits/11-mobile-oportunidades.webp", caption: "Oportunidades no celular" },
            { src: "/projects/licits/13-mobile-funil.webp", caption: "Funil no celular" },
            { src: "/projects/licits/01-login.webp", caption: "Login" }
        ],
    },
    {
        id: "3",
        // Projeto "Dimax" com tag de aviso "Trabalhando nisso"
        title: "Dimax",
        // Descrição e stack atualizadas a partir do levantamento do repositório (Habilidades-Licits-Dimax.md)
        description: "PWA de finanças pessoais e compartilhadas (workspaces) com cartões e faturas, Open Finance, cobrança recorrente e assistente de IA com tool calling. Desde 11/2025; pré-lançamento, já em uso real nas minhas finanças e de membros convidados.",
        summary: "",
        warningTag: "Trabalhando nisso",
        technologies: ["React", "TypeScript", "Tailwind", "Firebase", "Vercel", "PWA", "Open Finance", "Gemini"],
        repoUrl: LINKS.github,
        // Capa recortada (4:5) do print real do dashboard; demais prints em public/projects/dimax/
        imageUrl: "/projects/dimax/capa.webp",
        // Prints reais (dados de exemplo) exibidos na galeria; o repositório é privado
        gallery: [
            { src: "/projects/dimax/01-dashboard.webp", caption: "Dashboard" },
            { src: "/projects/dimax/02-analytics.webp", caption: "Análise de gastos e previsão" },
            { src: "/projects/dimax/03-lancamentos.webp", caption: "Lançamentos" },
            { src: "/projects/dimax/04-assinaturas.webp", caption: "Assinaturas e recorrências" },
            { src: "/projects/dimax/05-cartoes.webp", caption: "Cartões e faturas" },
            { src: "/projects/dimax/06-parcelamentos.webp", caption: "Parcelamentos" },
            { src: "/projects/dimax/07-objetivos.webp", caption: "Objetivos" },
            { src: "/projects/dimax/08-simulador.webp", caption: "Simulador de compras" },
            { src: "/projects/dimax/09-lista-de-compras.webp", caption: "Lista de compras colaborativa em tempo real" },
            { src: "/projects/dimax/10-planos.webp", caption: "Planos" },
            { src: "/projects/dimax/00-login.webp", caption: "Login" }
        ],
    },
    {
        // Novo projeto Tigest (fonte: resume-source/Habilidades-Tigest.md). Capa: print do painel simulado na apresentação do Tigest (dados fictícios)
        id: "tigest",
        title: "Tigest",
        description: "Sistema multiempresa de gestão e documentação para prestadores de serviços de TI: ordens de serviço, orçamentos, documentos técnicos com PDF e assinatura do cliente por link, patrimônio e locação, e diagnóstico automatizado de máquinas. Desde 09/2026; já no ar e em uso.",
        summary: "",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind", "PostgreSQL", "Prisma", "Neon", "Vercel"],
        repoUrl: LINKS.github,
        // Produto no ar: o botão "Abrir o sistema" da galeria leva ao site
        liveUrl: "https://tigest.vercel.app/",
        imageUrl: "/projects/tigest/capa.jpg",
        // Telas reais do sistema (dados de teste; CNPJ, endereço, telefones e chave PIX borrados)
        gallery: [
            { src: "/projects/tigest/01-painel.webp", caption: "Painel geral com métricas e fluxo de ordens" },
            { src: "/projects/tigest/02-clientes.jpg", caption: "Clientes com histórico de atendimentos" },
            { src: "/projects/tigest/03-patrimonio.webp", caption: "Patrimônio e situação das máquinas" },
            { src: "/projects/tigest/04-ordens-de-servico.webp", caption: "Ordens de serviço e fluxo documental" },
            { src: "/projects/tigest/05-os-detalhe.webp", caption: "Detalhe da OS com documentos vinculados" },
            { src: "/projects/tigest/06-os-documento.webp", caption: "Documento da OS pronto para A4/PDF" },
            { src: "/projects/tigest/07-orcamentos.webp", caption: "Propostas e orçamentos" },
            { src: "/projects/tigest/08-orcamento-detalhe.webp", caption: "Orçamento com conversão em OS" },
            { src: "/projects/tigest/09-orcamento-documento.webp", caption: "Documento do orçamento com itens e total" },
            { src: "/projects/tigest/10-laudos.webp", caption: "Laudos técnicos e coletor de diagnóstico" }
        ]
    },
    {
        id: "4",
        // Renomeado de "Assistente Agropecuário" para "Agrogest"
        title: "Agrogest",
        description: "Gestão de recursos e propostas para empresas do setor agropecuário, com assistente de IA e fluxos de trabalho. (Em produção)",
        summary: "",
        technologies: ["TypeScript", "Tailwind", "PostgreSQL", "Firebase", "Claude"],
        repoUrl: LINKS.github,
        imageUrl: "/Agrogest.png"
    },
    {
        id: "5",
        title: "Pixels Art",
        description: "Jogo para alterar as cores de um quadrado.",
        summary: "",
        technologies: ["HTML", "CSS", "JavaScript"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "6",
        title: "Unit Test",
        description: "Criação de testes unitários para um código já pré-estabelecido.",
        summary: "",
        technologies: ["JavaScript"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "7",
        title: "Shopping Cart",
        description: "Página de e-commerce com opções de adicionar e remover produtos do carrinho, consumindo a API do Mercado Livre.",
        summary: "",
        technologies: ["JavaScript", "API Mercado Livre"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "8",
        title: "PowerBI Analyst",
        description: "Dashboard dinâmico voltado para a análise detalhada de uma planilha.",
        summary: "",
        technologies: ["Power BI"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "9",
        title: "ETL com IA e Python",
        description: "Automação para criar prompts personalizados sobre investimentos via APIs da OpenAI e Deep IA.",
        summary: "",
        technologies: ["Python", "OpenAI", "Deep IA"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    },
    {
        id: "10",
        title: "Buzzfeed Quiz",
        description: "Clone do Buzzfeed com Angular, explorando funcionalidades e componentes dinâmicos.",
        summary: "",
        technologies: ["Angular"],
        repoUrl: LINKS.github,
        imageUrl: "/progress.jpg"
    }
];

export const experiencesData: Experience[] = [
    {
        id: "1",
        company: "ACRESC",
        role: "Analista de Infraestrutura de Rede e Computadores",
        startDate: "03/2025",
        endDate: "Atual",
        description: "Responsável pela infraestrutura de rede e computadores (manutenção e upgrades) em Alagoas."
    },
    {
        id: "2",
        company: "Freelancer",
        role: "Desenvolvedor de Software",
        startDate: "05/2024",
        // Atualizado para "Atual": atuação como freelancer continua em paralelo ao cargo na ACRESC
        endDate: "Atual",
        description: "Melhorias em sistemas internos de desenvolvimento, atuação remota."
    },
    {
        id: "3",
        company: "InforSistemas",
        role: "Analista de Suporte a Sistemas",
        startDate: "10/2020",
        endDate: "04/2022",
        description: "Suporte remoto a sistemas ERP e PDV, manutenção e reparo de computadores em Alagoas."
    },
    {
        id: "4",
        company: "Conterrânea",
        role: "Setor Comercial e Financeiro",
        startDate: "04/2019",
        endDate: "08/2020",
        description: "Negociações comerciais, gestão de contas, marketing para redes sociais e vendas orgânicas, setor financeiro e pagamentos, atendimento ao cliente em Alagoas."
    },
    {
        id: "5",
        company: "Conterrânea",
        role: "Analista de Crédito Agropecuário",
        startDate: "09/2018",
        endDate: "04/2019",
        description: "Análise de crédito agropecuário junto ao Banco do Brasil e Banco do Nordeste, em Arapiraca-AL."
    }
];

export const educationData: Education[] = [
    {
        id: "1",
        institution: "Harvard University",
        course: "CS50: Introdução à Ciência da Computação",
        status: "Em andamento",
        year: "Atual"
    },
    {
        id: "2",
        institution: "TBA",
        course: "Curso de Inglês (Oxford Method)",
        status: "Em andamento",
        year: "Atual"
    },
    {
        id: "3",
        institution: "OneBit Code",
        course: "Desenvolvimento Web Front-End",
        status: "Em andamento",
        year: "Atual"
    },
    {
        id: "4",
        institution: "DIO",
        course: "Bootcamp Desenvolvimento Front-End com Angular",
        status: "Concluído",
        year: "2024"
    },
    {
        id: "5",
        institution: "Santander Bootcamp",
        course: "Vencedor - 4º Bootcamp Ciência de Dados com Python (Projeto de IA)",
        status: "Prêmio",
        year: "2023"
    },
    {
        id: "6",
        institution: "DIO",
        course: "Bootcamp Ciência de Dados com Python",
        status: "Concluído",
        year: "2023"
    },
    {
        id: "7",
        institution: "Trybe",
        course: "Fundamentos do Desenvolvimento Web",
        status: "Concluído",
        year: "2023"
    },
    {
        id: "8",
        institution: "Microlins",
        course: "Curso de Informática",
        status: "Concluído",
        year: "2018"
    }
];

// Texto padrão de tempo de uso (excepcionalmente maior para HTML e CSS, ver abaixo)
export const skillsData: Skill[] = [
    { id: "1", name: "HTML", category: "Linguagem", yearLearned: 2019, usageTime: "+ de 5 anos de uso" },
    { id: "2", name: "CSS", category: "Linguagem", yearLearned: 2019, usageTime: "+ de 5 anos de uso" },
    { id: "3", name: "JavaScript (ES6+)", category: "Linguagem", yearLearned: 2020, usageTime: "+ de 2 anos de uso" },
    { id: "4", name: "DOM", category: "Linguagem", yearLearned: 2020, usageTime: "+ de 2 anos de uso" },
    { id: "5", name: "TypeScript", category: "Linguagem", yearLearned: 2023, usageTime: "+ de 2 anos de uso" },
    { id: "6", name: "MySQL", category: "Linguagem", yearLearned: 2021, usageTime: "+ de 2 anos de uso" },
    { id: "7", name: "React", category: "Linguagem", yearLearned: 2022, usageTime: "+ de 2 anos de uso" },
    { id: "8", name: "Angular", category: "Linguagem", yearLearned: 2023, usageTime: "+ de 2 anos de uso" },
    { id: "9", name: "Redux", category: "Linguagem", yearLearned: 2023, usageTime: "+ de 2 anos de uso" },
    { id: "10", name: "SQL & NoSQL", category: "Linguagem", yearLearned: 2021, usageTime: "+ de 2 anos de uso" },
    { id: "11", name: "Git", category: "Linguagem", yearLearned: 2020, usageTime: "+ de 2 anos de uso" },
    { id: "12", name: "Python", category: "Linguagem", yearLearned: 2022, usageTime: "+ de 2 anos de uso" },
    // Categoria atualizada de "Progresso" para "Estudo": mantém os itens anteriores e adiciona "Automação com IA"
    { id: "13", name: "POO", category: "Estudo", yearLearned: 2022, usageTime: "+ de 2 anos de aprendizado" },
    { id: "14", name: "UnitTest, Cypress", category: "Estudo", yearLearned: 2023, usageTime: "+ de 2 anos de aprendizado" },
    { id: "15", name: "Introdução a Machine Learning", category: "Estudo", yearLearned: 2023, usageTime: "+ de 2 anos de aprendizado" },
    { id: "16", name: "Computer Science", category: "Estudo", yearLearned: 2024, usageTime: "+ de 2 anos de aprendizado" },
    { id: "17", name: "Metodologias Ágeis", category: "Estudo", yearLearned: 2018, usageTime: "+ de 2 anos de aprendizado" },
    { id: "18", name: "Power BI", category: "Estudo", yearLearned: 2023, usageTime: "+ de 2 anos de aprendizado" },
    { id: "19", name: "Inglês", category: "Estudo", yearLearned: 2025, usageTime: "+ de 2 anos de aprendizado" },
    // Palavra-chave de IA (OpenAI, Gemini, Claude): já usada nos projetos e relevante para triagem de recrutadores/ATS
    // Renomeado para o termo buscado por recrutadores: "Engenharia de IA e de Prompt"
    { id: "20", name: "Engenharia de IA e de Prompt (Claude, Gemini, OpenAI)", category: "Linguagem", yearLearned: 2023, usageTime: "+ de 2 anos de uso" },
    // Novo card adicionado à seção de Estudo
    { id: "21", name: "Automação com IA", category: "Estudo", yearLearned: 2025, usageTime: "+ de 2 anos de aprendizado" },
    // Novos cards vindos do Licits e do Dimax. O tempo de uso cita o projeto, pois as datas ainda não foram levantadas;
    // yearLearned serve só para ordenar os cards
    { id: "22", name: "Arquitetura de Software", category: "Linguagem", yearLearned: 2025, usageTime: "Licits e Dimax (camadas, multi-tenant, ADRs)" },
    { id: "23", name: "FastAPI", category: "Linguagem", yearLearned: 2025, usageTime: "Usado no Licits" },
    { id: "24", name: "PostgreSQL & Supabase", category: "Linguagem", yearLearned: 2025, usageTime: "Usado no Licits" },
    { id: "25", name: "Firebase", category: "Linguagem", yearLearned: 2025, usageTime: "Usado no Dimax" },
    { id: "26", name: "Docker & GitHub Actions", category: "Linguagem", yearLearned: 2025, usageTime: "Deploy e CI do Licits e Dimax" },
    { id: "27", name: "Testes (Pytest, Vitest, Playwright)", category: "Linguagem", yearLearned: 2025, usageTime: "Cerca de 4.700 testes no Licits, Dimax e Tigest" },
    { id: "28", name: "Ciência de Dados com Python", category: "Estudo", yearLearned: 2023, usageTime: "Bootcamp DIO e prêmio Santander" },
    // Cards vindos do Tigest
    { id: "29", name: "Next.js & Prisma", category: "Linguagem", yearLearned: 2026, usageTime: "Usado no Tigest" },
    { id: "30", name: "Segurança de Aplicações (OWASP)", category: "Linguagem", yearLearned: 2026, usageTime: "Tigest, Licits e Dimax" }
];


export const resumeData: ResumeVersion[] = [
    {
        id: "1",
        title: "Currículo Completo (PT-BR)",
        description: "Versão detalhada contendo todas as experiências, tecnologias e histórico acadêmico.",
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

export const socialData: SocialLink[] = [
    { id: "1", platform: "GitHub", url: LINKS.github, iconName: "github" },
    { id: "2", platform: "LinkedIn", url: LINKS.linkedin, iconName: "linkedin" }
];
