import React from 'react';

// Fields can be a plain string (same in both languages) or { en, pt }.
const KCL = "King's College London";
const PUCRS = 'Pontifícia Universidade Católica do Rio Grande do Sul';
const since = (year) => ({ en: `${year} – present`, pt: `${year} – atual` });

export const intro = {
  en: (
    <>
      I'm a Postdoctoral Research Associate at King's College London, and I'm completing my PhD on generalisable
      imitation learning at the{' '}
      <a href="https://safeandtrustedai.org/" target="_blank" rel="noreferrer">Safe and Trusted AI</a> CDT.
    </>
  ),
  pt: (
    <>
      Sou pesquisador associado de pós-doutorado no King's College London e estou concluindo meu doutorado sobre
      aprendizado por imitação generalizável no CDT em{' '}
      <a href="https://safeandtrustedai.org/" target="_blank" rel="noreferrer">Safe and Trusted AI</a>.
    </>
  ),
};

const sections = [
  {
    id: 'education',
    title: { en: 'Education', pt: 'Formação' },
    groups: [
      {
        entries: [
          {
            years: '2022 – 2026',
            title: { en: 'PhD in Computer Science', pt: 'Doutorado em Ciência da Computação' },
            place: `${KCL} (UKRI CDT in Safe and Trusted AI)`,
            detail: {
              en: 'Working title: “Generalisable Repertoire Imitation Learning”',
              pt: 'Título provisório: “Generalisable Repertoire Imitation Learning”',
            },
            notes: [{
              en: 'Supervised by Dr. Odinaldo Rodrigues and Dr. Matteo Leonetti',
              pt: 'Orientação de Dr. Odinaldo Rodrigues e Dr. Matteo Leonetti',
            }],
          },
          {
            years: '2019 – 2021',
            title: {
              en: 'MSc in Computer Science, summa cum laude',
              pt: 'Mestrado em Ciência da Computação, summa cum laude',
            },
            place: PUCRS,
            detail: {
              en: 'Dissertation: “Self-Supervised Imitation Learning from Observation”',
              pt: 'Dissertação: “Self-Supervised Imitation Learning from Observation”',
            },
            notes: [{ en: 'Supervised by Prof. Rodrigo C. Barros', pt: 'Orientação de Prof. Rodrigo C. Barros' }],
          },
          {
            years: '2015 – 2018',
            title: { en: 'BSc in Information Systems', pt: 'Bacharelado em Sistemas de Informação' },
            place: PUCRS,
            detail: {
              en: 'Dissertation: “Governmental Blockchain”',
              pt: 'Trabalho de conclusão: “Governmental Blockchain”',
            },
            notes: [{ en: 'Supervised by Prof. Dilnei Venturini', pt: 'Orientação de Prof. Dilnei Venturini' }],
          },
        ],
      },
    ],
  },
  {
    id: 'research',
    title: { en: 'Research', pt: 'Pesquisa' },
    groups: [
      {
        entries: [
          {
            years: since(2026),
            title: { en: 'Postdoctoral Research Associate', pt: 'Pesquisador associado de pós-doutorado' },
            place: KCL,
            detail: {
              en: 'AI4SOCIAL+: AI Readiness for Social Impact. An AI-readiness framework and AI-ready infrastructure for social sciences and humanities research in the European Open Science Cloud. Funded by Horizon Europe.',
              pt: 'AI4SOCIAL+: AI Readiness for Social Impact. Um framework de prontidão para IA e infraestrutura preparada para IA para pesquisa em ciências sociais e humanidades no European Open Science Cloud. Financiado pelo Horizon Europe.',
            },
            notes: [{
              en: 'Principal investigator: Prof. Elena Simperl',
              pt: 'Pesquisadora principal: Prof. Elena Simperl',
            }],
          },
          {
            years: '2026',
            title: { en: 'Research Developer', pt: 'Desenvolvedor de pesquisa' },
            place: 'University of Aberdeen',
            detail: 'AgentGR: Formally Verified Goal Recognition through Bounded Rational Agent Architectures.',
            notes: [{
              en: 'With Prof. Felipe Meneguzzi (PI), Prof. Nir Oren, Dr. Chunyan Mu and Dr. Ann Lewendon',
              pt: 'Com Prof. Felipe Meneguzzi (pesquisador principal), Prof. Nir Oren, Dr. Chunyan Mu e Dr. Ann Lewendon',
            }],
          },
          {
            years: '2025 – 2026',
            title: { en: 'Lead Research Software Engineer', pt: 'Engenheiro líder de software de pesquisa' },
            place: KCL,
            detail: {
              en: "ProVe: Provenance Verification for Wikidata. 80,753 requests from 3,680 unique users in 76 countries. Funded by the King's College London NMES Faculty Impact Accelerator Grant.",
              pt: 'ProVe: Provenance Verification for Wikidata. 80.753 requisições de 3.680 usuários únicos em 76 países. Financiado pelo NMES Faculty Impact Accelerator Grant do King\'s College London.',
            },
            notes: [{
              en: 'With Dr. Albert Meroño-Peñuela, Dr. Odinaldo Rodrigues and Prof. Elena Simperl',
              pt: 'Com Dr. Albert Meroño-Peñuela, Dr. Odinaldo Rodrigues e Prof. Elena Simperl',
            }],
          },
        ],
      },
    ],
  },
  {
    id: 'teaching',
    title: { en: 'Teaching', pt: 'Ensino' },
    groups: [
      {
        title: { en: 'Lecturing', pt: 'Docência' },
        entries: [
          {
            years: '2026',
            title: 'LaTeX Masterclass',
            place: `UKRI CDT in Safe and Trusted AI, ${KCL}`,
            detail: {
              en: "A masterclass for the CDT's PhD students on using LaTeX for academic writing, including document structure, formatting and bibliography management.",
              pt: 'Uma masterclass para os doutorandos do CDT sobre o uso de LaTeX na escrita acadêmica, incluindo estrutura do documento, formatação e gerenciamento de bibliografia.',
            },
          },
          {
            years: '2021 – 2024',
            title: 'Data Science: Deep Learning II',
            place: `PUCRS Online, ${PUCRS}`,
            detail: {
              en: 'Visiting Lecturer. I prepared lectures, exercises and course material, and supervised student projects.',
              pt: 'Professor convidado. Preparei aulas, exercícios e material do curso, e orientei projetos de alunos.',
            },
          },
        ],
      },
      {
        title: { en: 'Teaching assistant', pt: 'Assistente de ensino' },
        entries: [
          {
            years: '2025',
            title: 'Introduction to Artificial Intelligence',
            place: KCL,
            detail: { en: 'Large group tutorials, 300+ students', pt: 'Tutoriais para turmas grandes, mais de 300 alunos' },
          },
          {
            years: '2025',
            title: 'Introduction to Software Engineering',
            place: KCL,
            detail: { en: 'Small group tutorials, 10+ students', pt: 'Tutoriais para turmas pequenas, mais de 10 alunos' },
          },
          {
            years: '2024 – 2025',
            title: 'Programming Language Design Paradigms',
            place: KCL,
            detail: {
              en: 'Marking and assessment, around 50 students per year',
              pt: 'Correção e avaliação, cerca de 50 alunos por ano',
            },
          },
          {
            years: '2023 – 2026',
            title: 'Logic and Knowledge Representation',
            place: KCL,
            detail: {
              en: 'With Dr. Odinaldo Rodrigues and Dr. Christopher Hampson',
              pt: 'Com Dr. Odinaldo Rodrigues e Dr. Christopher Hampson',
            },
          },
          {
            years: '2024',
            title: 'Elementary Logic With Applications',
            place: KCL,
            detail: {
              en: 'With Dr. Odinaldo Rodrigues and Dr. Christopher Hampson',
              pt: 'Com Dr. Odinaldo Rodrigues e Dr. Christopher Hampson',
            },
          },
          {
            years: '2023',
            title: 'Optimisation Methods',
            place: KCL,
            detail: { en: 'With Prof. Tomasz Radzik and Dr. Yali Du', pt: 'Com Prof. Tomasz Radzik e Dr. Yali Du' },
          },
          {
            years: '2020',
            title: 'Business Intelligence',
            place: PUCRS,
            detail: { en: 'With Prof. Rodrigo C. Barros', pt: 'Com Prof. Rodrigo C. Barros' },
          },
          {
            years: '2018 – 2019',
            title: 'Artificial Intelligence Fundamentals',
            place: PUCRS,
            detail: {
              en: 'With Prof. Rodrigo C. Barros and Prof. Felipe Meneguzzi',
              pt: 'Com Prof. Rodrigo C. Barros e Prof. Felipe Meneguzzi',
            },
          },
          {
            years: '2018 – 2019',
            title: 'Applied Artificial Intelligence',
            place: PUCRS,
            detail: {
              en: 'With Prof. Rodrigo C. Barros and Prof. Felipe Meneguzzi',
              pt: 'Com Prof. Rodrigo C. Barros e Prof. Felipe Meneguzzi',
            },
          },
        ],
      },
      {
        title: { en: 'Supervision', pt: 'Orientação' },
        entries: [
          {
            years: '2026',
            title: 'EPSRC Informatics Summer Research Internship Programme',
            place: KCL,
            detail: {
              en: 'One-to-one training and supervision of six undergraduate research interns on independent research projects',
              pt: 'Treinamento e orientação individual de seis estagiários de pesquisa da graduação em projetos de pesquisa independentes',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'service',
    title: { en: 'Academic service', pt: 'Serviço acadêmico' },
    groups: [
      {
        title: { en: 'Workshop and event organisation', pt: 'Organização de workshops e eventos' },
        entries: [
          {
            years: '2027',
            title: 'Workshop on Language Models for Goal Recognition (LM4GR)',
            place: { en: 'AAMAS 2027, Hanoi, Vietnam', pt: 'AAMAS 2027, Hanói, Vietnã' },
            placeHref: 'https://lm4gr.github.io/',
            detail: {
              en: "Co-chair, with Prof. Felipe Meneguzzi, Dr. Rafael C. Cardoso and Ma'ayan Armony",
              pt: "Co-chair, com Prof. Felipe Meneguzzi, Dr. Rafael C. Cardoso e Ma'ayan Armony",
            },
          },
          {
            years: '2026',
            title: { en: 'PHAWM workshops with Wikipedia editors', pt: 'Workshops PHAWM com editores da Wikipédia' },
            place: KCL,
            detail: {
              en: 'Co-facilitator of two workshops, with Dr. Amy Rechkemmer and Dr. Neal Reeves',
              pt: 'Cofacilitador de dois workshops, com Dr. Amy Rechkemmer e Dr. Neal Reeves',
            },
          },
          {
            years: '2025',
            title: 'ProVe Hackathon',
            place: { en: 'Wikimedia Hackathon 2025, Istanbul, Turkey', pt: 'Wikimedia Hackathon 2025, Istambul, Turquia' },
            placeHref: 'https://www.mediawiki.org/wiki/Wikimedia_Hackathon_2025',
            detail: {
              en: 'Organiser, with Dr. Albert Meroño-Peñuela, Dr. Odinaldo Rodrigues and Prof. Elena Simperl',
              pt: 'Organizador, com Dr. Albert Meroño-Peñuela, Dr. Odinaldo Rodrigues e Prof. Elena Simperl',
            },
          },
        ],
      },
      {
        title: { en: 'Journal reviewing', pt: 'Revisor de periódicos' },
        compact: true,
        entries: [
          { years: since(2022), title: 'IEEE Transactions on Neural Networks and Learning Systems (TNNLS)' },
          { years: '', title: 'Robotics and Computer-Integrated Manufacturing' },
          { years: '', title: 'Results in Engineering' },
        ],
      },
      {
        title: { en: 'Conference reviewing', pt: 'Revisor de conferências' },
        compact: true,
        entries: [
          { years: '2026 – 2027', title: 'AAAI Conference on Artificial Intelligence (AAAI)' },
          { years: '2026 – 2027', title: 'European Conference on Artificial Intelligence (ECAI)' },
          { years: '2025 – 2026', title: 'Conference on Neural Information Processing Systems (NeurIPS)' },
          { years: '2024 – 2027', title: 'International Joint Conference on Artificial Intelligence (IJCAI)' },
          { years: '2023 – 2025, 2027', title: 'International Conference on Autonomous Agents and Multiagent Systems (AAMAS)' },
          { years: '2021 – 2025', title: 'International Joint Conference on Neural Networks (IJCNN)' },
          { years: '2022 – 2025', title: 'British Machine Vision Conference (BMVC)' },
          { years: '2022 – 2023', title: 'IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)' },
          { years: '2023', title: 'IEEE Conference on Artificial Intelligence (IEEE CAI)' },
        ],
      },
    ],
  },
  {
    id: 'industry',
    title: { en: 'Industry', pt: 'Indústria' },
    groups: [
      {
        entries: [
          {
            years: '2021 – 2022',
            title: 'Teia Labs',
            detail: {
              en: 'Web Developer. Software development for web applications using React, NoSQL and PyTorch.',
              pt: 'Desenvolvedor web. Desenvolvimento de aplicações web com React, NoSQL e PyTorch.',
            },
          },
          {
            years: '2018 – 2019',
            title: 'ADP Brazil Labs',
            detail: {
              en: 'Software Developer II. Web application development using AngularJS and React.',
              pt: 'Desenvolvedor de software II. Desenvolvimento de aplicações web com AngularJS e React.',
            },
          },
          {
            years: '2014 – 2018',
            title: 'IBM',
            detail: {
              en: 'QA Test Analyst. Quality assurance for banking solutions across web, mobile, core and microservices.',
              pt: 'Analista de testes (QA). Garantia de qualidade para soluções bancárias em web, mobile, core e microsserviços.',
            },
          },
          {
            years: '2012 – 2013',
            title: 'Dell',
            detail: { en: 'Intern', pt: 'Estagiário' },
          },
        ],
      },
    ],
  },
];

export default sections;
