import "./Publication.scss";
import React from "react";
import { Link } from "react-router-dom";

// Nathan's name, in any of the spellings used in publications.json.
const SELF = /(Gavenski,\s*Nathan(?:\s*S\.)?|Nathan\s+Gavenski)/;

function highlightSelf(authors) {
  return authors.split(SELF).map((part, index) =>
    SELF.test(part) ? <strong key={index}>{part}</strong> : <React.Fragment key={index}>{part}</React.Fragment>
  );
}

function template({ publication, level, t, copied, copyBibtex }) {
  const { title, authors, conference, venueLabel, bibtex, pdf, github, presentation } = publication;
  const Heading = `h${level}`;

  return (
    <article className="publication">
      <Heading className="publication__title">{title}</Heading>
      <p className="publication__authors">{highlightSelf(authors)}</p>
      <p className="publication__venue">
        {venueLabel && <span className="publication__label">{venueLabel}</span>}
        <span className="publication__conference">{conference}</span>
      </p>
      <ul className="publication__actions">
        {pdf && (
          <li>
            <a href={pdf} target="_blank" rel="noreferrer">{t("pub.pdf")}</a>
          </li>
        )}
        {bibtex && (
          <li>
            <button type="button" className="link-button" onClick={copyBibtex} aria-live="polite">
              {copied ? (
                <span className="publication__copied">
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t("pub.copied")}
                </span>
              ) : t("pub.copyBibtex")}
            </button>
          </li>
        )}
        {github && (
          <li>
            <a href={github} target="_blank" rel="noreferrer">{t("pub.code")}</a>
          </li>
        )}
        {presentation && presentation.slides && (
          <li>
            <Link
              to="/publications/slides"
              state={{
                title,
                authors,
                conference,
                year: publication.year,
                bibtex,
                pdf,
                github,
                presentation,
              }}
            >
              {t("pub.slides")}
            </Link>
          </li>
        )}
      </ul>
    </article>
  );
}

export default template;
