import "./Entry.scss";
import React from "react";
import { usePreferences } from "../../services/PreferencesService";

// One dated item: a role, a degree, a course, an award or a project.
function Entry({ years, title, place, placeHref, detail, notes = [], links = [], level = 3, children }) {
  const { pick } = usePreferences();
  const Heading = `h${level}`;
  const placeText = pick(place);

  return (
    <article className="entry">
      <p className="entry__years">{pick(years)}</p>
      <div className="entry__body">
        <Heading className="entry__title">{pick(title)}</Heading>
        {placeText && (
          <p className="entry__place">
            {placeHref ? <a href={placeHref} target="_blank" rel="noreferrer">{placeText}</a> : placeText}
          </p>
        )}
        {detail && <p className="entry__detail">{pick(detail)}</p>}
        {notes.map((note, index) => (
          <p className="entry__note" key={index}>{pick(note)}</p>
        ))}
        {links.length > 0 && (
          <ul className="entry__links">
            {links.map((link) => (
              <li key={link.href + pick(link.label)}>
                <a href={link.href} target="_blank" rel="noreferrer">{pick(link.label)}</a>
              </li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </article>
  );
}

export default Entry;
