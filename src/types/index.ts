export interface Profile {
    name: string;
    role: string;
    bio: string;
    email: string;
    phone?: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    // Resumo breve exibido no hover central do card (preenchido posteriormente pelo usuário)
    summary?: string;
    // Tag de aviso opcional exibida em destaque no card do projeto (ex: "Trabalhando nisso")
    warningTag?: string;
    technologies: string[];
    repoUrl: string;
    liveUrl?: string;
    imageUrl?: string;
    // Prints do projeto exibidos na galeria em tela cheia (substitui o link do repositório quando ele é privado)
    gallery?: { src: string; caption: string }[];
    // Demo interativa embutida no portfólio (por enquanto só o Tigest); tem prioridade sobre galeria e links
    demo?: 'tigest';
}

export interface Experience {
    id: string;
    company: string;
    role: string;
    startDate: string;
    endDate: string | 'Atual' | 'Present';
    description: string;
}

export interface Education {
    id: string;
    institution: string;
    course: string;
    status: 'Concluído' | 'Em andamento' | 'Trancado' | 'Prêmio' | 'Completed' | 'In progress' | 'Award';
    year: string;
}

export interface Skill {
  id: string;
  name: string;
  // Categoria atualizada de "Progresso"/"Progress" para "Estudo"/"Study" (mantém valores antigos por compatibilidade)
  category: 'Linguagem' | 'Interesse' | 'Estudo' | 'Progresso' | 'Language' | 'Interest' | 'Study' | 'Progress';
  yearLearned: number; // Propriedade para armazenar o ano de início
  // Texto de tempo de uso exibido no mini card (substitui o antigo cálculo de "X anos de exp")
  usageTime: string;
}


export interface ResumeVersion {
    id: string;
    title: string;
    description: string;
    fileUrl: string;
    language: 'PT-BR' | 'EN' | 'ES';
}

export interface SocialLink {
    id: string;
    platform: string;
    url: string;
    iconName: string;
}
