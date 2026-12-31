import React from "react";
import Entry from "../../components/Entry";

function Group({ group, pick }) {
  const entryLevel = group.title ? 4 : 3;
  return (
    <div className="entry-group">
      {group.title && <h3 className="group-title">{pick(group.title)}</h3>}
      {group.compact ? (
        <table className="compact-list">
          <tbody>
            {group.entries.map((entry) => (
              <tr key={pick(entry.title)}>
                <td>{pick(entry.years)}</td>
                <th scope="row">{pick(entry.title)}</th>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ol className="entries">
          {group.entries.map((entry) => (
            <li key={`${pick(entry.title)}-${pick(entry.years)}`}>
              <Entry {...entry} level={entryLevel} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function template({ t, pick, sections, intro }) {
  return (
    <div className="container">
      <header className="page-header">
        <h1>{t("exp.title")}</h1>
        <p>{pick(intro)}</p>
      </header>

      {sections.map((section) => (
        <section className="section" key={section.id} aria-labelledby={`section-${section.id}`}>
          <h2 id={`section-${section.id}`} className="section-title">{pick(section.title)}</h2>
          {section.groups.map((group, index) => (
            <Group key={index} group={group} pick={pick} />
          ))}
        </section>
      ))}
    </div>
  );
}

export default template;
