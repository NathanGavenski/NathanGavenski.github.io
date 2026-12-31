import "./Presentation.scss";
import React from "react";
import { Link } from "react-router-dom";

function template({ t, publication, slidesUrl, copied, copyBibtex }) {
  const { title, authors, conference, bibtex, pdf, github, presentation = {} } = publication;

  return (
    <div className="container presentation-page">
      <header className="page-header">
        <Link to="/publications" className="presentation-page__back">{t("pres.back")}</Link>
        {(presentation.event || presentation.date) && (
          <p className="presentation-page__event">
            {presentation.event && <strong>{presentation.event}</strong>}
            {presentation.date && <span>{presentation.date}</span>}
          </p>
        )}
        <h1 className="presentation-page__title">{title}</h1>
        {authors && <p className="presentation-page__authors">{authors}</p>}
        {conference && <p className="presentation-page__venue">{conference}</p>}

        <ul className="publication__actions presentation-page__actions">
          {pdf && <li><a href={pdf} target="_blank" rel="noreferrer">{t("pub.pdf")}</a></li>}
          {bibtex && (
            <li>
              <button type="button" className="link-button" onClick={copyBibtex} aria-live="polite">
                {copied ? t("pub.copied") : t("pub.copyBibtex")}
              </button>
            </li>
          )}
          {github && <li><a href={github} target="_blank" rel="noreferrer">{t("pub.code")}</a></li>}
        </ul>
      </header>

      {slidesUrl ? (
        <iframe src={slidesUrl} title={t("pres.frame", { title })} className="presentation-page__slides" />
      ) : (
        <p className="presentation-page__loading">{t("pres.loading")}</p>
      )}

      {presentation.abstract && (
        <section className="presentation-page__abstract" aria-labelledby="abstract-title">
          <h2 id="abstract-title" className="section-title">{t("pres.abstract")}</h2>
          <p lang="en">{presentation.abstract}</p>
        </section>
      )}
    </div>
  );
}

export default template;
