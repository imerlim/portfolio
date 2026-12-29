// Conteúdo das seções da Home (exceto o carrossel, que está em slides.js).
// Fontes: perfil do LinkedIn (Profile.pdf), currículos CV_pt/CV_en, repositórios públicos de
// github.com/imerlim, slides.js, package.json e Footer.vue.
// Não incluir aqui métricas, cargos ou clientes que não estejam nessas fontes.

// Título dos currículos (CV_pt)
export const headline = 'Desenvolvedor Full-Stack (Laravel, Vue) | Foco em Back-end | Sistemas SaaS & ERP';

export const sobre = {
    titulo: 'Desenvolvedor Full-Stack',
    // Headline do LinkedIn
    destaque: 'PHP (Laravel) • Node.js (NestJS) • SQL (MySQL/Postgres) • Vue.js • React • Inertia • Tailwind',
    local: 'Rio de Janeiro, RJ — Brasil',
    // Foto em public/storage/perfil/
    foto: `${import.meta.env.BASE_URL}storage/perfil/foto-perfil.jpeg`,
    // Resumo do CV_pt + resumo do LinkedIn
    paragrafos: [
        'Desenvolvedor Full-Stack com +6 anos de experiência prática na construção de sistemas escaláveis com Laravel, Vue.js e tecnologias web modernas. Especializado em integrações de ERP, automação de marketplaces e APIs de alta performance.',
        'Ajudo empresas a escalar operações de ERP e e-commerce: arquiteturas back-end robustas, integrações com marketplaces e automação de fluxos que eliminam processos manuais. Do motor de sincronização de dados à SPA com Vue e React, meu foco é clean architecture, performance e aprendizado contínuo.',
    ],
    // LinkedIn / CV
    formacao: [
        { titulo: 'Engenharia Mecânica', local: 'Universidade Federal Fluminense (UFF)', periodo: 'a partir de 2018' },
        { titulo: 'Desenvolvedor de Software Autodidata', local: 'Projetos reais e sistemas em produção', periodo: '2018 – atual' },
    ],
    idiomas: [
        { nome: 'Português', nivel: 'Nativo' },
        { nome: 'Inglês', nivel: 'Avançado' },
    ],
};

// Competências técnicas dos CVs + headline do LinkedIn + tags de slides.js + package.json
export const stack = [
    {
        grupo: 'Back-end',
        itens: ['PHP 8.4', 'Laravel (v8–v12)', 'Eloquent', 'Node.js', 'NestJS', 'Prisma', 'Redis (básico)'],
    },
    { grupo: 'Banco de dados e Cloud', itens: ['MySQL', 'PostgreSQL', 'SQL', 'AWS S3', 'Filas e Cron'] },
    {
        grupo: 'Front-end',
        itens: ['Vue.js 2/3', 'React', 'Inertia.js', 'TypeScript', 'Pinia', 'Vite', 'Tailwind CSS', 'Highcharts', 'FullCalendar'],
    },
    { grupo: 'Mobile', itens: ['Flutter', 'Dart', 'Offline-first'] },
    { grupo: 'Integrações', itens: ['API REST', 'GraphQL', 'Webhooks', 'OAuth 2.0', 'HMAC-SHA256', 'XML (NFe)', 'Pix'] },
    { grupo: 'Animação e 3D', itens: ['GSAP', 'anime.js', 'Three.js', 'Swiper'] },
    { grupo: 'Ferramentas', itens: ['Git', 'GitHub', 'GitLab', 'WSL'] },
];

// Padrões que aparecem nas descrições de slides.js
export const arquitetura = [
    {
        titulo: 'Webhooks idempotentes',
        texto: 'Proteção contra duplicidade e lock contra processamento concorrente de pedidos (Nuvemshop, Shopee, Vendizap).',
    },
    {
        titulo: 'Sincronização agendada',
        texto: 'Rotinas a cada 5 minutos enviando estoque e preço, por filial ou pela soma das filiais.',
    },
    {
        titulo: 'Autenticação e assinatura',
        texto: 'OAuth 2.0 com renovação automática de token e requisições/webhooks validados por HMAC-SHA256.',
    },
    {
        titulo: 'Consistência no ERP',
        texto: 'Gravação de pedido e itens em uma única transação, devolução de estoque no cancelamento e tratamento de limite de requisições.',
    },
];

// Experiência: LinkedIn (empresa, período) + CV_pt e LinkedIn (destaques)
export const atuacao = {
    cargo: 'Desenvolvedor Web Full-Stack',
    empresa: 'Total Control Technology',
    periodo: 'Mai/2020 – atual',
    local: 'Rio de Janeiro, Brasil',
    destaques: [
        {
            titulo: 'Integrações multicanal',
            texto: 'Integrações de ERP de alto volume com Mercado Livre, Shopify, Nuvemshop, WooCommerce e iFood, automatizando a entrada de pedidos, o cadastro de clientes e a sincronização de estoque, com redução de cerca de 70% no processamento manual.',
        },
        {
            titulo: 'Entrada de mercadoria via XML (NFe)',
            texto: 'Módulos de estoque com integração XML (NFe), automatizando cadastro de produtos e atualização de estoque com conformidade fiscal entre lojas físicas e plataformas digitais.',
        },
        {
            titulo: 'Modernização de legado',
            texto: 'Liderou a migração de módulos legados para SPAs com PHP 8.4, Laravel 12, Inertia.js, Vue.js e Tailwind CSS, sem recarregamento de página.',
        },
        {
            titulo: 'Arquitetura de dados',
            texto: 'Estruturas hierárquicas de níveis infinitos e algoritmos recursivos para catálogos grandes, com otimização de queries SQL complexas.',
        },
        {
            titulo: 'Processamento financeiro em volume',
            texto: 'Ajustes de estoque em massa e gestão financeira com paginação no servidor para milhares de registros, mantendo estabilidade sob alta carga.',
        },
        {
            titulo: 'BI, CRM e suporte',
            texto: 'Dashboards analíticos e agenda comercial (FullCalendar) integrados ao CRM, além de suporte técnico direto a clientes.',
        },
    ],
};

// Prints dos projetos ficam em public/storage/projetos/
const imgProjeto = file => `${import.meta.env.BASE_URL}storage/projetos/${file}`;

// Apenas projetos públicos selecionados (avista-ou-parcelado, portfolio-vue3 e desafio-btg-v2)
// exibem link de repositório; os demais (inclusive o sistema de gestão de bar e eventos, que será
// comercializado) mostram apenas descrição, demo quando houver e print.
export const projetos = [
    {
        nome: 'À Vista ou Parcelado — Calculadora Financeira',
        descricao: 'Calculadora financeira reativa que compara compras à vista e parceladas em tempo real. Extrai a taxa de juros embutida na parcela (RATE) — exibida ao mês e ao ano — e confronta com o custo de oportunidade do capital investido (FV) somado ao cashback editável do cartão, entregando veredito objetivo, cards de indicadores e tema claro/escuro.',
        tags: ['Vue 3', 'TypeScript', 'Vite', 'CSS'],
        repo: 'https://github.com/imerlim/avista-ou-parcelado',
        demo: 'https://imerlim.github.io/avista-ou-parcelado/',
        imagem: imgProjeto('avista-ou-parcelado.png'),
    },
    {
        nome: 'Controle Financeiro — Gestão Pessoal',
        descricao: 'Aplicação web de controle financeiro pessoal. Centraliza receitas, despesas fixas e variáveis, faturas de cartões de crédito com edição em grade e parcelamento, agenda de lembretes, dashboard com gráficos próprios, visão anual com metas de investimento, exportação em CSV e importação de planilhas .xlsx.',
        tags: ['Laravel 13', 'Inertia.js', 'Vue 3', 'TypeScript', 'Tailwind CSS'],
        demo: 'https://controle-financeiro-imerlim.onrender.com/',
        imagem: imgProjeto('controle-financeiro.png'),
    },
    {
        nome: 'Simulador Comprar ou Alugar',
        descricao: 'Aplicação web interativa que compara, mês a mês, o patrimônio entre financiar um imóvel (SAC ou Price) e morar de aluguel investindo a diferença. Roda 100% no navegador, com gráficos nativos, múltiplos cenários, cálculo de pontos de equilíbrio e exportação para CSV.',
        tags: ['Vue 3', 'TypeScript', 'Vite', 'Tailwind CSS'],
        repo: 'https://github.com/imerlim/simulador-comprar-ou-alugar',
        demo: 'https://imerlim.github.io/simulador-comprar-ou-alugar/',
        imagem: imgProjeto('simulador-comprar-ou-alugar.jpg'),
    },
    {
        nome: 'Open Bar — Site Institucional',
        descricao: 'Site institucional para empresa de open bar e coquetelaria premium para eventos. Conta com galeria filtrável com lightbox, calculadora interativa de drinks e bartenders, formulários validados de orçamento e contato com envio via WhatsApp e e-mail, suporte bilíngue (pt-BR/en), tema claro/escuro e animações suaves.',
        tags: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'GSAP'],
        imagem: imgProjeto('open-bar.jpg'),
    },
    {
        nome: 'Portfólio (este site)',
        descricao: 'Portfólio pessoal com modo claro/escuro, animações, carrossel 3D em cubo e malha de ondas 3D animada.',
        tags: ['Vue 3', 'Vite', 'Tailwind CSS', 'GSAP', 'anime.js', 'Swiper', 'Three.js'],
        repo: 'https://github.com/imerlim/portfolio-vue3',
        imagem: imgProjeto('portfolio.jpeg'),
    },
    {
        nome: 'Jogo da Memória — Desafio BTG v2',
        descricao: 'Jogo da memória com arquitetura modular e persistência local do progresso.',
        tags: ['Vue 3', 'Composition API', 'TypeScript', 'LocalStorage'],
        repo: 'https://github.com/imerlim/desafio-btg-v2',
        demo: 'https://desafio-btg-v2.vercel.app',
        imagem: imgProjeto('jogo-memoria.jpeg'),
    },
    {
        nome: 'Calculadora de Juros Compostos',
        descricao: 'Ferramenta interativa para simulação da evolução do patrimônio com capital inicial, aportes mensais, taxa de juros mensal ou anual, prazo em meses ou anos, total investido, juros acumulados e composição percentual.',
        tags: ['Vue 3', 'Tailwind CSS'],
        to: '/calculadora-juros-compostos',
        imagem: imgProjeto('calculadora-juros-compostos.png'),
    },
    {
        nome: 'Calculadora de Margem de Lucro',
        descricao: 'Ferramenta interativa para cálculo de preço de venda a partir do custo, com margem sobre venda (MLV), markup sobre custo (MLC), descontos/taxas de marketplace, lucro líquido e composição percentual.',
        tags: ['Vue 3', 'Tailwind CSS'],
        to: '/calculadora-margem',
        imagem: imgProjeto('calculadora-margem.png'),
    },
    {
        nome: 'API de Controle Financeiro',
        descricao: 'API e interface para finanças pessoais, com saldo mensal, categorização de receitas/despesas e cálculos em tempo real.',
        tags: ['NestJS', 'React'],
        imagem: imgProjeto('api-financeira.jpeg'),
    },
    {
        nome: 'Gestão de Bar & Eventos',
        descricao: 'Painel de gestão desenvolvido para operações de bar e eventos, reunindo precificação de drinks por ficha técnica, controle de insumos, rateio de custos em dias com múltiplos eventos e indicadores financeiros consolidados para tomada de decisão.',
        tags: ['Laravel 12', 'Inertia.js', 'Vue 3', 'Tailwind CSS'],
        demo: 'https://gestao-open-bar.onrender.com/',
        imagem: imgProjeto('gestao-bar-eventos.jpeg'),
    },
    {
        nome: 'Sistema de Gerenciamento de Documentos (DMS)',
        descricao: 'Sistema de gestão eletrônica de documentos com upload drag-and-drop para bucket privado na nuvem. Cada usuário acessa apenas os próprios arquivos, e a visualização é feita por links temporários assinados (15 min). Inclui controle de cota de uploads por usuário, exclusão sincronizada entre storage e banco e arquitetura pronta para extração de texto (OCR) com IA.',
        tags: ['Laravel 12', 'AWS S3', 'Inertia.js', 'Vue 3', 'Tailwind CSS'],
        imagem: imgProjeto('dms.png'),
    },
    {
        nome: 'GymDuo Flutter — App Mobile de Treino em Dupla',
        descricao: 'Aplicativo mobile nativo para acompanhar treinos em dupla, com perfis por usuário, fichas de treino (A1, B1…), progresso por exercício, controle de carga e reordenação por arrastar e soltar. Funciona offline, com interface escura e mantém a tela ativa durante o treino.',
        tags: ['Flutter', 'Dart', 'Mobile', 'Offline-first'],
        repo: 'https://github.com/imerlim/gym-duo-flutter',
        imagem: imgProjeto('gymduo-flutter.jpg'),
    },
    {
        nome: 'GymDuo Web — PWA de Treino em Dupla',
        descricao: 'Versão web responsiva do GymDuo, publicada na Vercel e usada direto no navegador do celular. Permite alternar entre usuários, criar, editar, excluir e reordenar exercícios das fichas, ajustar cargas e acompanhar o progresso do treino, com tema dinâmico por usuário.',
        tags: ['Vue 3', 'JavaScript', 'Vite', 'PWA', 'Vercel'],
        repo: 'https://github.com/imerlim/gym-duo',
        demo: 'https://gym-duo-imerlim.vercel.app/',
        imagem: imgProjeto('gymduo-web.jpg'),
    },
];

// Ferramentas internas (src/router/index.js) e calculadoras externas (GitHub Pages)
export const ferramentas = [
    {
        nome: 'Calculadora de Margem de Lucro',
        descricao: 'Preço de venda a partir do custo, com margem sobre a venda ou sobre o custo.',
        to: '/calculadora-margem',
        icone: 'margem',
    },
    {
        nome: 'Calculadora de Juros Compostos',
        descricao: 'Projeção do patrimônio com capital inicial, aportes mensais, taxa e prazo.',
        to: '/calculadora-juros-compostos',
        icone: 'juros',
    },
    {
        nome: 'Simulador Comprar ou Alugar',
        descricao: 'Comparação mês a mês do patrimônio entre financiar um imóvel (SAC/Price) e alugar investindo a diferença.',
        href: 'https://imerlim.github.io/simulador-comprar-ou-alugar/',
        icone: 'imovel',
    },
    {
        nome: 'À Vista ou Parcelado',
        descricao: 'Comparação em tempo real entre pagar à vista ou parcelado, considerando juros embutidos, rendimento e cashback.',
        href: 'https://imerlim.github.io/avista-ou-parcelado/',
        icone: 'parcelado',
    },
];

// Mesmos contatos do Footer.vue / LinkedIn
export const contatos = [
    { nome: 'E-mail', valor: 'imerlimdev@gmail.com', href: 'mailto:imerlimdev@gmail.com' },
    { nome: 'LinkedIn', valor: 'in/igor-merlim', href: 'https://www.linkedin.com/in/igor-merlim/' },
    { nome: 'GitHub', valor: 'imerlim', href: 'https://github.com/imerlim' },
    { nome: 'WhatsApp', valor: 'Conversar no WhatsApp', href: 'https://wa.me/5521982100397' },
];
