export type Locale = "pt-BR" | "en";
export type PageKey = "home" | "about" | "projects" | "contact";

export function pagePath(locale: Locale, page: PageKey): string {
  const suffix = page === "home" ? "" : `/${page}`;
  return locale === "en" ? `/en${suffix}` : suffix || "/";
}

export const copy = {
  "pt-BR": {
    nav: { about: "Sobre", projects: "Projetos", contact: "Contato" },
    menuOpen: "Abrir menu de navegação",
    menuClose: "Fechar menu de navegação",
    language: "EN",
    languageLabel: "Read in English",
    footer: "Feito com cuidado por Lucas Aires.",
    home: {
      eyebrow: "Desenvolvedor Full Stack",
      title: "Engenharia de software para produtos que importam.",
      intro:
        "Sou Lucas Aires. Trabalho entre frontend, backend e decisões técnicas para transformar necessidades reais em aplicações confiáveis, bem cuidadas e prontas para evoluir.",
      primaryAction: "Conheça meu trabalho",
      secondaryAction: "Vamos conversar",
      currentLabel: "Atualmente",
      currentRole: "Desenvolvedor Full Stack na Globo",
      currentPeriod: "Desde setembro de 2024",
      focusLabel: "No que acredito",
      focusTitle: "Boa engenharia é também saber escolher.",
      focusText:
        "Arquitetura, performance e qualidade fazem diferença quando estão a serviço de quem usa o produto e de quem precisa mantê-lo.",
      selectedLabel: "Uma amostra do que já construí",
      selectedTitle: "Trabalho, não uma lista de tecnologias.",
      viewProjects: "Ver projetos e experiências",
    },
    about: {
      eyebrow: "Trajetória e prática",
      title: "Construir bem é um trabalho coletivo.",
      intro:
        "Sou desenvolvedor Full Stack com experiência profissional desde 2020. Gosto de entender o problema antes de escolher a solução — e de considerar como ela será testada, operada e evoluída depois de entrar em produção.",
      educationLabel: "Formação",
      educationTitle: "Ciência da Computação",
      educationText:
        "Bacharel pela Universidade Federal de Campina Grande (UFCG), entre 2016 e 2022.",
      experienceLabel: "Experiência",
      experienceTitle: "Uma trajetória em evolução.",
      role: "Desenvolvedor Full Stack",
      present: "Atual",
      globoSummary:
        "Atuo no desenvolvimento e evolução do globo.com desde janeiro de 2022, inicialmente via ACT Digital e contratado diretamente pela Globo desde setembro de 2024. Trabalho com funcionalidades, APIs, integrações e decisões técnicas e arquiteturais.",
      globoDetails:
        "Também atuo com testes automatizados, code review e mentoria, monitoramento e incidentes, redução de dívida técnica, preparação de infraestrutura para períodos de pico, Terraform, pipelines, regressão visual e provas de conceito com ferramentas de IA.",
      hackathon:
        "2º lugar em hackathon interno da Globo, com minha equipe (2025).",
      bndesEyebrow: "Projeto de destaque · Going2 · 2023–2025",
      bndesTitle: "Integração Banco Pérola–BNDES",
      bndesIntro:
        "Participei da definição técnica e implementação da integração entre a plataforma de microcrédito do Banco Pérola e o portal do BNDES.",
      bndesContributions: [
        "Desenvolvimento de endpoints para autenticação e envio de critérios de elegibilidade à API do BNDES, apoiando o matching com oportunidades de crédito.",
        "Implementação do fluxo de direcionamento para landing page e formulário, identificando a origem BNDES por cookies.",
        "Comunicação de mudanças no ciclo de vida das solicitações — em andamento, canceladas, aceitas ou expiradas — e regras de prazo para resposta.",
      ],
      previousLabel: "Experiências anteriores",
      companies: [
        { name: "Going2", period: "ago/2023 – set/2024" },
        { name: "Hygia", period: "mar/2022 – abr/2023" },
        { name: "ACT Digital", period: "dez/2020 – set/2024" },
        { name: "Codex", period: "fev/2020 – dez/2020" },
      ],
      skillsLabel: "Conhecimentos",
      skillsTitle: "Ferramentas a serviço do contexto.",
      skillsIntro:
        "Uma seleção das tecnologias e práticas com que tenho familiaridade, agrupadas por área em vez de uma coleção de logotipos.",
      skillGroups: [
        {
          title: "Frontend",
          items:
            "React, Next.js, TypeScript, JavaScript, React Native, Vite, Tailwind CSS, Styled Components, Ant Design, Redux Toolkit e React Query",
        },
        {
          title: "Backend e dados",
          items:
            "Node.js, Express, NestJS, APIs REST, GraphQL, PostgreSQL, Redis e Elasticsearch",
        },
        {
          title: "Arquitetura e engenharia",
          items:
            "Clean Architecture, arquitetura hexagonal e orientada a eventos, microsserviços, DDD, System Design, modelagem e otimização de consultas",
        },
        {
          title: "Infraestrutura e qualidade",
          items:
            "Docker, GCP, Cloud Run, Terraform, Vercel, CI/CD, Jest, Vitest, Testing Library, Playwright, Puppeteer e testes de carga",
        },
        {
          title: "IA aplicada",
          items:
            "Claude, GitHub Copilot, LangChain, RAG e integração de IA em aplicações",
        },
      ],
    },
    projects: {
      eyebrow: "Projetos selecionados",
      title: "Ideias transformadas em software.",
      intro:
        "Produtos e experiências digitais construídos para necessidades reais, além de uma prova de conceito de IA. Os links externos levam apenas aos dois sites em produção.",
      websiteLabel: "Acessar site em produção",
      items: [
        {
          number: "01",
          title: "AIRS CONT — presença digital contábil",
          description:
            "Site institucional para um escritório contábil, apresentando serviços, diferenciais e canais de contato por WhatsApp.",
          technologies: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Framer Motion"],
          website: "https://www.airscont.com.br/",
        },
        {
          number: "02",
          title: "JP Máquinas — catálogo de costura",
          description:
            "Catálogo digital de máquinas de costura novas e usadas, peças e móveis sob medida, com consulta de produtos e contato direto com a loja em Campina Grande.",
          technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
          website: "https://www.jpmaquinascg.com.br/",
        },
        {
          number: "03",
          title: "consultIA — consultas com LLM local",
          description:
            "Prova de conceito com dois agentes de linha de comando: um consulta dados JSON e outro extrai texto de PDFs para responder perguntas usando Ollama local.",
          technologies: ["Python", "LangChain", "Ollama", "PyPDF"],
          website: null,
        },
      ],
      note:
        "consultIA é uma demonstração executada localmente; não há uma versão pública hospedada.",
    },
    contact: {
      eyebrow: "Contato",
      title: "Boas conversas começam com uma mensagem.",
      intro:
        "Estou aberto a conversar sobre oportunidades, colaboração e desafios de engenharia de software.",
      emailLabel: "Escreva para mim",
      emailAction: "Enviar e-mail",
      socialLabel: "Encontre-me também",
      responseNote:
        "O link abre seu aplicativo de e-mail; nenhuma mensagem é enviada pelo site.",
    },
  },
  en: {
    nav: { about: "About", projects: "Projects", contact: "Contact" },
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    language: "PT",
    languageLabel: "Leia em português",
    footer: "Made with care by Lucas Aires.",
    home: {
      eyebrow: "Full Stack Developer",
      title: "Software engineering for products that matter.",
      intro:
        "I’m Lucas Aires. I work across frontend, backend, and technical decisions to turn real needs into reliable, thoughtfully built applications that are ready to evolve.",
      primaryAction: "Explore my work",
      secondaryAction: "Let’s talk",
      currentLabel: "Currently",
      currentRole: "Full Stack Developer at Globo",
      currentPeriod: "Since September 2024",
      focusLabel: "What I value",
      focusTitle: "Good engineering is also about making choices.",
      focusText:
        "Architecture, performance, and quality matter when they serve the people using a product and the teams maintaining it.",
      selectedLabel: "A glimpse of what I’ve built",
      selectedTitle: "Work, not a list of technologies.",
      viewProjects: "Explore projects and experience",
    },
    about: {
      eyebrow: "Background and practice",
      title: "Building well is a team effort.",
      intro:
        "I’m a Full Stack Developer with professional experience since 2020. I like to understand the problem before choosing a solution—and consider how it will be tested, operated, and evolved after it reaches production.",
      educationLabel: "Education",
      educationTitle: "Computer Science",
      educationText:
        "Bachelor’s degree from the Federal University of Campina Grande (UFCG), 2016–2022.",
      experienceLabel: "Experience",
      experienceTitle: "A career in progress.",
      role: "Full Stack Developer",
      present: "Present",
      globoSummary:
        "I have worked on globo.com since January 2022, initially through ACT Digital and directly employed by Globo since September 2024. My work spans features, APIs, integrations, and technical and architectural decisions.",
      globoDetails:
        "My work also includes automated testing, code reviews and mentoring, monitoring and incident response, technical-debt reduction, infrastructure preparation for peak events, Terraform, pipelines, visual regression, and AI-assisted proofs of concept.",
      hackathon:
        "Second place with my team at Globo’s internal hackathon (2025).",
      bndesEyebrow: "Featured project · Going2 · 2023–2025",
      bndesTitle: "Banco Pérola–BNDES integration",
      bndesIntro:
        "Contributed to the technical definition and implementation of an integration between Banco Pérola’s microcredit platform and the BNDES portal.",
      bndesContributions: [
        "Built endpoints for authentication and sending eligibility criteria to the BNDES API, supporting matching with credit opportunities.",
        "Implemented routing to a landing page and application form, using cookies to identify BNDES referrals.",
        "Implemented application lifecycle updates — in progress, cancelled, accepted, or expired — and rules for response deadlines.",
      ],
      previousLabel: "Previous experience",
      companies: [
        { name: "Going2", period: "Aug 2023 – Sep 2024" },
        { name: "Hygia", period: "Mar 2022 – Apr 2023" },
        { name: "ACT Digital", period: "Dec 2020 – Sep 2024" },
        { name: "Codex", period: "Feb 2020 – Dec 2020" },
      ],
      skillsLabel: "Knowledge",
      skillsTitle: "Tools shaped by context.",
      skillsIntro:
        "A selection of technologies and practices I’m familiar with, grouped by area rather than presented as a wall of logos.",
      skillGroups: [
        {
          title: "Frontend",
          items:
            "React, Next.js, TypeScript, JavaScript, React Native, Vite, Tailwind CSS, Styled Components, Ant Design, Redux Toolkit, and React Query",
        },
        {
          title: "Backend and data",
          items:
            "Node.js, Express, NestJS, REST APIs, GraphQL, PostgreSQL, Redis, and Elasticsearch",
        },
        {
          title: "Architecture and engineering",
          items:
            "Clean Architecture, Hexagonal and Event-Driven Architecture, microservices, DDD, System Design, data modeling, and query optimization",
        },
        {
          title: "Infrastructure and quality",
          items:
            "Docker, GCP, Cloud Run, Terraform, Vercel, CI/CD, Jest, Vitest, Testing Library, Playwright, Puppeteer, and load testing",
        },
        {
          title: "Applied AI",
          items:
            "Claude, GitHub Copilot, LangChain, RAG, and AI integration in applications",
        },
      ],
    },
    projects: {
      eyebrow: "Selected projects",
      title: "Ideas turned into software.",
      intro:
        "Digital products and experiences built for real needs, alongside an AI proof of concept. External links lead only to the two production websites.",
      websiteLabel: "Visit live website",
      items: [
        {
          number: "01",
          title: "AIRS CONT — accounting firm website",
          description:
            "An institutional website for an accounting firm, presenting its services, differentiators, and WhatsApp contact options.",
          technologies: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Framer Motion"],
          website: "https://www.airscont.com.br/",
        },
        {
          number: "02",
          title: "JP Máquinas — sewing equipment catalog",
          description:
            "A digital catalog of new and used sewing machines, parts, and made-to-measure furniture, with product inquiries and direct contact for the Campina Grande store.",
          technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router"],
          website: "https://www.jpmaquinascg.com.br/",
        },
        {
          number: "03",
          title: "consultIA — local LLM queries",
          description:
            "A proof of concept with two command-line agents: one queries JSON data, while the other extracts text from PDFs to answer questions using a local Ollama model.",
          technologies: ["Python", "LangChain", "Ollama", "PyPDF"],
          website: null,
        },
      ],
      note:
        "consultIA is a locally run demonstration; no public hosted version is available.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Good conversations start with a message.",
      intro:
        "I’m open to conversations about opportunities, collaboration, and software engineering challenges.",
      emailLabel: "Send me a note",
      emailAction: "Send an email",
      socialLabel: "Find me elsewhere",
      responseNote:
        "This opens your email app; no message is sent through this website.",
    },
  },
} as const;

export type PortfolioCopy = (typeof copy)[keyof typeof copy];

export function getMetadata(locale: Locale, page: PageKey) {
  const isEnglish = locale === "en";
  const titles: Record<PageKey, { pt: string; en: string }> = {
    home: {
      pt: "Lucas Aires — Desenvolvedor Full Stack",
      en: "Lucas Aires — Full Stack Developer",
    },
    about: { pt: "Sobre", en: "About" },
    projects: { pt: "Projetos", en: "Projects" },
    contact: { pt: "Contato", en: "Contact" },
  };
  const descriptions: Record<PageKey, { pt: string; en: string }> = {
    home: {
      pt: "Conheça Lucas Aires, desenvolvedor Full Stack com experiência em engenharia de software e produtos digitais.",
      en: "Meet Lucas Aires, a Full Stack Developer with experience in software engineering and digital products.",
    },
    about: {
      pt: "Trajetória, formação, experiência profissional e conhecimentos de Lucas Aires.",
      en: "Lucas Aires’ background, education, professional experience, and areas of knowledge.",
    },
    projects: {
      pt: "Uma seleção de projetos de software desenvolvidos por Lucas Aires.",
      en: "A selection of software projects by Lucas Aires.",
    },
    contact: {
      pt: "Entre em contato com Lucas Aires para conversar sobre oportunidades e colaboração.",
      en: "Contact Lucas Aires to discuss opportunities and collaboration.",
    },
  };
  const title = isEnglish ? titles[page].en : titles[page].pt;
  const description = isEnglish
    ? descriptions[page].en
    : descriptions[page].pt;

  return {
    title,
    description,
    alternates: {
      canonical: pagePath(locale, page),
      languages: {
        "pt-BR": pagePath("pt-BR", page),
        en: pagePath("en", page),
        "x-default": pagePath("pt-BR", page),
      },
    },
    openGraph: {
      title,
      description,
      locale: isEnglish ? "en_US" : "pt_BR",
      type: "website" as const,
    },
    twitter: { card: "summary" as const, title, description },
  };
}