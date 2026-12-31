import React from 'react';

const kcl = <a href="https://www.kcl.ac.uk/" target="_blank" rel="noreferrer">King's College London</a>;
const stai = (
  <a href="https://safeandtrustedai.org/" target="_blank" rel="noreferrer">
    UKRI Centre for Doctoral Training in Safe and Trusted AI
  </a>
);

const home = {
  'en-GB': {
    lead: 'Agents trained to imitate experts usually fail outside the conditions they learned in. My research is on imitation learning agents that generalise from observation alone.',
    about: [
      <>I'm a Postdoctoral Research Associate at {kcl}, working on AI4SOCIAL+, a Horizon Europe project on AI readiness for social sciences and humanities research. I'm also finishing my PhD in Computer Science at the {stai}.</>,
      <>My main goal is to make imitation learning the only learning scheme an agent needs to generalise widely. So far I have worked on learning from observation without action labels, on measuring how well imitation learning agents generalise, and on open-source datasets and benchmarks that make this work easier to reproduce. In my most recent paper, presented in the Blue Sky track at AAMAS 2026, I argue that imitation learning should move beyond mimicry toward agents that keep adapting throughout their lifetime.</>,
      <>I'm also interested in combining agentic approaches, such as planning, BDI agents, reinforcement learning and imitation learning, to build more robust agents, and in applying them to wildlife preservation.</>,
      <>Before research, I worked as a software developer at ADP Brazil Labs and as a quality analyst at IBM.</>,
      <>Outside research, I'm into wildlife, photography and video games. Feel free to get in touch using any of the links below.</>,
    ],
    interests: ['Imitation learning', 'Generalisation in sequential decision-making', 'Combining agentic approaches', 'Wildlife preservation'],
  },
  'pt-BR': {
    lead: 'Agentes treinados para imitar especialistas costumam falhar fora das condições em que aprenderam. Minha pesquisa trata de agentes de aprendizado por imitação que generalizam apenas a partir da observação.',
    about: [
      <>Sou pesquisador associado de pós-doutorado no {kcl}, no AI4SOCIAL+, um projeto Horizon Europe sobre a preparação da pesquisa em ciências sociais e humanidades para o uso de IA. Também estou concluindo meu doutorado em Ciência da Computação no {stai}.</>,
      <>Meu principal objetivo é tornar o aprendizado por imitação o único esquema de aprendizado de que um agente precisa para generalizar amplamente. Até aqui, trabalhei com aprendizado a partir da observação sem rótulos de ação, com formas de medir o quanto agentes de aprendizado por imitação generalizam e com datasets e benchmarks de código aberto que tornam esse trabalho mais fácil de reproduzir. No meu artigo mais recente, apresentado na trilha Blue Sky da AAMAS 2026, defendo que o aprendizado por imitação vá além da mímica, rumo a agentes que continuam se adaptando ao longo de toda a vida.</>,
      <>Também me interessa combinar diferentes abordagens de agentes, como planejamento, agentes BDI, aprendizado por reforço e aprendizado por imitação, para construir agentes mais robustos, e aplicá-las à preservação da vida selvagem.</>,
      <>Antes da pesquisa, trabalhei como desenvolvedor de software no ADP Brazil Labs e como analista de qualidade na IBM.</>,
      <>Fora da pesquisa, gosto de vida selvagem, fotografia e videogames. Fique à vontade para entrar em contato por qualquer um dos links abaixo.</>,
    ],
    interests: ['Aprendizado por imitação', 'Generalização em tomada de decisão sequencial', 'Combinação de abordagens de agentes', 'Preservação da vida selvagem'],
  },
};

// Shown on the home page, in this order. Matched against the start of each title.
export const selectedPublications = [
  'Online Goal Recognition using Path Signature',
  'Beyond Mimicry',
  'Towards Generalisable Imitation Learning',
  'Quantifying Generalisation in Imitation Learning',
];

export default home;
