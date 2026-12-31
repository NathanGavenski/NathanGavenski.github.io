import "./Home.scss";
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faGraduationCap, faEnvelope } from "@fortawesome/free-solid-svg-icons";

import avatar from "../../assets/avatar.jpg";
import TrajectoryFigure from "../../components/TrajectoryFigure";
import Publication from "../../components/Publication";

const contacts = [
  { label: "Email", href: "mailto:nathan.schneider_gavenski@kcl.ac.uk", icon: faEnvelope },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=hX9WqxUAAAAJ", icon: faGraduationCap },
  { label: "GitHub", href: "https://github.com/NathanGavenski", icon: faGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nathan-gavenski-87196449/", icon: faLinkedin },
];

function template({ t, copy, selected, total }) {
  return (
    <div className="home">
      <section className="container hero" aria-labelledby="hero-name">
        <div className="hero__text">
          <h1 id="hero-name" className="hero__name">Nathan Gavenski</h1>
          <p className="hero__lead">{copy.lead}</p>
        </div>
        <div className="hero__portrait">
          <img src={avatar} alt={t("home.avatarAlt")} width="240" height="300" />
        </div>
      </section>

      <div className="container">
        <TrajectoryFigure />
      </div>

      <div className="container home__about">
        <div className="home__bio">
          {copy.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}

          <h2 className="visually-hidden">{t("home.contact")}</h2>
          <ul className="contacts">
            {contacts.map((contact) => (
              <li key={contact.label}>
                <a
                  href={contact.href}
                  target={contact.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <FontAwesomeIcon icon={contact.icon} fixedWidth aria-hidden="true" />
                  <span>{contact.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="home__interests" aria-labelledby="interests-title">
          <h2 id="interests-title">{t("home.interests")}</h2>
          <ul>
            {copy.interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </aside>
      </div>

      <section className="container home__selected" aria-labelledby="selected-title">
        <h2 id="selected-title" className="section-title">{t("home.selected")}</h2>
        <ol className="home__publications">
          {selected.map((publication) => (
            <li key={publication.title}>
              <Publication value={publication} level={3} />
            </li>
          ))}
        </ol>
        <Link className="button button--quiet" to="/publications">{t("home.allPublications", { n: total })}</Link>
      </section>
    </div>
  );
}

export default template;
