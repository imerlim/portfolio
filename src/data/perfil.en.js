// Versão em inglês de perfil.js (mesmas chaves e mesma ordem; só tradução, sem fatos novos).
// Ao alterar perfil.js, atualize também este arquivo.

export const headline = 'Full-Stack Developer (Laravel, Vue) | Back-end Focus | SaaS & ERP Systems';

export const sobre = {
    titulo: 'Full-Stack Developer',
    destaque: 'PHP (Laravel) • Node.js (NestJS) • SQL (MySQL/Postgres) • Vue.js • React • Inertia • Tailwind',
    local: 'Rio de Janeiro, RJ — Brazil',
    foto: `${import.meta.env.BASE_URL}storage/perfil/foto-perfil.jpeg`,
    paragrafos: [
        'Full-Stack Developer with 6+ years of hands-on experience building scalable systems with Laravel, Vue.js and modern web technologies. Specialized in ERP integrations, marketplace automation and high-performance APIs.',
        'I help companies scale ERP and e-commerce operations: robust back-end architectures, marketplace integrations and workflow automation that eliminates manual processes. From the data synchronization engine to the SPA with Vue and React, my focus is clean architecture, performance and continuous learning.',
    ],
    formacao: [
        { titulo: 'Mechanical Engineering', local: 'Universidade Federal Fluminense (UFF)', periodo: 'from 2018' },
        { titulo: 'Self-taught Software Developer', local: 'Real-world projects and production systems', periodo: '2018 – present' },
    ],
    idiomas: [
        { nome: 'Portuguese', nivel: 'Native' },
        { nome: 'English', nivel: 'Advanced' },
    ],
};

export const stack = [
    {
        grupo: 'Back-end',
        itens: ['PHP 8.4', 'Laravel (v8–v12)', 'Eloquent', 'Node.js', 'NestJS', 'Prisma', 'Redis (basic)'],
    },
    { grupo: 'Databases & Cloud', itens: ['MySQL', 'PostgreSQL', 'SQL', 'AWS S3', 'Queues & Cron'] },
    {
        grupo: 'Front-end',
        itens: ['Vue.js 2/3', 'React', 'Inertia.js', 'TypeScript', 'Pinia', 'Vite', 'Tailwind CSS', 'Highcharts', 'FullCalendar'],
    },
    { grupo: 'Mobile', itens: ['Flutter', 'Dart', 'Offline-first'] },
    { grupo: 'Integrations', itens: ['REST API', 'GraphQL', 'Webhooks', 'OAuth 2.0', 'HMAC-SHA256', 'XML (NFe)', 'Pix'] },
    { grupo: 'Animation & 3D', itens: ['GSAP', 'anime.js', 'Three.js', 'Swiper'] },
    { grupo: 'Tools', itens: ['Git', 'GitHub', 'GitLab', 'WSL'] },
];

export const arquitetura = [
    {
        titulo: 'Idempotent webhooks',
        texto: 'Duplicate protection and locking against concurrent order processing (Nuvemshop, Shopee, Vendizap).',
    },
    {
        titulo: 'Scheduled synchronization',
        texto: 'Routines every 5 minutes sending stock and price, per branch or as the sum of all branches.',
    },
    {
        titulo: 'Authentication & signing',
        texto: 'OAuth 2.0 with automatic token refresh, and requests/webhooks validated with HMAC-SHA256.',
    },
    {
        titulo: 'Consistency in the ERP',
        texto: 'Order and items saved in a single transaction, stock returned on cancellation and rate-limit handling.',
    },
];

export const atuacao = {
    cargo: 'Full-Stack Web Developer',
    empresa: 'Total Control Technology',
    periodo: 'May 2020 – present',
    local: 'Rio de Janeiro, Brazil',
    destaques: [
        {
            titulo: 'Multichannel integrations',
            texto: 'High-volume ERP integrations with Mercado Livre, Shopify, Nuvemshop, WooCommerce and iFood, automating order intake, customer registration and stock synchronization, reducing manual processing by about 70%.',
        },
        {
            titulo: 'Goods receipt via XML (NFe)',
            texto: 'Inventory modules with XML (NFe) integration, automating product registration and stock updates with tax compliance across physical stores and digital platforms.',
        },
        {
            titulo: 'Legacy modernization',
            texto: 'Led the migration of legacy modules to SPAs with PHP 8.4, Laravel 12, Inertia.js, Vue.js and Tailwind CSS, with no page reloads.',
        },
        {
            titulo: 'Data architecture',
            texto: 'Infinite-level hierarchical structures and recursive algorithms for large catalogs, with optimization of complex SQL queries.',
        },
        {
            titulo: 'High-volume financial processing',
            texto: 'Bulk stock adjustments and financial management with server-side pagination for thousands of records, staying stable under heavy load.',
        },
        {
            titulo: 'BI, CRM & support',
            texto: 'Analytics dashboards and a sales calendar (FullCalendar) integrated with the CRM, plus direct technical support to clients.',
        },
    ],
};

const imgProjeto = file => `${import.meta.env.BASE_URL}storage/projetos/${file}`;

export const projetos = [
    {
        nome: 'Cash vs. Installments — Financial Calculator',
        descricao: 'Reactive financial calculator that compares paying upfront versus in installments in real time. Extracts the implicit installment interest rate (RATE) — shown monthly and annually — and weighs it against the opportunity cost of invested capital (FV) plus editable card cashback, delivering a clear verdict, financial metric cards and light/dark theme.',
        tags: ['Vue 3', 'TypeScript', 'Vite', 'CSS'],
        repo: 'https://github.com/imerlim/avista-ou-parcelado',
        demo: 'https://imerlim.github.io/avista-ou-parcelado/',
        imagem: imgProjeto('avista-ou-parcelado.png'),
    },
    {
        nome: 'Personal Finance Control',
        descricao: 'Personal finance web application. Centralizes income, fixed and variable expenses, credit card statements with grid editing and installments, reminder schedule, dashboard with custom charts, annual view with investment goals, CSV export and .xlsx spreadsheet import.',
        tags: ['Laravel 13', 'Inertia.js', 'Vue 3', 'TypeScript', 'Tailwind CSS'],
        demo: 'https://controle-financeiro-imerlim.onrender.com/',
        imagem: imgProjeto('controle-financeiro.png'),
    },
    {
        nome: 'Buy vs. Rent Simulator',
        descricao: 'Interactive web application that compares, month by month, net worth between financing a property (SAC or Price) and renting while investing the difference. It runs 100% in the browser, with native charts, multiple scenarios, break-even calculation and CSV export.',
        tags: ['Vue 3', 'TypeScript', 'Vite', 'Tailwind CSS'],
        repo: 'https://github.com/imerlim/simulador-comprar-ou-alugar',
        demo: 'https://imerlim.github.io/simulador-comprar-ou-alugar/',
        imagem: imgProjeto('simulador-comprar-ou-alugar.jpg'),
    },
    {
        nome: 'Open Bar — Institutional Website',
        descricao: 'Institutional website for an open bar and premium event bartending company. Features a filterable gallery with lightbox, interactive drinks and bartenders calculator, validated quote and contact forms integrated with WhatsApp and email, bilingual support (pt-BR/en), light/dark theme and smooth animations.',
        tags: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'GSAP'],
        imagem: imgProjeto('open-bar.jpg'),
    },
    {
        nome: 'Portfolio (this site)',
        descricao: 'Personal portfolio with light/dark mode, animations, a 3D cube carousel and an animated 3D wave mesh.',
        tags: ['Vue 3', 'Vite', 'Tailwind CSS', 'GSAP', 'anime.js', 'Swiper', 'Three.js'],
        repo: 'https://github.com/imerlim/portfolio-vue3',
        imagem: imgProjeto('portfolio.jpeg'),
    },
    {
        nome: 'Memory Game — BTG Challenge v2',
        descricao: 'Memory game with modular architecture and local progress persistence.',
        tags: ['Vue 3', 'Composition API', 'TypeScript', 'LocalStorage'],
        repo: 'https://github.com/imerlim/desafio-btg-v2',
        demo: 'https://desafio-btg-v2.vercel.app',
        imagem: imgProjeto('jogo-memoria.jpeg'),
    },
    {
        nome: 'Compound Interest Calculator',
        descricao: 'Interactive tool to simulate wealth growth with initial capital, monthly contributions, monthly or yearly interest rate, term in months or years, total invested, accrued interest and percentage breakdown.',
        tags: ['Vue 3', 'Tailwind CSS'],
        to: '/calculadora-juros-compostos',
        imagem: imgProjeto('calculadora-juros-compostos.png'),
    },
    {
        nome: 'Profit Margin Calculator',
        descricao: 'Interactive tool to calculate selling price from cost, supporting margin on sales (MLV), markup on cost (MLC), marketplace fees/discounts, net profit and percentage breakdown.',
        tags: ['Vue 3', 'Tailwind CSS'],
        to: '/calculadora-margem',
        imagem: imgProjeto('calculadora-margem.png'),
    },
    {
        nome: 'Financial Control API',
        descricao: 'API and interface for personal finances, with monthly balance, income/expense categorization and real-time calculations.',
        tags: ['NestJS', 'React'],
        imagem: imgProjeto('api-financeira.jpeg'),
    },
    {
        nome: 'Bar & Events Management',
        descricao: 'Management dashboard built for bar and events operations, bringing together recipe-based drink pricing, supplies control, cost allocation on days with multiple events and consolidated financial indicators for decision-making.',
        tags: ['Laravel 12', 'Inertia.js', 'Vue 3', 'Tailwind CSS'],
        demo: 'https://gestao-open-bar.onrender.com/',
        imagem: imgProjeto('gestao-bar-eventos.jpeg'),
    },
    {
        nome: 'Document Management System (DMS)',
        descricao: 'Electronic document management system with drag-and-drop uploads to a private cloud bucket. Each user can only access their own files, and viewing is done through temporary signed links (15 min). Includes per-user upload quotas, synchronized deletion between storage and database, and an architecture ready for AI-powered text extraction (OCR).',
        tags: ['Laravel 12', 'AWS S3', 'Inertia.js', 'Vue 3', 'Tailwind CSS'],
        imagem: imgProjeto('dms.png'),
    },
    {
        nome: 'GymDuo Flutter — Mobile App for Paired Workouts',
        descricao: 'Native mobile app for tracking workouts as a pair, with per-user profiles, workout plans (A1, B1…), per-exercise progress, load tracking and drag-and-drop reordering. Works offline, uses a dark UI and keeps the screen awake during training.',
        tags: ['Flutter', 'Dart', 'Mobile', 'Offline-first'],
        repo: 'https://github.com/imerlim/gym-duo-flutter',
        imagem: imgProjeto('gymduo-flutter.jpg'),
    },
    {
        nome: 'GymDuo Web — Paired Workout PWA',
        descricao: 'Responsive web version of GymDuo, deployed on Vercel and used straight from the phone browser. Switch between users, create, edit, delete and reorder plan exercises, adjust loads and track workout progress, with a per-user dynamic theme.',
        tags: ['Vue 3', 'JavaScript', 'Vite', 'PWA', 'Vercel'],
        repo: 'https://github.com/imerlim/gym-duo',
        demo: 'https://gym-duo-imerlim.vercel.app/',
        imagem: imgProjeto('gymduo-web.jpg'),
    },
];

// As calculadoras em si continuam em português
export const ferramentas = [
    {
        nome: 'Profit Margin Calculator',
        descricao: 'Selling price from cost, with margin on the sale price or on cost.',
        to: '/calculadora-margem',
        icone: 'margem',
    },
    {
        nome: 'Compound Interest Calculator',
        descricao: 'Wealth projection with initial capital, monthly contributions, rate and term.',
        to: '/calculadora-juros-compostos',
        icone: 'juros',
    },
    {
        nome: 'Buy vs. Rent Simulator',
        descricao: 'Month-by-month net worth comparison between financing a property (SAC/Price) and renting while investing the difference.',
        href: 'https://imerlim.github.io/simulador-comprar-ou-alugar/',
        icone: 'imovel',
    },
    {
        nome: 'Cash vs. Installments',
        descricao: 'Real-time comparison between paying upfront or in installments, weighing implicit interest, investment return and cashback.',
        href: 'https://imerlim.github.io/avista-ou-parcelado/',
        icone: 'parcelado',
    },
];

export const contatos = [
    { nome: 'Email', valor: 'imerlimdev@gmail.com', href: 'mailto:imerlimdev@gmail.com' },
    { nome: 'LinkedIn', valor: 'in/igor-merlim', href: 'https://www.linkedin.com/in/igor-merlim/' },
    { nome: 'GitHub', valor: 'imerlim', href: 'https://github.com/imerlim' },
    { nome: 'WhatsApp', valor: 'Chat on WhatsApp', href: 'https://wa.me/5521982100397' },
];
