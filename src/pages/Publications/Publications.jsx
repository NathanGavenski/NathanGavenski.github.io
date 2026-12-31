import "./Publications.scss";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

import Publication from "../../components/Publication";

function template({ t, tn, query, setQuery, kind, setKind, kinds, counts, groups, resultCount, clear }) {
  return (
    <div className="container publications-page">
      <header className="page-header">
        <h1>{t("pubs.title")}</h1>
        <p>{t("pubs.intro")}</p>
      </header>

      <div className="publications-tools">
        <div className="search">
          <label htmlFor="publication-search" className="visually-hidden">{t("pubs.searchLabel")}</label>
          <FontAwesomeIcon icon={faSearch} className="search__icon" aria-hidden="true" />
          <input
            id="publication-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("pubs.searchPlaceholder")}
            autoComplete="off"
          />
        </div>

        <div className="filters" role="group" aria-label={t("pubs.filterLabel")}>
          {kinds.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={kind === option}
              onClick={() => setKind(option)}
            >
              {t(`pubs.kind.${option}`)}
              <span className="filters__count">{counts[option]}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="publications-count" role="status">{tn("pubs.count", resultCount)}</p>

      {groups.length === 0 ? (
        <div className="publications-empty">
          <p>{t("pubs.empty", { q: query || t(`pubs.kind.${kind}`) })}</p>
          <button type="button" className="button button--quiet" onClick={clear}>{t("pubs.clear")}</button>
        </div>
      ) : (
        groups.map((group) => (
          <section className="year-group" key={group.year} aria-labelledby={`year-${group.year}`}>
            <h2 id={`year-${group.year}`} className="year-group__year">{group.year}</h2>
            <ol className="year-group__list">
              {group.items.map((publication) => (
                <li key={publication.title}>
                  <Publication value={publication} level={3} />
                </li>
              ))}
            </ol>
          </section>
        ))
      )}
    </div>
  );
}

export default template;
