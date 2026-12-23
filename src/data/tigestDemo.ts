/*
  Textos e dados fictícios da demo interativa do Tigest (TigestDemo.tsx).
  Tudo aqui é simulado: nenhum dado real e nenhuma chamada ao sistema no ar.
  O fluxo segue o resumo do projeto (resume-source/Habilidades-Tigest.md):
  cliente por CNPJ → diagnóstico da máquina → orçamento → assinatura no portal → ordem de serviço.
*/

export interface DemoService {
    id: string;
    name: string;
    price: number;
}

export interface TigestDemoCopy {
    badge: string;
    disclaimer: string;
    openLive: string;
    close: string;
    restart: string;
    back: string;
    next: string;
    steps: string[];
    client: {
        title: string;
        hint: string;
        cnpjLabel: string;
        lookup: string;
        looking: string;
        source: string;
        nameLabel: string;
        addressLabel: string;
        save: string;
    };
    diagnosis: {
        title: string;
        hint: string;
        machine: string;
        import: string;
        importing: string;
        metrics: { label: string; value: string; level: 'ok' | 'warn' | 'crit' }[];
        status: string;
        critical: string;
        recommended: string;
        draftQuote: string;
    };
    quote: {
        title: string;
        hint: string;
        item: string;
        price: string;
        total: string;
        empty: string;
        send: string;
    };
    portal: {
        title: string;
        hint: string;
        link: string;
        docTitle: string;
        signDraw: string;
        signType: string;
        typePlaceholder: string;
        clear: string;
        approve: string;
        reject: string;
        needSignature: string;
        rejected: string;
    };
    order: {
        title: string;
        hint: string;
        number: string;
        statusLabel: string;
        status: string;
        signedBy: string;
        checklist: string;
        pdf: string;
        pdfDone: string;
        done: string;
    };
    services: DemoService[];
}

// Catálogo fictício: os ids batem com as recomendações do diagnóstico
const servicesPt: DemoService[] = [
    { id: 'ram', name: 'Upgrade de memória para 8 GB', price: 320 },
    { id: 'disk', name: 'Backup e troca do disco por SSD 480 GB', price: 450 },
    { id: 'clean', name: 'Limpeza interna e troca de pasta térmica', price: 150 },
    { id: 'updates', name: 'Atualização do Windows e drivers', price: 90 },
];

const servicesEn: DemoService[] = [
    { id: 'ram', name: 'Memory upgrade to 8 GB', price: 320 },
    { id: 'disk', name: 'Backup and disk swap to a 480 GB SSD', price: 450 },
    { id: 'clean', name: 'Internal cleaning and thermal paste replacement', price: 150 },
    { id: 'updates', name: 'Windows and driver updates', price: 90 },
];

export const tigestDemo: Record<'pt' | 'en', TigestDemoCopy> = {
    pt: {
        badge: 'Demo interativa',
        disclaimer: 'Simulação da interface com dados fictícios. Nada aqui acessa o sistema real.',
        openLive: 'Abrir o Tigest',
        close: 'Fechar demo',
        restart: 'Recomeçar',
        back: 'Voltar',
        next: 'Avançar',
        steps: ['Cliente', 'Diagnóstico', 'Orçamento', 'Portal do cliente', 'Ordem de serviço'],
        client: {
            title: 'Novo cliente',
            hint: 'Digite o CNPJ e o Tigest preenche o cadastro (no sistema real: BrasilAPI, com ReceitaWS de reserva).',
            cnpjLabel: 'CNPJ',
            lookup: 'Buscar CNPJ',
            looking: 'Consultando…',
            source: 'Dados preenchidos automaticamente',
            nameLabel: 'Razão social',
            addressLabel: 'Endereço',
            save: 'Salvar cliente',
        },
        diagnosis: {
            title: 'Diagnóstico da máquina',
            hint: 'Importe o JSON gerado pelo coletor para Windows. As regras classificam a máquina e recomendam serviços.',
            machine: 'PC-RECEPCAO-01 · Windows 11 · Clínica Exemplo',
            import: 'Importar coleta (JSON)',
            importing: 'Analisando a coleta…',
            metrics: [
                { label: 'Disco', value: '93% ocupado · SMART com alertas', level: 'crit' },
                { label: 'Memória', value: '4 GB · uso médio de 91%', level: 'crit' },
                { label: 'Temperatura da CPU', value: '87 °C sob carga', level: 'warn' },
                { label: 'Atualizações', value: '14 pendentes', level: 'warn' },
                { label: 'Antivírus', value: 'Ativo e atualizado', level: 'ok' },
            ],
            status: 'Situação',
            critical: 'Crítico',
            recommended: 'Serviços recomendados (o técnico revisa antes de seguir)',
            draftQuote: 'Gerar rascunho de orçamento',
        },
        quote: {
            title: 'Orçamento ORC-2026-0087',
            hint: 'Rascunho gerado a partir do diagnóstico. O total é recalculado (no sistema real, também no servidor).',
            item: 'Serviço',
            price: 'Valor',
            total: 'Total',
            empty: 'Volte ao diagnóstico e selecione ao menos um serviço.',
            send: 'Enviar link para o cliente',
        },
        portal: {
            title: 'Portal do cliente',
            hint: 'O cliente abre o link único, lê o orçamento, assina e aprova, sem precisar de conta.',
            link: 'tigest.vercel.app/p/•••••• (link de exemplo)',
            docTitle: 'Orçamento ORC-2026-0087 · Clínica Exemplo Ltda',
            signDraw: 'Desenhar',
            signType: 'Digitar',
            typePlaceholder: 'Nome completo de quem assina',
            clear: 'Limpar',
            approve: 'Assinar e aprovar',
            reject: 'Recusar',
            needSignature: 'Assine antes de aprovar.',
            rejected: 'Orçamento recusado pelo cliente. Na demo, você pode assinar e aprovar mesmo assim.',
        },
        order: {
            title: 'Ordem de serviço criada',
            hint: 'O orçamento aprovado vira uma OS automaticamente, com o histórico da máquina atualizado.',
            number: 'OS-2026-0142',
            statusLabel: 'Status',
            status: 'Em execução',
            signedBy: 'Aprovado e assinado pelo cliente',
            checklist: 'Checklist do técnico',
            pdf: 'Gerar PDF A4',
            pdfDone: 'PDF gerado (simulação): paginação própria, sem cortar tabelas nem títulos.',
            done: 'Fluxo completo: do diagnóstico à ordem de serviço.',
        },
        services: servicesPt,
    },
    en: {
        badge: 'Interactive demo',
        disclaimer: 'Simulated interface with fictional data. Nothing here touches the real system.',
        openLive: 'Open Tigest',
        close: 'Close demo',
        restart: 'Restart',
        back: 'Back',
        next: 'Next',
        steps: ['Client', 'Diagnostics', 'Quote', 'Client portal', 'Work order'],
        client: {
            title: 'New client',
            hint: 'Type the company tax ID (CNPJ) and Tigest fills in the record (in the real system: BrasilAPI, with ReceitaWS as fallback).',
            cnpjLabel: 'CNPJ (company tax ID)',
            lookup: 'Look up CNPJ',
            looking: 'Looking up…',
            source: 'Filled in automatically',
            nameLabel: 'Company name',
            addressLabel: 'Address',
            save: 'Save client',
        },
        diagnosis: {
            title: 'Machine diagnostics',
            hint: 'Import the JSON produced by the Windows collector. Rules classify the machine and recommend services.',
            machine: 'PC-RECEPCAO-01 · Windows 11 · Clínica Exemplo',
            import: 'Import collection (JSON)',
            importing: 'Analyzing the collection…',
            metrics: [
                { label: 'Disk', value: '93% full · SMART warnings', level: 'crit' },
                { label: 'Memory', value: '4 GB · 91% average usage', level: 'crit' },
                { label: 'CPU temperature', value: '87 °C under load', level: 'warn' },
                { label: 'Updates', value: '14 pending', level: 'warn' },
                { label: 'Antivirus', value: 'Active and up to date', level: 'ok' },
            ],
            status: 'Status',
            critical: 'Critical',
            recommended: 'Recommended services (the technician reviews before moving on)',
            draftQuote: 'Draft a quote',
        },
        quote: {
            title: 'Quote ORC-2026-0087',
            hint: 'Draft generated from the diagnostics. The total is recalculated (in the real system, on the server too).',
            item: 'Service',
            price: 'Price',
            total: 'Total',
            empty: 'Go back to diagnostics and select at least one service.',
            send: 'Send link to the client',
        },
        portal: {
            title: 'Client portal',
            hint: 'The client opens a unique link, reads the quote, signs and approves it, no account needed.',
            link: 'tigest.vercel.app/p/•••••• (sample link)',
            docTitle: 'Quote ORC-2026-0087 · Clínica Exemplo Ltda',
            signDraw: 'Draw',
            signType: 'Type',
            typePlaceholder: 'Full name of the signer',
            clear: 'Clear',
            approve: 'Sign and approve',
            reject: 'Reject',
            needSignature: 'Please sign before approving.',
            rejected: 'Quote rejected by the client. In the demo, you can still sign and approve it.',
        },
        order: {
            title: 'Work order created',
            hint: 'The approved quote becomes a work order automatically, and the machine history is updated.',
            number: 'OS-2026-0142',
            statusLabel: 'Status',
            status: 'In progress',
            signedBy: 'Approved and signed by the client',
            checklist: 'Technician checklist',
            pdf: 'Generate A4 PDF',
            pdfDone: 'PDF generated (simulation): custom pagination that never splits tables or headings.',
            done: 'Full flow: from diagnostics to work order.',
        },
        services: servicesEn,
    },
};

// Dados fictícios do "retorno" da consulta de CNPJ
export const demoCompany = {
    cnpj: '12.345.678/0001-90',
    name: 'Clínica Exemplo Ltda',
    address: 'Rua Exemplo, 100 · Centro · Maceió/AL',
};
