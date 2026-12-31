import "./Experiences.scss";
import React from "react";

import { Row, Col, Container } from 'react-bootstrap';
import Experience from '../../components/Experience';

function template() {
  return (
    <div className="experiences">
      <Row className="greetings">
        <Col className="col">
          <span className="emoji" role="img" aria-label="notepad">
            🖥️
          </span>
          <div className="text">
            <h1 className="title">
              Experience
            </h1>
            <h2 className="subtitle">
              Currently, I'm a Postdoctoral Research Associate at King's College London, and completing my PhD at{' '}
              <a href='https://safeandtrustedai.org/' target='_blank' rel="noreferrer">Safe and Trusted AI</a>{' '}
              on generalisable imitation learning.
            </h2>
          </div>
        </Col>
      </Row>

      <Row className="list">
        <Container>
          <div className="education">
            <div className="section-header">
              <p className="section-title">Education</p>
              <p className="divider" />
            </div>
            <Experience
              title='Ph.D. in Computer Science'
              year='2022 - 2026'
              name="Working title: 'Generalisable Repertoire Imitation Learning'"
              supervisor="Dr. Odinaldo Rodrigues and Dr. Matteo Leonetti"
              extra="at King's College London (UKRI CDT in Safe and Trusted AI)"
            />
            <Experience
              title='MSc in Computer Science (Summa cum laude)'
              year='2019 - 2021'
              name="Dissertation title: 'Self-Supervised Imitation Learning from Observation'"
              supervisor="Prof. Rodrigo C. Barros"
              extra="at Pontifícia Universidade Católica do Rio Grande do Sul"
            />
            <Experience
              title='BSc in Information Systems'
              year='2015 - 2018'
              name="Dissertation title: Governmental Blockchain"
              supervisor="Prof. Dilnei Venturini"
              extra='at Pontifícia Universidade Católica do Rio Grande do Sul'
            />
          </div>

          <div className="research">
            <div className="section-header">
              <p className="section-title">Research</p>
              <p className="divider" />
            </div>
            <Experience
              title='Postdoctoral Research Associate'
              year='2026 - Present'
              name="AI4SOCIAL+: AI Readiness for Social Impact. AI-readiness framework and AI-ready infrastructure for social sciences and humanities research in the European Open Science Cloud. Funded by Horizon Europe."
              supervisor="Principal Investigator: Prof. Elena Simperl"
              extra="at King's College London"
            />
            <Experience
              title='Research Developer'
              year='2026'
              name="AgentGR: Formally Verified Goal Recognition through Bounded Rational Agent Architectures."
              supervisor="With Prof. Felipe Meneguzzi (PI), Prof. Nir Oren, Dr. Chunyan Mu and Dr. Ann Lewendon"
              extra="at University of Aberdeen"
            />
            <Experience
              title='Lead Research Software Engineer'
              year='2025 - 2026'
              name="ProVe: Provenance Verification for Wikidata. 80,753 total requests, 3,680 unique users, 76 countries served. Funded by the King's College London NMES Faculty Impact Accelerator Grant."
              supervisor="With Dr. Albert Meroño-Peñuela, Dr. Odinaldo Rodrigues and Prof. Elena Simperl"
              extra="at King's College London"
            />
          </div>

          <div className="teaching">
            <div className="section-header">
              <p className="section-title">Teaching</p>
              <p className="divider" />
            </div>
            <div className="lecturer">
                <p className="section-divider">Lecturer</p>
                <Experience
                  title='Data Science: Deep Learning II'
                  year='2021 - 2024'
                  name='Visiting Lecturer. Prepared lectures, exercises and course material, and supervised student projects.'
                  extra="at PUCRS Online, Pontifícia Universidade Católica do Rio Grande do Sul"
                />
                <Experience
                  title='LaTeX Masterclass'
                  year='2026'
                  name="Masterclass for the CDT's PhD students on using LaTeX for academic writing, including document structure, formatting and bibliography management."
                  extra="at UKRI CDT in Safe and Trusted AI, King's College London"
                />
            </div>
            <div className="teaching-assistant">
                <p className="section-divider">Teaching Assistant</p>
                <Experience
                  title='Introduction to Artificial Intelligence'
                  year='2025'
                  name="Large group tutorials, 300+ students"
                  extra="at King's College London"
                />
                <Experience
                  title='Introduction to Software Engineering'
                  year='2025'
                  name="Small group tutorials, 10+ students"
                  extra="at King's College London"
                />
                <Experience
                  title='Elementary Logic With Applications'
                  year='2024'
                  name="Teaching Assistant for Dr. Odinaldo Rodrigues and Dr. Christopher Hampson"
                  extra="at King's College London"
                />
                <Experience
                  title='Logic and Knowledge Representation'
                  year='2023 - 2026'
                  name="Teaching Assistant for Dr. Odinaldo Rodrigues and Dr. Christopher Hampson"
                  extra="at King's College London"
                />
                <Experience
                  title='Programming Language Design Paradigms'
                  year='2024 - 2025'
                  name="Marking and assessment, around 50 students per year"
                  extra="at King's College London"
                />
                <Experience
                  title='Optimisation Methods'
                  year='2023'
                  name="Teaching Assistant for Prof. Tomasz Radzik and Dr. Yali Du"
                  extra="at King's College London"
                />
                <Experience
                  title='Business Intelligence'
                  year='2020'
                  name="Teaching Assistant for Prof. Rodrigo C. Barros"
                  supervisor=""
                  extra="at Pontifícia Universidade Católica do Rio Grande do Sul"
                />
                <Experience
                  title='Artificial Intelligence Fundamentals'
                  year='2018 - 2019'
                  name="Teaching Assistant for Prof. Rodrigo C. Barros and Prof. Felipe Meneguzzi"
                  extra='at Pontifícia Universidade Católica do Rio Grande do Sul'
                />
                <Experience
                  title='Applied Artificial Intelligence'
                  year='2018 - 2019'
                  name="Teaching Assistant for Prof. Rodrigo C. Barros and Prof Felipe Meneguzzi"
                  extra='at Pontifícia Universidade Católica do Rio Grande do Sul'
                />
              </div>
            <div className="supervision">
                <p className="section-divider">Supervision</p>
                <Experience
                  title='EPSRC Informatics Summer Research Internship Programme'
                  year='2026'
                  name="One-to-one training and supervision of six undergraduate research interns on independent research projects"
                  extra="at King's College London"
                />
            </div>
          </div>

          <div className="academic">
            <div className="section-header">
              <p className="section-title">Academic</p>
              <p className="divider" />
            </div>
            <div className="organisation">
              <p className="section-divider">Workshop and Event Organisation</p>
              <Experience
                title="Workshop on Language Models for Goal Recognition (LM4GR)"
                year="2027"
                name="Co-chair, with Prof. Felipe Meneguzzi, Dr. Rafael C. Cardoso, and Ma'ayan Armony"
                extra={<a href="https://lm4gr.github.io/" target="_blank" rel="noreferrer">AAMAS 2027, Hanoi, Vietnam</a>}
              />
              <Experience
                title="PHAWM Workshops with Wikipedia Editors"
                year="2026"
                name="Co-facilitator of two workshops, with Dr. Amy Rechkemmer and Dr. Neal Reeves"
                extra="at King's College London"
              />
              <Experience
                title="ProVe Hackathon"
                year="2025"
                name="Organiser, with Dr. Albert Meroño-Peñuela, Dr. Odinaldo Rodrigues and Prof. Elena Simperl"
                extra={<a href="https://www.mediawiki.org/wiki/Wikimedia_Hackathon_2025" target="_blank" rel="noreferrer">Wikimedia Hackathon 2025, Istanbul, Turkey</a>}
              />
            </div>
            <div className="journal">
              <p className="section-divider">Reviewer for Journals</p>
              <Experience
                title="Robotics and Computer-Integrated Manufacturing"
                year=""
              />
              <Experience
                title="IEEE Transactions on Neural Networks and Learning Systems (TNNLS)"
                year="2022 - Present"
              />
              <Experience
                title="Results in Engineering"
                year=""
              />
            </div>
            <div className="conferences">
              <p className="section-divider">Reviewer for Conferences</p>
              <Experience
                title="AAAI Conference on Artificial Intelligence (AAAI)"
                year="2026-2027"
              />
              <Experience
                title="Conference on Neural Information Processing Systems (NeurIPS)"
                year="2025-2026"
              />
              <Experience
                title="International Conference on Autonomous Agents and Multiagent Systems (AAMAS)"
                year="2023-2025, 2027"
              />
              <Experience 
                title="The International Joint Conference on Neural Networks (IJCNN)"
                year="2021-2025"
              />
              <Experience
                title="International Joint Conference on Artificial Intelligence (IJCAI)"
                year="2024-2027"
              />
              <Experience
                title="European Conference on Artificial Intelligence (ECAI)"
                year="2026-2027"
              />
              <Experience 
                title="IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)"
                year="2022-2023"
              />
              <Experience
                title="The British Machine Vision Conference (BMVC)"
                year="2022-2025"
              />
              <Experience 
                title="IEEE Conference on Artificial Intelligence (IEEE CAI)"
                year="2023"
              />              
            </div>
          </div>

          <div className="industry">
            <div className="section-header">
              <p className="section-title">Industry</p>
              <p className="divider" />
            </div>
            <Experience
              title='Teia Labs'
              year='2021 - 2022'
              extra='Web Developer. Software development for web applications using React, NoSQL, and PyTorch.'
            />
            <Experience
              title='ADP Brazil Labs'
              year='2018 - 2019'
              extra='Software Developer II. Web application development using AngularJS and React.'
            />
            <Experience
              title='IBM'
              year='2014 - 2018'
              extra='QA Test Analyst. Quality assurance for banking solutions across web, mobile, core, and microservices.'
            />
            <Experience
              title='Dell'
              year='2012 - 2013'
              extra='Intern'
            />
          </div>
        </Container>
      </Row>
    </div>
  );
};

export default template;
