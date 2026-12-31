import React from "react";
import Entry from "../../components/Entry";
import RepoStats from "../../components/RepoStats";

function template({ t, pick, sections }) {
  return (
    <div className="container">
      <header className="page-header">
        <h1>{t("awards.title")}</h1>
        <p>{t("awards.intro")}</p>
      </header>

      {sections.map((section) => (
        <section className="section" key={section.id} aria-labelledby={`section-${section.id}`}>
          <h2 id={`section-${section.id}`} className="section-title">{pick(section.title)}</h2>
          <ol className="entries">
            {section.entries.map(({ github, ...entry }) => (
              <li key={pick(entry.title)}>
                <Entry {...entry} level={3}>
                  {github && <RepoStats repoUrl={github} />}
                </Entry>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

export default template;
