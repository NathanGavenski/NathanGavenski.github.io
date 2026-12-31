// Fields can be a plain string (same in both languages) or { en, pt }.
const KCL = "King's College London";
const STAI = { en: 'UKRI Centre for Doctoral Training in Safe and Trusted AI', pt: 'UKRI Centre for Doctoral Training em Safe and Trusted AI' };
const active = { en: 'Active', pt: 'Ativo' };

const sections = [
  {
    id: 'projects',
    title: { en: 'Projects', pt: 'Projetos' },
    entries: [
      {
        years: active,
        title: 'Labyrinth',
        detail: {
          en: 'A maze environment for training and evaluating agents.',
          pt: 'Um ambiente de labirintos para treinar e avaliar agentes.',
        },
        links: [
          { label: 'GitHub', href: 'https://github.com/NathanGavenski/Labyrinth' },
          { label: 'PyPI', href: 'https://github.com/NathanGavenski/Labyrinth' },
        ],
        github: 'https://github.com/NathanGavenski/Labyrinth',
      },
      {
        years: active,
        title: 'Imitation Learning Datasets',
        detail: {
          en: 'A toolkit for creating imitation learning datasets from Hugging Face weights, using multiple threads for speed.',
          pt: 'Um toolkit para criar datasets de aprendizado por imitação a partir de pesos do Hugging Face, usando múltiplas threads para ganhar velocidade.',
        },
        links: [
          { label: 'GitHub', href: 'https://github.com/NathanGavenski/IL-Datasets' },
          { label: 'PyPI', href: 'https://pypi.org/project/il-datasets/' },
        ],
        github: 'https://github.com/NathanGavenski/IL-Datasets',
      },
      {
        years: active,
        title: 'Python watcher',
        detail: {
          en: 'Reruns scripts, tests and linting whenever a file or directory changes.',
          pt: 'Executa novamente scripts, testes e lint sempre que um arquivo ou diretório muda.',
        },
        links: [
          { label: 'GitHub', href: 'https://github.com/NathanGavenski/python-watcher' },
          { label: 'PyPI', href: 'https://pypi.org/project/watcher-cli/' },
        ],
        github: 'https://github.com/NathanGavenski/python-watcher',
      },
    ],
  },
  {
    id: 'exhibitions',
    title: { en: 'Exhibitions', pt: 'Exposições' },
    entries: [
      {
        years: '2024',
        title: 'Super Mario Bros: The Turing Quest',
        detail: "The King's Festival of Artificial Intelligence",
        notes: ['Royal Institution Experience: Sensational Senses'],
        links: [
          { label: { en: 'Event page', pt: 'Página do evento' }, href: 'https://www.kcl.ac.uk/events/super-mario-bros-the-turing-quest' },
          { label: { en: 'More about it', pt: 'Saiba mais' }, href: 'https://safeandtrustedai.org/kings-festival-of-ai-super-mario-bros/' },
        ],
      },
      {
        years: '2023',
        title: 'Can you help me?',
        detail: "The King's Festival of Artificial Intelligence",
        links: [
          { label: { en: 'Event page', pt: 'Página do evento' }, href: 'https://www.kcl.ac.uk/events/can-you-help-me' },
          { label: { en: 'More about it', pt: 'Saiba mais' }, href: 'https://safeandtrustedai.org/stai-cdt-at-kings-festival-of-ai-can-you-help-me/' },
          { label: { en: 'Live demo', pt: 'Demonstração ao vivo' }, href: 'https://nathangavenski.github.io/ai-festival/' },
        ],
      },
    ],
  },
  {
    id: 'awards',
    title: { en: 'Awards and grants', pt: 'Prêmios e financiamentos' },
    entries: [
      {
        years: '2026',
        title: 'Impact Pathway Fund',
        detail: {
          en: 'Research on camera trap segmentation',
          pt: 'Pesquisa em segmentação de imagens de armadilhas fotográficas',
        },
        notes: [STAI],
      },
      {
        years: '2026',
        title: 'Frontier AI Discovery Grant',
        detail: 'AgentGR: Formally Verified Goal Recognition through Bounded Rational Agent Architectures',
        notes: [
          {
            en: 'Co-wrote the proposal; PI: Prof. Felipe Meneguzzi',
            pt: 'Coautor da proposta; pesquisador principal: Prof. Felipe Meneguzzi',
          },
          'UK Research and Innovation',
        ],
      },
      {
        years: '2025',
        title: {
          en: 'Nominated for the Outstanding Teaching Assistant Award',
          pt: 'Indicado ao Outstanding Teaching Assistant Award',
        },
        detail: { en: `Department of Informatics, ${KCL}`, pt: `Departamento de Informática, ${KCL}` },
      },
      {
        years: '2022',
        title: { en: 'Fully funded international PhD studentship', pt: 'Bolsa integral de doutorado internacional' },
        detail: {
          en: '4-year PhD studentship in generalisable imitation learning',
          pt: 'Bolsa de doutorado de 4 anos em aprendizado por imitação generalizável',
        },
        notes: [STAI, KCL],
      },
      {
        years: '2022',
        title: 'Google Award for Inclusion Research',
        detail: {
          en: 'Bidirectional Neural Machine Translation for Brazilian Sign Language',
          pt: 'Tradução automática neural bidirecional para a Língua Brasileira de Sinais (Libras)',
        },
        notes: [{ en: 'With Prof. Rodrigo C. Barros', pt: 'Com Prof. Rodrigo C. Barros' }, 'Google Research'],
      },
      {
        years: '2021',
        title: {
          en: 'Summa cum laude, MSc in Computer Science',
          pt: 'Summa cum laude, Mestrado em Ciência da Computação',
        },
        detail: 'Pontifícia Universidade Católica do Rio Grande do Sul',
      },
    ],
  },
];

export default sections;
