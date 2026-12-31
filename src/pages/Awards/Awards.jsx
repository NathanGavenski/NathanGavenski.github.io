import "./Awards.scss";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Award from "../../components/Award";

function template() {
    return (
        <div className="experiences">
            <Row className="greetings">
                <Col className="col">
                    <span className="emoji" role="img" aria-label="notepad">
                        🏆
                    </span>
                    <div className="text">
                        <h1 className="title">
                            Awards, Grants and Projects
                        </h1>
                        <h2 className="subtitle">
                            A chronological list of all awards, grants and projects.
                        </h2>
                    </div>
                </Col>
            </Row>
            <Row className="list">
                <Container>
                    <div className="projects">
                        <div className="section-header">
                            <p className="section-title">Projects</p>
                            <p className="divider" />
                        </div>
                        <Award 
                            title="Labyrinth"
                            year="Active"
                            extra="A maze environment for training and evaluating agents."
                            misc="
                            <a
                                className='link'
                                href='https://github.com/NathanGavenski/Labyrinth'
                                target='_blank' rel='noreferrer'
                            >
                                GitHub page
                            </a>
                            <a
                                className='link'
                                href='https://github.com/NathanGavenski/Labyrinth'
                                target='_blank' rel='noreferrer'
                            >
                                PyPi page
                            </a>
                            "
                            github="https://github.com/NathanGavenski/Labyrinth"
                        />
                        <Award 
                            title="Imitation Learning Datasets"
                            year="Active"
                            extra="A project for creating imitation learning datasets based on HuggingFace weights and using multithreads for performance."
                            misc="
                            <a
                                className='link'
                                href='https://github.com/NathanGavenski/IL-Datasets'
                                target='_blank' rel='noreferrer'
                            >
                                GitHub page
                            </a>
                            <a
                                className='link'
                                href='https://pypi.org/project/il-datasets/'
                                target='_blank' rel='noreferrer'
                            >
                                PyPi page
                            </a>
                            "
                            github="https://github.com/NathanGavenski/IL-Datasets"
                        />
                        <Award
                            title="Python watcher"
                            year="Active"
                            extra="This is a watcher to rerun scripts, execute tests and run lint after you change a directory or a file." 
                            misc="
                            <a
                                className='link'
                                href='https://github.com/NathanGavenski/python-watcher'
                                target='_blank' rel='noreferrer'
                            >
                                GitHub page
                            </a>
                            <a
                                className='link'
                                href='https://pypi.org/project/watcher-cli/'
                                target='_blank' rel='noreferrer'
                            >
                                PyPi page
                            </a>
                            "
                            github="https://github.com/NathanGavenski/python-watcher"
                        />
                        <Award
                            title="Exhibition: Super Mario Bros: The Turing Quest"
                            year="2024"
                            extra={["The King's Festival of Artificial Intelligence", "Royal Institution Experience: sensational senses"]}
                            misc="
                                <a 
                                    className='link' 
                                    href='https://www.kcl.ac.uk/events/super-mario-bros-the-turing-quest' 
                                    target='_blank' rel='noreferrer'
                                >
                                    Event page
                                </a>
                                <a 
                                    className='link' 
                                    href='https://safeandtrustedai.org/kings-festival-of-ai-super-mario-bros/' 
                                    target='_blank' rel='noreferrer'
                                >
                                    More about it
                                </a>
                            "
                        />
                        <Award
                            title="Exhibition: Can you help me?"
                            year="2023"
                            extra="The King's Festival of Artificial Intelligence"
                            misc="
                                <a 
                                    className='link' 
                                    href='https://www.kcl.ac.uk/events/can-you-help-me' 
                                    target='_blank' rel='noreferrer'
                                >
                                    Event page
                                </a>
                                <a
                                    className='link'
                                    href='https://safeandtrustedai.org/stai-cdt-at-kings-festival-of-ai-can-you-help-me/'
                                    target='_blank' rel='noreferrer'
                                >
                                    More about it
                                </a>
                                <a 
                                    className='link' 
                                    href='https://nathangavenski.github.io/ai-festival/' 
                                    target='_blank' 
                                    rel='noreferrer'
                                >
                                    Project Live Demo
                                </a>
                            "
                        />
                    </div>
                    <div className="academic">
                        <div className="section-header">
                            <p className="section-title">Awards and grants</p>
                            <p className="divider" />
                        </div>
                        <Award
                            title="Impact Pathway Fund"
                            year="2026"
                            extra={["Research on Camera Trap Segmentation", "UKRI Centre for Doctoral Training in Safe and Trusted AI"]}
                        />
                        <Award
                            title="Frontier AI Discovery Grant"
                            year="2026"
                            extra={["AgentGR: Formally Verified Goal Recognition through Bounded Rational Agent Architectures", "Co-wrote the proposal; PI: Prof. Felipe Meneguzzi", "UK Research and Innovation"]}
                        />
                        <Award
                            title="Nominated for the Outstanding Teaching Assistant Award"
                            year="2025"
                            extra="Department of Informatics, King's College London"
                        />
                        <Award
                            title="Fully-funded International PhD Studentship"
                            year="2022"
                            extra={["4-year PhD Studentship in Generalisable Imitation Learning", "UKRI Centre for Doctoral Training in Safe and Trusted AI", "King's College London"]}
                        />
                        <Award
                            title="Google Award for Inclusion Research"
                            year="2022"
                            extra={["Bidirectional Neural Machine Translation for Brazilian Sign Language", "With Prof. Rodrigo C. Barros", "Google Research"]}
                        />
                        <Award
                            title="Summa cum laude - MSc in Computer Science"
                            year="2021"
                            extra="Pontifícia Universidade Católica do Rio Grande do Sul"
                        />
                    </div>
                </Container>
            </Row>
        </div>
    );
};

export default template;
